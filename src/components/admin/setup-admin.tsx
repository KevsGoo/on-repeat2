"use client"

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { toast } from 'sonner'
import { Database, Copy, CheckCircle, AlertCircle, Loader2 } from 'lucide-react'

export function SetupAdmin() {
  const [loading, setLoading] = useState(false)
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle')
  const [sql, setSql] = useState('')
  const [message, setMessage] = useState('')
  const [copied, setCopied] = useState(false)

  const runSetup = async () => {
    setLoading(true)
    setStatus('idle')
    try {
      const res = await fetch('/api/setup-db', { method: 'POST' })
      const data = await res.json()

      if (data.success) {
        setStatus('success')
        setMessage(data.message)
        toast.success('Base de datos configurada correctamente')
      } else {
        setStatus('error')
        setMessage(data.message)
        if (data.sql) setSql(data.sql)
        toast.error('No se pudo ejecutar automáticamente')
      }
    } catch {
      setStatus('error')
      setMessage('Error de conexión')
    } finally {
      setLoading(false)
    }
  }

  const loadSql = async () => {
    const res = await fetch('/api/setup-db')
    const data = await res.json()
    setSql(data.sql)
  }

  const copySql = () => {
    navigator.clipboard.writeText(sql)
    setCopied(true)
    toast.success('SQL copiado al portapapeles')
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="space-y-6">
      <Card className="border-white/10 bg-zinc-950 p-6">
        <div className="flex items-center gap-3 mb-4">
          <Database className="h-6 w-6 text-white" />
          <h3 className="font-bebas text-2xl tracking-wider text-white">
            Configurar Base de Datos
          </h3>
        </div>
        <p className="font-archivo text-sm text-white/60 mb-6">
          Crea las tablas necesarias en Supabase para que funcione el panel de administración.
        </p>

        {status === 'success' && (
          <div className="mb-4 flex items-center gap-2 rounded border border-green-500/30 bg-green-500/10 p-3">
            <CheckCircle className="h-5 w-5 text-green-400" />
            <p className="font-archivo text-sm text-green-400">{message}</p>
          </div>
        )}

        {status === 'error' && (
          <div className="mb-4 rounded border border-red-500/30 bg-red-500/10 p-3">
            <div className="flex items-center gap-2 mb-1">
              <AlertCircle className="h-5 w-5 text-red-400" />
              <p className="font-archivo text-sm text-red-400">{message}</p>
            </div>
          </div>
        )}

        <div className="flex flex-wrap gap-3">
          <Button
            onClick={runSetup}
            disabled={loading || status === 'success'}
            className="bg-white font-archivo text-sm uppercase tracking-widest text-black hover:bg-white/90"
          >
            {loading ? (
              <><Loader2 className="mr-2 h-4 w-4 animate-spin" />Configurando...</>
            ) : status === 'success' ? (
              <><CheckCircle className="mr-2 h-4 w-4" />Configurado</>
            ) : (
              <><Database className="mr-2 h-4 w-4" />Configurar Automáticamente</>
            )}
          </Button>

          <Button
            variant="outline"
            onClick={loadSql}
            className="border-white/20 font-archivo text-sm uppercase tracking-widest text-white hover:bg-white/10"
          >
            Ver SQL Manual
          </Button>
        </div>
      </Card>

      {sql && (
        <Card className="border-white/10 bg-zinc-950 p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bebas text-xl tracking-wider text-white">
              SQL — Ejecutar en Supabase SQL Editor
            </h3>
            <Button
              size="sm"
              variant="outline"
              onClick={copySql}
              className="border-white/20 font-archivo text-xs uppercase tracking-widest text-white hover:bg-white/10"
            >
              {copied ? <CheckCircle className="mr-2 h-3 w-3" /> : <Copy className="mr-2 h-3 w-3" />}
              {copied ? 'Copiado' : 'Copiar'}
            </Button>
          </div>
          <p className="font-archivo text-xs text-white/40 mb-3">
            Ve a{' '}
            <a
              href="https://supabase.com/dashboard/project/vpnkulspeflxrjsmicqd/sql/new"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/70 underline hover:text-white"
            >
              Supabase SQL Editor
            </a>
            , pega este SQL y ejecútalo.
          </p>
          <pre className="overflow-x-auto rounded bg-black/50 p-4 font-mono text-xs text-green-400 whitespace-pre-wrap">
            {sql.trim()}
          </pre>
        </Card>
      )}

      <Card className="border-white/10 bg-zinc-950 p-6">
        <h3 className="mb-3 font-bebas text-xl tracking-wider text-white">
          Tablas que se crearán
        </h3>
        <div className="grid gap-2 font-archivo text-sm text-white/70">
          {[
            { name: 'menu_items', desc: 'Items del menú de navegación' },
            { name: 'tiktok_videos', desc: 'Videos de TikTok embebidos' },
            { name: 'cover_images', desc: 'Imágenes del cover/hero' },
            { name: 'social_links', desc: 'Links de redes sociales' },
            { name: 'site_settings', desc: 'Configuración general del sitio' },
            { name: 'notification_tokens', desc: 'Dispositivos suscritos a notificaciones' },
          ].map((t) => (
            <div key={t.name} className="flex items-center gap-3">
              <span className="rounded bg-white/10 px-2 py-0.5 font-mono text-xs text-white">
                {t.name}
              </span>
              <span>{t.desc}</span>
            </div>
          ))}
        </div>
      </Card>
    </div>
  )
}
