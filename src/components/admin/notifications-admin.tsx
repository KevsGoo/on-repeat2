"use client"

import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Card } from '@/components/ui/card'
import { toast } from 'sonner'
import { Bell, Trash2, Send, Loader2, Smartphone } from 'lucide-react'

interface NotificationToken {
  id: string
  token: string
  created_at: string
}

export function NotificationsAdmin() {
  const [tokens, setTokens] = useState<NotificationToken[]>([])
  const [loading, setLoading] = useState(true)
  const [sending, setSending] = useState(false)
  const [title, setTitle] = useState('')
  const [body, setBody] = useState('')
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set())
  const [sendMode, setSendMode] = useState<'all' | 'selected'>('all')

  useEffect(() => { fetchTokens() }, [])

  const fetchTokens = async () => {
    setLoading(true)
    const { data } = await supabase
      .from('notification_tokens')
      .select('id,token,created_at')
      .order('created_at', { ascending: false })
    if (data) setTokens(data)
    setLoading(false)
  }

  const toggleSelect = (id: string) => {
    setSelectedIds(prev => {
      const next = new Set(prev)
      next.has(id) ? next.delete(id) : next.add(id)
      return next
    })
  }

  const toggleAll = () => {
    if (selectedIds.size === tokens.length) {
      setSelectedIds(new Set())
    } else {
      setSelectedIds(new Set(tokens.map(t => t.id)))
    }
  }

  const deleteToken = async (id: string) => {
    const { error } = await supabase
      .from('notification_tokens')
      .delete()
      .eq('id', id)
    if (error) {
      toast.error('Error al eliminar dispositivo')
    } else {
      toast.success('Dispositivo eliminado')
      fetchTokens()
    }
  }

  const sendNotification = async () => {
    if (!title || !body) {
      toast.error('Completa el título y el mensaje')
      return
    }

    const targetTokens = sendMode === 'all'
      ? tokens.map(t => t.token)
      : tokens.filter(t => selectedIds.has(t.id)).map(t => t.token)

    if (targetTokens.length === 0) {
      toast.error('Selecciona al menos un dispositivo')
      return
    }

    setSending(true)
    try {
      const res = await fetch('/api/send-notification', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title, body, tokens: targetTokens }),
      })
      const data = await res.json()
      if (data.success) {
        toast.success(data.message)
        setTitle('')
        setBody('')
        setSelectedIds(new Set())
      } else {
        toast.error(data.error || 'Error al enviar notificación')
      }
    } catch {
      toast.error('Error de conexión')
    } finally {
      setSending(false)
    }
  }

  const targetCount = sendMode === 'all' ? tokens.length : selectedIds.size

  return (
    <div className="space-y-6">
      <Card className="border-white/10 bg-zinc-950 p-6">
        <div className="flex items-center gap-3 mb-4">
          <Bell className="h-5 w-5 text-white" />
          <h3 className="font-bebas text-2xl tracking-wider text-white">Enviar Notificación Push</h3>
        </div>

        {/* Modo de envío */}
        <div className="flex gap-3 mb-4">
          <button
            onClick={() => setSendMode('all')}
            className={`px-4 py-2 rounded-full text-sm font-semibold transition-all ${sendMode === 'all' ? 'bg-white text-black' : 'bg-white/10 text-white/60 hover:bg-white/20'}`}
          >
            Todos ({tokens.length})
          </button>
          <button
            onClick={() => setSendMode('selected')}
            className={`px-4 py-2 rounded-full text-sm font-semibold transition-all ${sendMode === 'selected' ? 'bg-white text-black' : 'bg-white/10 text-white/60 hover:bg-white/20'}`}
          >
            Seleccionados ({selectedIds.size})
          </button>
        </div>

        <div className="space-y-4">
          <Input
            placeholder="Título de la notificación"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="border-white/20 bg-white/5 font-archivo text-white"
          />
          <Textarea
            placeholder="Mensaje de la notificación"
            value={body}
            onChange={(e) => setBody(e.target.value)}
            className="border-white/20 bg-white/5 font-archivo text-white"
            rows={3}
          />
          <Button
            onClick={sendNotification}
            disabled={sending || targetCount === 0}
            className="bg-white font-archivo text-sm uppercase tracking-widest text-black hover:bg-white/90"
          >
            {sending ? (
              <><Loader2 className="mr-2 h-4 w-4 animate-spin" />Enviando...</>
            ) : (
              <><Send className="mr-2 h-4 w-4" />Enviar a {targetCount} dispositivo{targetCount !== 1 ? 's' : ''}</>
            )}
          </Button>
        </div>
      </Card>

      <Card className="border-white/10 bg-zinc-950 p-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <Smartphone className="h-5 w-5 text-white" />
            <h3 className="font-bebas text-2xl tracking-wider text-white">Dispositivos Suscritos</h3>
          </div>
          <div className="flex items-center gap-3">
            {sendMode === 'selected' && tokens.length > 0 && (
              <button
                onClick={toggleAll}
                className="text-xs text-white/50 hover:text-white transition-colors"
              >
                {selectedIds.size === tokens.length ? 'Deseleccionar todos' : 'Seleccionar todos'}
              </button>
            )}
            <span className="rounded-full bg-white/10 px-3 py-1 font-archivo text-sm text-white">
              {tokens.length} dispositivo{tokens.length !== 1 ? 's' : ''}
            </span>
          </div>
        </div>

        {loading ? (
          <div className="flex items-center gap-2 text-white/40">
            <Loader2 className="h-4 w-4 animate-spin" />
            <span className="font-archivo text-sm">Cargando...</span>
          </div>
        ) : tokens.length === 0 ? (
          <p className="font-archivo text-sm text-white/40">
            No hay dispositivos suscritos todavía.
          </p>
        ) : (
          <div className="space-y-3">
            {tokens.map((t) => (
              <div
                key={t.id}
                className={`flex items-center justify-between rounded border px-4 py-3 transition-all ${
                  sendMode === 'selected' && selectedIds.has(t.id)
                    ? 'border-white/40 bg-white/10'
                    : 'border-white/10 bg-black/30'
                }`}
              >
                <div className="flex items-center gap-3 flex-1 min-w-0">
                  {sendMode === 'selected' && (
                    <input
                      type="checkbox"
                      checked={selectedIds.has(t.id)}
                      onChange={() => toggleSelect(t.id)}
                      className="w-4 h-4 accent-white shrink-0 cursor-pointer"
                    />
                  )}
                  <div className="min-w-0 cursor-pointer" onClick={() => sendMode === 'selected' && toggleSelect(t.id)}>
                    <p className="font-mono text-xs text-white/60 truncate">
                      {t.token.substring(0, 40)}...
                    </p>
                    <p className="mt-1 font-archivo text-xs text-white/30">
                      {new Date(t.created_at).toLocaleDateString('es-CO', {
                        year: 'numeric', month: 'short', day: 'numeric',
                        hour: '2-digit', minute: '2-digit',
                      })}
                    </p>
                  </div>
                </div>
                <Button
                  variant="destructive"
                  size="icon"
                  onClick={() => deleteToken(t.id)}
                  className="ml-4 shrink-0"
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            ))}
          </div>
        )}
      </Card>
    </div>
  )
}