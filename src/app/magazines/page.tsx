"use client"

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { useRouter } from 'next/navigation'
import { Navigation } from '@/components/navigation'
import { Footer } from '@/components/footer'
import { ContactForm } from '@/components/contact-form'
import { supabase } from '@/lib/supabase'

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

function MagazineCard({ magazine, index }: { magazine: Magazine; index: number }) {
  const [hovered, setHovered] = useState(false)
  const router = useRouter()

  return (
    <motion.div
      key={magazine.id}
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.08, duration: 0.6 }}
      className="relative break-inside-avoid mb-4 overflow-hidden rounded-lg cursor-pointer"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onTouchStart={() => setHovered(true)}
      onTouchEnd={() => setTimeout(() => setHovered(false), 1200)}
      onClick={() => router.push(`/magazines/${magazine.slug}`)}
    >
      <img
        src={magazine.portada_url}
        alt={magazine.title}
        className="w-full object-cover transition-transform duration-500"
        style={{ transform: hovered ? 'scale(1.04)' : 'scale(1)' }}
      />

      <div
        className="absolute inset-0 transition-opacity duration-300"
        style={{
          background: 'linear-gradient(to top, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.3) 50%, transparent 100%)',
          opacity: hovered ? 1 : 0.4,
        }}
      />

      <div
        className="absolute bottom-0 left-0 right-0 px-4 py-5 transition-all duration-300"
        style={{
          transform: hovered ? 'translateY(0)' : 'translateY(4px)',
          opacity: hovered ? 1 : 0.9,
        }}
      >
        <p className="font-bebas text-xl tracking-widest text-white leading-none">
          {magazine.artista}
        </p>
        <p className="mt-1 font-archivo text-xs uppercase tracking-[0.2em] text-white/70">
          {magazine.title}
        </p>
      </div>
    </motion.div>
  )
}

export default function MagazinesPage() {
  const [magazines, setMagazines] = useState<Magazine[]>([])
  const [isContactOpen, setIsContactOpen] = useState(false)

  useEffect(() => {
    const fetchMagazines = async () => {
      const { data } = await supabase
        .from('magazines')
        .select('id,title,artista,portada_url,slug,position')
        .order('position', { ascending: true })
      if (data) setMagazines(data)
    }
    fetchMagazines()
  }, [])

  return (
    <div className="min-h-screen bg-black">
      <Navigation onContactClick={() => setIsContactOpen(true)} />

      <div className="mx-auto max-w-7xl px-6 pt-32 pb-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-16 text-center"
        >
          <h1 className="mb-4 font-bebas text-7xl tracking-wider text-white md:text-8xl">
            Magazines
          </h1>
          <p className="font-archivo text-sm uppercase tracking-[0.3em] text-white/60">
            Ediciones especiales
          </p>
        </motion.div>

        {magazines.length === 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-center"
          >
            <p className="font-archivo text-white/60">
              No hay revistas disponibles aún.
            </p>
          </motion.div>
        ) : (
          <div className="columns-1 gap-4 md:columns-2 lg:columns-3 xl:columns-4">
            {magazines.map((magazine, index) => (
              <MagazineCard key={magazine.id} magazine={magazine} index={index} />
            ))}
          </div>
        )}
      </div>

      <Footer onContactClick={() => setIsContactOpen(true)} />
      <ContactForm isOpen={isContactOpen} onClose={() => setIsContactOpen(false)} />
    </div>
  )
}