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
  },
  {
    id: 'onrepeat-ig',
    platform: 'Instagram - onrepeat.col',
    url: 'https://www.instagram.com/onrepeat.col/',
  },
  {
    id: 'onrepeat-tt',
    platform: 'TikTok - onrepeat.col',
    url: 'https://www.tiktok.com/@onrepeat.col',
  },
  {
    id: 'onrepeat-tw',
    platform: 'Twitter - onrepeat.col',
    url: 'https://twitter.com/onrepeatcol',
  },
  {
    id: 'onrepeat-sp',
    platform: 'Spotify - On Repeat',
    url: 'https://open.spotify.com/user/31h3wf3qxpang7mencnlcpr7j6jy?si=e641fb32f6be461d',
  }
]

export function SocialMediaSection() {
  return (
    <section id="social-media" className="bg-black py-[120px] md:py-[160px]">
      <div className="container mx-auto px-6 max-w-[1440px]">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-16 text-center"
        >
          <h2 className="mb-4 font-display text-[48px] md:text-[64px] font-black tracking-wider text-white">
            Síguenos en Nuestras Redes Sociales
          </h2>
          <p className="font-body text-base md:text-lg uppercase tracking-[0.3em] text-white/60">
            On Repeat Social Media
          </p>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {socialLinks.map((link, index) => (
            <motion.a
              key={link.id}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              className="group relative overflow-hidden rounded-[24px] border border-white/10 bg-[#121212] p-8 transition-all duration-300 hover:border-white/30 hover:bg-[#181818]"
            >
              <div className="flex items-center gap-6">
                <div className="text-white/80 transition-colors duration-300 group-hover:text-white">
                  {getIcon(link.platform)}
                </div>
                <div>
                  <h3 className="mb-1 font-display text-2xl font-bold tracking-wider text-white">
                    {link.platform}
                  </h3>
                  <p className="font-body text-sm text-white/60 group-hover:text-white/80 transition-colors">
                    Visit profile →
                  </p>
                </div>
              </div>

              <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-white/5 transition-transform duration-500 group-hover:scale-150" />
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  )
}
