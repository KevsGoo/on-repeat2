"use client"

import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Card } from '@/components/ui/card'
import { Plus, Trash2, Eye, EyeOff } from 'lucide-react'
import { toast } from 'sonner'

interface CoverImage {
  id: string
  image_url: string
  title: string | null
  description: string | null
  position: number
  is_visible: boolean
}

export function CoverAdmin() {
  const [images, setImages] = useState<CoverImage[]>([])
  const [newImageUrl, setNewImageUrl] = useState('')
  const [newTitle, setNewTitle] = useState('')
  const [newDescription, setNewDescription] = useState('')

  useEffect(() => {
    fetchImages()
  }, [])

  const fetchImages = async () => {
    const { data } = await supabase
      .from('cover_images')
      .select('*')
      .order('position')
    
    if (data) setImages(data)
  }

  const addImage = async () => {
    if (!newImageUrl) {
      toast.error('Por favor ingresa una URL de imagen')
      return
    }

    const { error } = await supabase
      .from('cover_images')
      .insert({
        image_url: newImageUrl,
        title: newTitle || null,
        description: newDescription || null,
        position: images.length + 1,
        is_visible: true
      })

    if (error) {
      toast.error('Error al agregar imagen')
    } else {
      toast.success('Imagen agregada')
      setNewImageUrl('')
      setNewTitle('')
      setNewDescription('')
      fetchImages()
    }
  }

  const deleteImage = async (id: string) => {
    const { error } = await supabase
      .from('cover_images')
      .delete()
      .eq('id', id)

    if (error) {
      toast.error('Error al eliminar imagen')
    } else {
      toast.success('Imagen eliminada')
      fetchImages()
    }
  }

  const toggleVisibility = async (id: string, currentVisibility: boolean) => {
    const { error } = await supabase
      .from('cover_images')
      .update({ is_visible: !currentVisibility })
      .eq('id', id)

    if (error) {
      toast.error('Error al actualizar visibilidad')
    } else {
      toast.success('Visibilidad actualizada')
      fetchImages()
    }
  }

  return (
    <div className="space-y-6">
      <Card className="border-white/10 bg-zinc-950 p-6">
        <h3 className="mb-4 font-bebas text-2xl tracking-wider text-white">
          Agregar Cover Image
        </h3>
        <div className="space-y-4">
          <Input
            placeholder="URL de la imagen (ej: https://unsplash.com/...)"
            value={newImageUrl}
            onChange={(e) => setNewImageUrl(e.target.value)}
            className="border-white/20 bg-white/5 font-archivo text-white"
          />
          <Input
            placeholder="Título (opcional)"
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
            className="border-white/20 bg-white/5 font-archivo text-white"
          />
          <Textarea
            placeholder="Descripción (opcional)"
            value={newDescription}
            onChange={(e) => setNewDescription(e.target.value)}
            className="border-white/20 bg-white/5 font-archivo text-white"
          />
          <Button
            onClick={addImage}
            className="bg-white font-archivo text-sm uppercase tracking-widest text-black hover:bg-white/90"
          >
            <Plus className="mr-2 h-4 w-4" />
            Agregar Imagen
          </Button>
        </div>
      </Card>

      <div className="grid gap-4">
        {images.map((image) => (
          <Card
            key={image.id}
            className="flex items-center justify-between border-white/10 bg-zinc-950 p-4"
          >
            <div className="flex items-center gap-4 flex-1">
              <img
                src={image.image_url}
                alt={image.title || 'Cover'}
                className="h-16 w-16 rounded object-cover"
              />
              <div>
                <h4 className="font-archivo text-lg text-white">
                  {image.title || 'Sin título'}
                </h4>
                {image.description && (
                  <p className="font-archivo text-sm text-white/60">{image.description}</p>
                )}
              </div>
            </div>
            <div className="flex gap-2">
              <Button
                variant="outline"
                size="icon"
                onClick={() => toggleVisibility(image.id, image.is_visible)}
                className="border-white/20 text-white hover:bg-white/10"
              >
                {image.is_visible ? <Eye className="h-4 w-4" /> : <EyeOff className="h-4 w-4" />}
              </Button>
              <Button
                variant="destructive"
                size="icon"
                onClick={() => deleteImage(image.id)}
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
