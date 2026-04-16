"use client"

import { useEffect, useState } from 'react'
import { useParams } from 'next/navigation'
import { supabase } from '@/lib/supabase'
import { Navigation } from '@/components/navigation'
import { Footer } from '@/components/footer'

export default function MagazineDetail() {
  const { slug } = useParams()
  const [pages, setPages] = useState<any[]>([])
  const [title, setTitle] = useState('')

  useEffect(() => {
    const fetchData = async () => {
      const { data: magazine } = await supabase
        .from('magazines')
        .select('*')
        .eq('slug', slug)
        .single()

      if (!magazine) return

      setTitle(magazine.title)

      const { data: pagesData } = await supabase
        .from('magazine_pages')
        .select('*')
        .eq('magazine_id', magazine.id)
        .order('position')

      if (pagesData) setPages(pagesData)
    }

    fetchData()
  }, [slug])

  return (
    <div className="min-h-screen bg-black">
      <Navigation />

      <div className="max-w-4xl mx-auto px-6 pt-32 pb-20 text-white">
        <h1 className="text-4xl font-bold mb-12">{title}</h1>

        <div className="space-y-10">
          {pages.map((page) => (
            <img
              key={page.id}
              src={page.image_url}
              className="w-full rounded-xl"
            />
          ))}
        </div>
      </div>

      <Footer />
    </div>
  )
}