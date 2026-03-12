"use client"

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Navigation } from '@/components/navigation'
import { Footer } from '@/components/footer'
import { ContactForm } from '@/components/contact-form'

const TIKTOK_VIDEOS = [
  "7586421545917041938",
  "7599722224655912199",
  "7599768470141685010",
  "7613189102548094226",
  "7570137429621869842",
  "7567056838924061970",
  "7560088058868043020",
  "7556054951345114380",
  "7561971794312301832",
  "7555731572029230392",
  "7554968744209026315",
  "7553077989550869771",
  "7560538739651464460",
  "7562373741242551560",
  "7547877587419254021",
  "7553819767107226891",
  "7553438731110337803",
  "7556772604820983096",
  "7560930297320131851"
]

function VideoCard({ videoId, index }: { videoId: string; index: number }) {
  const [thumbnail, setThumbnail] = useState<string>('')
  const videoUrl = `https://www.tiktok.com/@onrepeat.co/video/${videoId}`

  useEffect(() => {
    fetch(`https://www.tiktok.com/oembed?url=${videoUrl}`)
      .then(res => res.json())
      .then(data => {
        if (data.thumbnail_url) {
          setThumbnail(data.thumbnail_url)
        }
      })
      .catch(err => console.error('Error fetching TikTok thumbnail:', err))
  }, [videoId, videoUrl])

  const handleClick = () => {
    window.open(videoUrl, '_blank')
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05, duration: 0.8, ease: [0.21, 0.47, 0.32, 0.98] }}
      className="group relative aspect-[9/16] w-full overflow-hidden rounded-xl bg-white/5 ring-1 ring-white/10 transition-all duration-500 hover:ring-white/30 cursor-pointer"
      onClick={handleClick}
    >
      {thumbnail && (
          <img 
            src={thumbnail} 
            alt="TikTok Video" 
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
        )}
        {!thumbnail && (
          <div className="h-full w-full animate-pulse bg-white/5" />
        )}
      
      <div className="absolute inset-0 bg-black/40 transition-opacity duration-300 group-hover:bg-black/20" />
      
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="rounded-full bg-white/10 p-4 backdrop-blur-md transition-all duration-300 group-hover:scale-110 group-hover:bg-white group-hover:text-black">
          <svg 
            xmlns="http://www.w3.org/2000/svg" 
            viewBox="0 0 24 24" 
            fill="currentColor" 
            className="h-8 w-8"
          >
            <path fillRule="evenodd" d="M4.5 5.653c0-1.426 1.529-2.33 2.779-1.643l11.54 6.348c1.295.712 1.295 2.573 0 3.285L7.28 19.991c-1.25.687-2.779-.217-2.779-1.643V5.653z" clipRule="evenodd" />
          </svg>
        </div>
      </div>
    </motion.div>
  )
}

export default function VideosPage() {
  const [mounted, setMounted] = useState(false)
  const [isContactOpen, setIsContactOpen] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return (
      <div className="min-h-screen bg-black">
        <Navigation />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-black text-white">
      <Navigation onContactClick={() => setIsContactOpen(true)} />
      
      <div className="mx-auto max-w-[1400px] px-6 pt-32 pb-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-24 text-center"
        >
          <h1 className="mb-6 font-bebas text-8xl tracking-tighter md:text-9xl">
            VIDEOS
          </h1>
          <div className="flex items-center justify-center gap-4">
            <span className="h-px w-12 bg-white/20"></span>
            <p className="font-archivo text-xs uppercase tracking-[0.5em] text-white/40">
              FEED
            </p>
            <span className="h-px w-12 bg-white/20"></span>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 gap-x-8 gap-y-16 sm:grid-cols-2 lg:grid-cols-3">
          {TIKTOK_VIDEOS.map((videoId, index) => (
            <VideoCard key={videoId} videoId={videoId} index={index} />
          ))}
        </div>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="mt-24 text-center"
        >
          <button className="group relative overflow-hidden rounded-full border border-white/20 px-12 py-4 font-archivo text-xs uppercase tracking-widest transition-all hover:border-white/40">
            <span className="relative z-10">LOAD MORE</span>
            <div className="absolute inset-0 -translate-x-full bg-white transition-transform duration-300 group-hover:translate-x-0" />
            <span className="absolute inset-0 z-20 flex items-center justify-center opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-hover:text-black">
              LOAD MORE
            </span>
          </button>
        </motion.div>
      </div>
      
      <Footer onContactClick={() => setIsContactOpen(true)} />
      <ContactForm isOpen={isContactOpen} onClose={() => setIsContactOpen(false)} />
    </div>
  )
}
