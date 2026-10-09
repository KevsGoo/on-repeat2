"use client"

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Navigation } from '@/components/navigation'
import { Footer } from '@/components/footer'
import { ContactForm } from '@/components/contact-form'
import { supabase } from '@/lib/supabase'

interface CoverImage {
  id: string
  image_url: string
  title: string | null
  description: string | null
  position: number
}

function CoverCard({ image, index }: { image: CoverImage; index: number }) {
  const [hovered, setHovered] = useState(false)

  return (
    <motion.div
      key={image.id}
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: Math.min(index, 6) * 0.08, duration: 0.6, ease: "easeOut" }}
      className="relative break-inside-avoid mb-4 overflow-hidden rounded-lg cursor-pointer"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onTouchStart={() => setHovered(true)}
      onTouchEnd={() => setTimeout(() => setHovered(false), 1200)}
    >
      {/* Image — corte plano, sin zoom */}
      <img
        src={image.image_url}
        alt={image.title || 'Cover Image'}
        className="w-full object-cover"
      />

      {/* Dark gradient overlay — fade plano */}
      <div
        className="absolute inset-0 transition-opacity duration-200"
        style={{
          background: 'linear-gradient(to top, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.3) 50%, transparent 100%)',
          opacity: hovered ? 1 : 0,
        }}
      />

      {/* Text: fade plano, subida corta */}
      <div
        className="absolute bottom-0 left-0 right-0 px-4 py-5 transition-all duration-200 ease-out"
        style={{
          transform: hovered ? 'translateY(0)' : 'translateY(12px)',
          opacity: hovered ? 1 : 0,
        }}
      >
        {image.title && (
          <p className="font-bebas text-xl tracking-widest text-white leading-none">
            {image.title}
          </p>
        )}
        {image.description && (
          <p className="mt-1 font-archivo text-xs uppercase tracking-[0.2em] text-white/70">
            {image.description}
          </p>
        )}
      </div>
    </motion.div>
  )
}

export default function CoverPage() {
  const [images, setImages] = useState<CoverImage[]>([])
  const [isContactOpen, setIsContactOpen] = useState(false)

  useEffect(() => {
    const fetchImages = async () => {
      const { data } = await supabase
        .from('cover_images')
        .select('*')
        .eq('is_visible', true)
        .order('position')

      if (data) setImages(data)
    }

    fetchImages()
  }, [])

  return (
    <div className="min-h-screen bg-black">
      <Navigation onContactClick={() => setIsContactOpen(true)} />

      <div className="mx-auto max-w-7xl px-6 pt-32 pb-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="mb-16 text-center"
        >
          <h1 className="mb-4 font-bebas text-7xl tracking-wider text-white md:text-8xl">
            Cover
          </h1>
          <p className="font-archivo text-sm uppercase tracking-[0.3em] text-white/60">
            Visual Portfolio
          </p>
        </motion.div>

        {images.length === 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.6, ease: "easeOut" }}
            className="text-center"
          >
            <p className="font-archivo text-white/60">
              No hay imágenes disponibles. Ve al panel de administración para agregar contenido.
            </p>
          </motion.div>
        ) : (
          <div className="columns-1 gap-4 md:columns-2 lg:columns-3 xl:columns-4">
            {images.map((image, index) => (
              <CoverCard key={image.id} image={image} index={index} />
            ))}
          </div>
        )}
      </div>

      <Footer onContactClick={() => setIsContactOpen(true)} />
      <ContactForm isOpen={isContactOpen} onClose={() => setIsContactOpen(false)} />
    </div>
  )
}
