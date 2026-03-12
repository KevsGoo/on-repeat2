"use client"

import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Button } from '@/components/ui/button'

interface LandingVideoProps {
  onContactClick?: () => void
}

export function LandingVideo({ onContactClick }: LandingVideoProps) {
  const [showContent, setShowContent] = useState(false)
  const videoUrl = 'https://assets.mixkit.co/videos/preview/mixkit-set-of-plateaus-seen-from-the-heights-in-a-sunset-26070-large.mp4'

  useEffect(() => {
    setTimeout(() => setShowContent(true), 500)
  }, [])

  return (
    <div className="relative h-screen w-full overflow-hidden bg-black">
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 h-full w-full object-cover opacity-60"
      >
        <source src={videoUrl} type="video/mp4" />
      </video>
      
      <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-black/60" />
      
      <AnimatePresence>
        {showContent && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.2 }}
            className="relative z-10 flex h-full flex-col items-center justify-center px-6"
          >
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 1 }}
              className="mb-8 text-center"
            >
              <img 
                src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/render/image/public/document-uploads/loggg-1765998027821.png?width=8000&height=8000&resize=contain" 
                alt="On Repeat"
                className="h-32 md:h-48 w-auto mb-2 mx-auto"
                style={{ mixBlendMode: 'screen' }}
              />
              <p className="font-archivo text-sm uppercase tracking-[0.3em] text-white/80">
                Musical Content Creator
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.8 }}
              className="flex gap-6"
            >
              <Button
                variant="outline"
                size="lg"
                className="border-white bg-transparent font-archivo text-sm uppercase tracking-widest text-white hover:bg-white hover:text-black transition-all duration-300"
                onClick={() => window.location.href = '/videos'}
              >
                Enter
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="border-white bg-transparent font-archivo text-sm uppercase tracking-widest text-white hover:bg-white hover:text-black transition-all duration-300"
                onClick={() => {
                  if (onContactClick) {
                    onContactClick()
                  } else {
                    const contactSection = document.getElementById('contact')
                    if (contactSection) {
                      contactSection.scrollIntoView({ behavior: 'smooth' })
                    }
                  }
                }}
              >
                Contact
              </Button>
            </motion.div>


          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
