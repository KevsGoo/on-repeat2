"use client"

import { motion } from 'framer-motion'
import { Music, Instagram, Twitter, ExternalLink } from 'lucide-react'

const getIcon = (platform: string) => {
  const platformLower = platform.toLowerCase()
  if (platformLower.includes('tiktok')) return <Music className="h-12 w-12" />
  if (platformLower.includes('instagram')) return <Instagram className="h-12 w-12" />
  if (platformLower.includes('twitter') || platformLower.includes('x')) return <Twitter className="h-12 w-12" />
  if (platformLower.includes('spotify')) return <ExternalLink className="h-12 w-12" />
  return <div className="text-4xl">🔗</div>
}

const socialLinks = [
  {
    id: 'kevsgoo',
    platform: 'Instagram - kevsgoo',
    url: 'https://www.instagram.com/kevsgoo/',
  },
  {
    id: 'juliaanasep',
    platform: 'Instagram - juliaanasep',
    url: 'https://www.instagram.com/juliaanasep/',
  }
]

export function SocialMediaSection() {
  return (
    <section id="social-media" className="bg-black py-[120px] md:py-[160px]">
      <div className="container mx-auto px-6 max-w-[1440px]">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="mb-16 text-center"
        >
          <h2 className="mb-4 font-display text-[48px] md:text-[64px] font-black tracking-wider text-white">
            Creado por:
          </h2>
        </motion.div>

        <div className="flex flex-wrap justify-center gap-6">
          {socialLinks.map((link, index) => (
            <motion.a
              key={link.id}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: index * 0.08, duration: 0.6, ease: "easeOut" }}
              className="group relative overflow-hidden rounded-[24px] border border-white/10 bg-[#121212] p-8 transition-colors duration-200 ease-out hover:border-white/25 hover:bg-[#181818]"
            >
              <div className="flex items-center gap-6">
                <div className="text-white/80 transition-colors duration-200 group-hover:text-white">
                  {getIcon(link.platform)}
                </div>
                <div>
                  <h3 className="mb-1 font-display text-2xl font-bold tracking-wider text-white">
                    {link.platform}
                  </h3>
                  <p className="font-body text-sm text-white/60 group-hover:text-white/80 transition-colors duration-200">
                    Visit profile →
                  </p>
                </div>
              </div>

              <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-white/5 opacity-60 transition-opacity duration-200 group-hover:opacity-100" />
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  )
}
