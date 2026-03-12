"use client"

import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card } from '@/components/ui/card'
import { Save } from 'lucide-react'
import { toast } from 'sonner'

export function SettingsAdmin() {
  const [logoUrl, setLogoUrl] = useState('')
  const [landingVideoUrl, setLandingVideoUrl] = useState('')
  const [siteTitle, setSiteTitle] = useState('')

  useEffect(() => {
    fetchSettings()
  }, [])

  const fetchSettings = async () => {
    const { data } = await supabase
      .from('site_settings')
      .select('*')
    
    if (data) {
      data.forEach((setting) => {
        if (setting.key === 'logo_url') setLogoUrl(setting.value)
        if (setting.key === 'landing_video_url') setLandingVideoUrl(setting.value)
        if (setting.key === 'site_title') setSiteTitle(setting.value)
      })
    }
  }

  const updateSetting = async (key: string, value: string) => {
    const { error } = await supabase
      .from('site_settings')
      .upsert({ key, value }, { onConflict: 'key' })

    if (error) {
      toast.error('Error al actualizar configuración')
    } else {
      toast.success('Configuración actualizada')
    }
  }

  const saveAll = async () => {
    await updateSetting('logo_url', logoUrl)
    await updateSetting('landing_video_url', landingVideoUrl)
    await updateSetting('site_title', siteTitle)
  }

  return (
    <div className="space-y-6">
      <Card className="border-white/10 bg-zinc-950 p-6">
        <h3 className="mb-6 font-bebas text-2xl tracking-wider text-white">
          Configuración General
        </h3>
        <div className="space-y-4">
          <div>
            <label className="mb-2 block font-archivo text-sm text-white/80">
              Título del Sitio
            </label>
            <Input
              value={siteTitle}
              onChange={(e) => setSiteTitle(e.target.value)}
              className="border-white/20 bg-white/5 font-archivo text-white"
            />
          </div>

          <div>
            <label className="mb-2 block font-archivo text-sm text-white/80">
              URL del Logo
            </label>
            <Input
              value={logoUrl}
              onChange={(e) => setLogoUrl(e.target.value)}
              className="border-white/20 bg-white/5 font-archivo text-white"
            />
          </div>

          <div>
            <label className="mb-2 block font-archivo text-sm text-white/80">
              URL del Video de Landing
            </label>
            <Input
              value={landingVideoUrl}
              onChange={(e) => setLandingVideoUrl(e.target.value)}
              className="border-white/20 bg-white/5 font-archivo text-white"
            />
          </div>

          <Button
            onClick={saveAll}
            className="w-full bg-white font-archivo text-sm uppercase tracking-widest text-black hover:bg-white/90"
          >
            <Save className="mr-2 h-4 w-4" />
            Guardar Cambios
          </Button>
        </div>
      </Card>

      <Card className="border-white/10 bg-zinc-950 p-6">
        <h3 className="mb-4 font-bebas text-2xl tracking-wider text-white">
          Instrucciones
        </h3>
        <div className="space-y-2 font-archivo text-sm text-white/80">
          <p>• Para cambiar el video de la landing, sube un video a un servicio como Mixkit o usa una URL directa</p>
          <p>• Para agregar videos de TikTok, copia la URL completa del video desde la app</p>
          <p>• Para covers, puedes usar URLs de Unsplash o subir imágenes a un servicio de hosting</p>
          <p>• Todos los cambios se reflejan inmediatamente en el sitio web</p>
        </div>
      </Card>
    </div>
  )
}
