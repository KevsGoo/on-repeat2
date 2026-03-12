"use client"

import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card } from '@/components/ui/card'
import { Plus, Trash2, Eye, EyeOff } from 'lucide-react'
import { toast } from 'sonner'

interface SocialLink {
  id: string
  platform: string
  url: string
  icon: string | null
  position: number
  is_visible: boolean
}

export function SocialLinksAdmin() {
  const [links, setLinks] = useState<SocialLink[]>([])
  const [newPlatform, setNewPlatform] = useState('')
  const [newUrl, setNewUrl] = useState('')

  useEffect(() => {
    fetchLinks()
  }, [])

  const fetchLinks = async () => {
    const { data } = await supabase
      .from('social_links')
      .select('*')
      .order('position')
    
    if (data) setLinks(data)
  }

  const addLink = async () => {
    if (!newPlatform || !newUrl) {
      toast.error('Por favor completa todos los campos')
      return
    }

    const { error } = await supabase
      .from('social_links')
      .insert({
        platform: newPlatform,
        url: newUrl,
        position: links.length + 1,
        is_visible: true
      })

    if (error) {
      toast.error('Error al agregar link')
    } else {
      toast.success('Link agregado')
      setNewPlatform('')
      setNewUrl('')
      fetchLinks()
    }
  }

  const deleteLink = async (id: string) => {
    const { error } = await supabase
      .from('social_links')
      .delete()
      .eq('id', id)

    if (error) {
      toast.error('Error al eliminar link')
    } else {
      toast.success('Link eliminado')
      fetchLinks()
    }
  }

  const toggleVisibility = async (id: string, currentVisibility: boolean) => {
    const { error } = await supabase
      .from('social_links')
      .update({ is_visible: !currentVisibility })
      .eq('id', id)

    if (error) {
      toast.error('Error al actualizar visibilidad')
    } else {
      toast.success('Visibilidad actualizada')
      fetchLinks()
    }
  }

  return (
    <div className="space-y-6">
      <Card className="border-white/10 bg-zinc-950 p-6">
        <h3 className="mb-4 font-bebas text-2xl tracking-wider text-white">
          Agregar Red Social
        </h3>
        <div className="grid gap-4 md:grid-cols-3">
          <Input
            placeholder="Plataforma (ej: TikTok)"
            value={newPlatform}
            onChange={(e) => setNewPlatform(e.target.value)}
            className="border-white/20 bg-white/5 font-archivo text-white"
          />
          <Input
            placeholder="URL completa"
            value={newUrl}
            onChange={(e) => setNewUrl(e.target.value)}
            className="border-white/20 bg-white/5 font-archivo text-white"
          />
          <Button
            onClick={addLink}
            className="bg-white font-archivo text-sm uppercase tracking-widest text-black hover:bg-white/90"
          >
            <Plus className="mr-2 h-4 w-4" />
            Agregar
          </Button>
        </div>
      </Card>

      <div className="grid gap-4">
        {links.map((link) => (
          <Card
            key={link.id}
            className="flex items-center justify-between border-white/10 bg-zinc-950 p-4"
          >
            <div>
              <h4 className="font-archivo text-lg text-white">{link.platform}</h4>
              <p className="font-archivo text-sm text-white/60">{link.url}</p>
            </div>
            <div className="flex gap-2">
              <Button
                variant="outline"
                size="icon"
                onClick={() => toggleVisibility(link.id, link.is_visible)}
                className="border-white/20 text-white hover:bg-white/10"
              >
                {link.is_visible ? <Eye className="h-4 w-4" /> : <EyeOff className="h-4 w-4" />}
              </Button>
              <Button
                variant="destructive"
                size="icon"
                onClick={() => deleteLink(link.id)}
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  )
}
