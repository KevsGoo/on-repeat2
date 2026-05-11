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

  useEffect(() => {
    fetchTokens()
  }, [])

  const fetchTokens = async () => {
    setLoading(true)
    const { data } = await supabase
      .from('notification_tokens')
      .select('id,title,artista,portada_url,slug,position')
      .order('position', { ascending: true })
    if (data) setTokens(data)
    setLoading(false)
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
    setSending(true)
    try {
      const res = await fetch('/api/send-notification', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title, body }),
      })
      const data = await res.json()
      if (data.success) {
        toast.success(data.message)
        setTitle('')
        setBody('')
      } else {
        toast.error(data.error || 'Error al enviar notificación')
      }
    } catch {
      toast.error('Error de conexión')
    } finally {
      setSending(false)
    }
  }

  return (
    <div className="space-y-6">
      {/* Send notification */}
      <Card className="border-white/10 bg-zinc-950 p-6">
        <div className="flex items-center gap-3 mb-4">
          <Bell className="h-5 w-5 text-white" />
          <h3 className="font-bebas text-2xl tracking-wider text-white">
            Enviar Notificación Push
          </h3>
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
            disabled={sending || tokens.length === 0}
            className="bg-white font-archivo text-sm uppercase tracking-widest text-black hover:bg-white/90"
          >
            {sending ? (
              <><Loader2 className="mr-2 h-4 w-4 animate-spin" />Enviando...</>
            ) : (
              <><Send className="mr-2 h-4 w-4" />Enviar a {tokens.length} dispositivo{tokens.length !== 1 ? 's' : ''}</>
            )}
          </Button>
        </div>
      </Card>

      {/* Device list */}
      <Card className="border-white/10 bg-zinc-950 p-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <Smartphone className="h-5 w-5 text-white" />
            <h3 className="font-bebas text-2xl tracking-wider text-white">
              Dispositivos Suscritos
            </h3>
          </div>
          <span className="rounded-full bg-white/10 px-3 py-1 font-archivo text-sm text-white">
            {tokens.length} dispositivo{tokens.length !== 1 ? 's' : ''}
          </span>
        </div>

        {loading ? (
          <div className="flex items-center gap-2 text-white/40">
            <Loader2 className="h-4 w-4 animate-spin" />
            <span className="font-archivo text-sm">Cargando...</span>
          </div>
        ) : tokens.length === 0 ? (
          <p className="font-archivo text-sm text-white/40">
            No hay dispositivos suscritos todavía. Los dispositivos aparecen aquí cuando los usuarios aceptan las notificaciones en el sitio.
          </p>
        ) : (
          <div className="space-y-3">
            {tokens.map((t) => (
              <div
                key={t.id}
                className="flex items-center justify-between rounded border border-white/10 bg-black/30 px-4 py-3"
              >
                <div>
                  <p className="font-mono text-xs text-white/60 break-all">
                    {t.token.substring(0, 40)}...
                  </p>
                  <p className="mt-1 font-archivo text-xs text-white/30">
                    {new Date(t.created_at).toLocaleDateString('es-CO', {
                      year: 'numeric',
                      month: 'short',
                      day: 'numeric',
                      hour: '2-digit',
                      minute: '2-digit',
                    })}
                  </p>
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
