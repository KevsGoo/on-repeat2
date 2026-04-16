"use client"

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { Navigation } from '@/components/navigation'
import { Footer } from '@/components/footer'
import { supabase } from '@/lib/supabase'

interface Magazine {
  id: string
  title: string
  slug: string
  cover_image: string
}

function MagazineCard({ mag, index }: { mag: Magazine; index: number }) {
  const [hovered, setHovered] = useState(false)

  return (
    <motion.div
      key={mag.id}
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.08, duration: 0.6 }}
      className="relative break-inside-avoid mb-4 overflow-hidden rounded-lg cursor-pointer"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <Link href={`/magazine/${mag.slug}`}>
        <img
          src={mag.cover_image}
          alt={mag.title}
          className="w-full object-cover transition-transform duration-500"
          style={{ transform: hovered ? 'scale(1.04)' : 'scale(1)' }}
        />

        {/* Overlay */}
        <div
          className="absolute inset-0 transition-opacity duration-300"
          style={{
            background:
              'linear-gradient(to top, rgba(0,0,0,0.85), transparent)',
            opacity: hovered ? 1 : 0,
          }}
        />

        {/* Texto */}
        <div
          className="absolute bottom-0 left-0 right-0 px-4 py-5 transition-all duration-300"
          style={{
            transform: hovered ? 'translateY(0)' : 'translateY(16px)',
            opacity: hovered ? 1 : 0,
          }}
        >
          <p className="font-bebas text-xl tracking-widest text-white">
            {mag.title}
          </p>
        </div>
      </Link>
    </motion.div>
  )
}

export default function MagazinePage() {
  const [magazines, setMagazines] = useState<Magazine[]>([])

  useEffect(() => {
    const fetchMagazines = async () => {
      const { data } = await supabase
        .from('magazines')
        .select('*')
        .order('created_at', { ascending: false })

      if (data) setMagazines(data)
    }

    fetchMagazines()
  }, [])

  return (
    <div className="min-h-screen bg-black">
      <Navigation />

      <div className="mx-auto max-w-7xl px-6 pt-32 pb-20">
        <div className="mb-16 text-center">
          <h1 className="mb-4 font-bebas text-7xl tracking-wider text-white md:text-8xl">
            Magazine
          </h1>
          <p className="font-archivo text-sm uppercase tracking-[0.3em] text-white/60">
            Editorial Content
          </p>
        </div>

        {magazines.length === 0 ? (
          <p className="text-white/60 text-center">
            No hay revistas aún
          </p>
        ) : (
          <div className="columns-1 gap-4 md:columns-2 lg:columns-3 xl:columns-4">
            {magazines.map((mag, index) => (
              <MagazineCard key={mag.id} mag={mag} index={index} />
            ))}
          </div>
        )}
      </div>

      <Footer />
    </div>
  )
}