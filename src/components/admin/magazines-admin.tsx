"use client"

import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Card } from '@/components/ui/card'
import { Plus, Trash2, ChevronDown, ChevronUp } from 'lucide-react'
import { toast } from 'sonner'

interface Magazine {
  id: string
  title: string
  artista: string
  descripcion?: string | null
  portada_url: string
  slug: string
  position?: number
  created_at?: string
}

interface MagazinePage {
  id: string
  magazine_id: string
  image_url: string
  position: number
}

export function MagazineAdmin() {
  const [magazines, setMagazines] = useState<Magazine[]>([])
  const [expandedId, setExpandedId] = useState<string | null>(null)
  const [pages, setPages] = useState<Record<string, MagazinePage[]>>({})

  const [title, setTitle] = useState('')
  const [artista, setArtista] = useState('')
  const [descripcion, setDescripcion] = useState('')
  const [portadaUrl, setPortadaUrl] = useState('')
  const [slug, setSlug] = useState('')
  const [newPageUrl, setNewPageUrl] = useState('')

  useEffect(() => {
    fetchMagazines()
  }, [])

  const fetchMagazines = async () => {
    const { data } = await supabase
      .from('magazines')
      .select('id,title,artista,portada_url,slug,position')
      .order('position', { ascending: true })
    if (data) setMagazines(data)
  }

  const fetchPages = async (magazineId: string) => {
    const { data } = await supabase
      .from('magazine_pages')
      .select('*')
      .eq('magazine_id', magazineId)
      .order('position')
    if (data) setPages(prev => ({ ...prev, [magazineId]: data }))
  }

  const toggleExpand = async (id: string) => {
    if (expandedId === id) {
      setExpandedId(null)
    } else {
      setExpandedId(id)
      if (!pages[id]) await fetchPages(id)
    }
  }

  const addMagazine = async () => {
    if (!title || !artista || !portadaUrl || !slug) {
      toast.error('Título, artista, portada y slug son obligatorios')
      return
    }
    const { error } = await supabase.from('magazines').insert({
      title,
      artista,
      descripcion: descripcion || null,
      portada_url: portadaUrl,
      slug: slug.toLowerCase().replace(/\s+/g, '-'),
    })
    if (error) {
      toast.error('Error al crear revista')
    } else {
      toast.success('Revista creada')

      // Notificación automática
      try {
        const res = await fetch('/api/send-notification', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            title: 'Nueva revista disponible',
            body: `${artista} — ${title} ya está disponible en On Repeat`,
          }),
        })
        const data = await res.json()
        if (data.success) {
          toast.success(`Notificación enviada: ${data.message}`)
        }
      } catch {
        console.log('Error enviando notificación automática')
      }

      setTitle(''); setArtista(''); setDescripcion('')
      setPortadaUrl(''); setSlug('')
      fetchMagazines()
    }
  }

  const deleteMagazine = async (id: string) => {
    const { error } = await supabase.from('magazines').delete().eq('id', id)
    if (error) {
      toast.error('Error al eliminar revista')
    } else {
      toast.success('Revista eliminada')
      fetchMagazines()
    }
  }

  const addPage = async (magazineId: string) => {
    if (!newPageUrl) {
      toast.error('Ingresa una URL de imagen')
      return
    }
    const currentPages = pages[magazineId] || []
    const { error } = await supabase.from('magazine_pages').insert({
      magazine_id: magazineId,
      image_url: newPageUrl,
      position: currentPages.length + 1,
    })
    if (error) {
      toast.error('Error al agregar página')
    } else {
      toast.success('Página agregada')
      setNewPageUrl('')
      fetchPages(magazineId)
    }
  }

  const deletePage = async (pageId: string, magazineId: string) => {
    const { error } = await supabase.from('magazine_pages').delete().eq('id', pageId)
    if (error) {
      toast.error('Error al eliminar página')
    } else {
      toast.success('Página eliminada')
      fetchPages(magazineId)
    }
  }

  return (
    <div className="space-y-6">
      <Card className="border-white/10 bg-zinc-950 p-6">
        <h3 className="mb-4 font-bebas text-2xl tracking-wider text-white">
          Nueva Revista
        </h3>
        <div className="space-y-4">
          <Input
            placeholder="Título (ej: Billions Club)"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="border-white/20 bg-white/5 font-archivo text-white"
          />
          <Input
            placeholder="Artista (ej: Bad Bunny)"
            value={artista}
            onChange={(e) => setArtista(e.target.value)}
            className="border-white/20 bg-white/5 font-archivo text-white"
          />
          <Input
            placeholder="Slug URL (ej: bad-bunny-billions-club)"
            value={slug}
            onChange={(e) => setSlug(e.target.value)}
            className="border-white/20 bg-white/5 font-archivo text-white"
          />
          <Input
            placeholder="URL de la portada"
            value={portadaUrl}
            onChange={(e) => setPortadaUrl(e.target.value)}
            className="border-white/20 bg-white/5 font-archivo text-white"
          />
          <Textarea
            placeholder="Descripción (opcional)"
            value={descripcion}
            onChange={(e) => setDescripcion(e.target.value)}
            className="border-white/20 bg-white/5 font-archivo text-white"
          />
          <Button
            onClick={addMagazine}
            className="bg-white font-archivo text-sm uppercase tracking-widest text-black hover:bg-white/90"
          >
            <Plus className="mr-2 h-4 w-4" />
            Crear Revista
          </Button>
        </div>
      </Card>

      <div className="space-y-4">
        {magazines.map((magazine) => (
          <Card key={magazine.id} className="border-white/10 bg-zinc-950 p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4 flex-1">
                <img
                  src={magazine.portada_url}
                  alt={magazine.title}
                  className="h-16 w-12 rounded object-cover"
                />
                <div>
                  <h4 className="font-archivo text-lg text-white">{magazine.title}</h4>
                  <p className="font-archivo text-sm text-white/60">{magazine.artista}</p>
                  <p className="font-archivo text-xs text-white/40">/{magazine.slug}</p>
                </div>
              </div>
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => toggleExpand(magazine.id)}
                  className="border-white/20 text-white hover:bg-white/10"
                >
                  {expandedId === magazine.id ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                </Button>
                <Button
                  variant="destructive"
                  size="icon"
                  onClick={() => deleteMagazine(magazine.id)}
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            </div>

            {expandedId === magazine.id && (
              <div className="mt-4 border-t border-white/10 pt-4 space-y-4">
                <h5 className="font-archivo text-sm uppercase tracking-widest text-white/60">
                  Páginas ({pages[magazine.id]?.length || 0})
                </h5>
                <div className="flex gap-2">
                  <Input
                    placeholder="URL de la imagen de la página"
                    value={newPageUrl}
                    onChange={(e) => setNewPageUrl(e.target.value)}
                    className="border-white/20 bg-white/5 font-archivo text-white"
                  />
                  <Button
                    onClick={() => addPage(magazine.id)}
                    className="bg-white text-black hover:bg-white/90 shrink-0"
                  >
                    <Plus className="h-4 w-4" />
                  </Button>
                </div>
                <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
                  {(pages[magazine.id] || []).map((page) => (
                    <div key={page.id} className="relative group">
                      <img
                        src={page.image_url}
                        alt={`Página ${page.position}`}
                        className="w-full rounded object-cover aspect-[3/4]"
                      />
                      <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity rounded flex items-center justify-center">
                        <Button
                          variant="destructive"
                          size="icon"
                          onClick={() => deletePage(page.id, magazine.id)}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                      <p className="text-center text-xs text-white/40 mt-1">p.{page.position}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </Card>
        ))}
      </div>
    </div>
  )
}