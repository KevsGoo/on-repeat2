import { createClient } from '@supabase/supabase-js'
import MagazineDetailClient from './client'

const supabaseServer = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
)

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const { data: magazine } = await supabaseServer
    .from('magazines')
    .select('*')
    .eq('slug', slug)
    .single()

  if (!magazine) return { title: 'On Repeat | Hecho en Colombia' }

  const title = `${magazine.artista} — ${magazine.title} | On Repeat`
  const description = magazine.descripcion || `Cobertura exclusiva de ${magazine.artista} por On Repeat Colombia. Conciertos, reviews y tendencias de música urbana desde Bogotá.`

  return {
    title,
    description,
    alternates: {
      canonical: `https://www.onrepeat.com.co/magazines/${magazine.slug}`,
    },
    openGraph: {
      title,
      description,
      images: [{ url: magazine.portada_url }],
      url: `https://www.onrepeat.com.co/magazines/${magazine.slug}`,
      type: 'article',
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [magazine.portada_url],
    },
  }
}

export default async function MagazineDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    "author": { "@type": "Organization", "name": "On Repeat", "url": "https://www.onrepeat.com.co" },
    "publisher": { "@type": "Organization", "name": "On Repeat", "url": "https://www.onrepeat.com.co" },
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <MagazineDetailClient slug={slug} />
    </>
  )
}