"use client"

import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card } from '@/components/ui/card'
import { Plus, Trash2, Eye, EyeOff } from 'lucide-react'
import { toast } from 'sonner'

interface TikTokVideo {
  id: string
  tiktok_url: string
  video_id: string
  title: string | null
  author_name: string | null
  thumbnail_url: string | null
  position: number
  is_visible: boolean
}

export function VideosAdmin() {
  const [videos, setVideos] = useState<TikTokVideo[]>([])
  const [newUrl, setNewUrl] = useState('')
  const [newTitle, setNewTitle] = useState('')

  useEffect(() => {
    fetchVideos()
  }, [])

  const fetchVideos = async () => {
    const { data } = await supabase
    .from('tiktok_videos')
    .select('*')
    .order('created_at', { ascending: true })
    
    if (data) setVideos(data)
  }

  const addVideo = async () => {
    if (!newUrl) {
      toast.error('Por favor ingresa una URL de TikTok')
      return
    }

    const videoIdMatch = newUrl.match(/\/video\/(\d+)/)
    const videoId = videoIdMatch ? videoIdMatch[1] : Date.now().toString()

    const { error } = await supabase
      .from('tiktok_videos')
      .insert({
        tiktok_url: newUrl,
        video_id: videoId,
        title: newTitle || null,
        position: videos.length + 1,
        is_visible: true
      })

    if (error) {
      toast.error('Error al agregar video')
    } else {
      toast.success('Video agregado')
      setNewUrl('')
      setNewTitle('')
      fetchVideos()
    }
  }

  const deleteVideo = async (id: string) => {
    const { error } = await supabase
      .from('tiktok_videos')
      .delete()
      .eq('id', id)

    if (error) {
      toast.error('Error al eliminar video')
    } else {
      toast.success('Video eliminado')
      fetchVideos()
    }
  }

  const toggleVisibility = async (id: string, currentVisibility: boolean) => {
    const { error } = await supabase
      .from('tiktok_videos')
      .update({ is_visible: !currentVisibility })
      .eq('id', id)

    if (error) {
      toast.error('Error al actualizar visibilidad')
    } else {
      toast.success('Visibilidad actualizada')
      fetchVideos()
    }
  }

  return (
    <div className="space-y-6">
      <Card className="border-white/10 bg-zinc-950 p-6">
        <h3 className="mb-4 font-bebas text-2xl tracking-wider text-white">
          Agregar Video de TikTok
        </h3>
        <div className="grid gap-4 md:grid-cols-3">
          <Input
            placeholder="URL de TikTok"
            value={newUrl}
            onChange={(e) => setNewUrl(e.target.value)}
            className="border-white/20 bg-white/5 font-archivo text-white md:col-span-2"
          />
          <Input
            placeholder="Título (opcional)"
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
            className="border-white/20 bg-white/5 font-archivo text-white"
          />
        </div>
        <Button
          onClick={addVideo}
          className="mt-4 bg-white font-archivo text-sm uppercase tracking-widest text-black hover:bg-white/90"
        >
          <Plus className="mr-2 h-4 w-4" />
          Agregar Video
        </Button>
      </Card>

      <div className="grid gap-4">
        {videos.map((video) => (
          <Card
            key={video.id}
            className="flex items-center justify-between border-white/10 bg-zinc-950 p-4"
          >
            <div className="flex-1">
              <h4 className="font-archivo text-lg text-white">
                {video.title || `Video ${video.video_id}`}
              </h4>
              <p className="font-archivo text-sm text-white/60">{video.tiktok_url}</p>
            </div>
            <div className="flex gap-2">
              <Button
                variant="outline"
                size="icon"
                onClick={() => toggleVisibility(video.id, video.is_visible)}
                className="border-white/20 text-white hover:bg-white/10"
              >
                {video.is_visible ? <Eye className="h-4 w-4" /> : <EyeOff className="h-4 w-4" />}
              </Button>
              <Button
                variant="destructive"
                size="icon"
                onClick={() => deleteVideo(video.id)}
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
