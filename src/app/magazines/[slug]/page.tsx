"use client"

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { useParams, useRouter } from 'next/navigation'
import { Navigation } from '@/components/navigation'
import { Footer } from '@/components/footer'
import { ContactForm } from '@/components/contact-form'
import { supabase } from '@/lib/supabase'
import { ArrowLeft } from 'lucide-react'

interface Magazine {
  id: string
  title: string
  artista: string
  descripcion: string | null
  portada_url: string
  slug: string
}

interface MagazinePage {
  id: string
  image_url: string
  position: number
}

export default function MagazineDetailPage() {
  const params = useParams()
  const router = useRouter()
  const [magazine, setMagazine] = useState<Magazine | null>(null)
  const [pages, setPages] = useState<MagazinePage[]>([])
  const [isContactOpen, setIsContactOpen] = useState(false)

  useEffect(() => {
    const fetchMagazine = async () => {
      const { data: mag } = await supabase
        .from('magazines')
        .select('*')
        .eq('slug', params.slug)
        .single()

      if (mag) {
        setMagazine(mag)
        const { data: pgs } = await supabase
          .from('magazine_pages')
          .select('*')
          .eq('magazine_id', mag.id)
          .order('position')
        if (pgs) setPages(pgs)
      }
    }
    fetchMagazine()
  }, [params.slug])

  if (!magazine) return (
    <div className="min-h-screen bg-black flex items-center justify-center">
      <p className="font-archivo text-white/60">Cargando...</p>
    </div>
  )

  return (
    <div className="min-h-screen bg-black">
      <Navigation onContactClick={() => setIsContactOpen(true)} />

      <div className="mx-auto max-w-4xl px-6 pt-32 pb-20">

        {/* Back button */}
        <button
          onClick={() => router.push('/magazines')}
          className="mb-8 flex items-center gap-2 font-archivo text-sm uppercase tracking-widest text-white/60 hover:text-white transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          Volver
        </button>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-12 text-center"
        >
          <h1 className="mb-2 font-bebas text-6xl tracking-wider text-white md:text-7xl">
            {magazine.artista}
          </h1>
          <p className="font-archivo text-sm uppercase tracking-[0.3em] text-white/60">
            {magazine.title}
          </p>
          {magazine.descripcion && (
            <p className="mt-4 font-archivo text-white/50 max-w-lg mx-auto">
              {magazine.descripcion}
            </p>
          )}
        </motion.div>

        {/* Páginas */}
        <div className="space-y-2">
          {pages.map((page, index) => (
            <motion.div
              key={page.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05, duration: 0.6 }}
            >
              <img
                src={page.image_url}
                alt={`Página ${page.position}`}
                className="w-full rounded-lg"
              />
            </motion.div>
          ))}
        </div>

      </div>

      <Footer onContactClick={() => setIsContactOpen(true)} />
      <ContactForm isOpen={isContactOpen} onClose={() => setIsContactOpen(false)} />
    </div>
  )
}