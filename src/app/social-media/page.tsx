"use client"

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Navigation } from '@/components/navigation'
import { Footer } from '@/components/footer'
import { ContactForm } from '@/components/contact-form'
import { supabase } from '@/lib/supabase'
import { Instagram, Youtube, Twitter, Facebook } from 'lucide-react'

interface SocialLink {
  id: string
  platform: string
  url: string
  icon: string | null
  position: number
}

const TikTokIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.34 6.34 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.69a8.18 8.18 0 0 0 4.78 1.52V6.75a4.85 4.85 0 0 1-1.01-.06z"/>
  </svg>
)

const SpotifyIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z"/>
  </svg>
)

const getIcon = (platform: string) => {
  const platformLower = platform.toLowerCase()
  if (platformLower.includes('tiktok')) return <TikTokIcon className="h-12 w-12" />
  if (platformLower.includes('instagram')) return <Instagram className="h-12 w-12" />
  if (platformLower.includes('youtube')) return <Youtube className="h-12 w-12" />
  if (platformLower.includes('twitter') || platformLower.includes('x')) return <Twitter className="h-12 w-12" />
  if (platformLower.includes('facebook')) return <Facebook className="h-12 w-12" />
  if (platformLower.includes('spotify')) return <SpotifyIcon className="h-12 w-12" />
  return <div className="text-4xl">🔗</div>
}

const ON_REPEAT_SOCIALS = [
  {
    label: 'ON REPEAT',
    handle: '@onrepeat.col',
    platform: 'TikTok',
    href: 'https://www.tiktok.com/@onrepeat.col',
    icon: <TikTokIcon className="h-12 w-12" />,
  },
  {
    label: 'ON REPEAT',
    handle: '@onrepeat.col',
    platform: 'Instagram',
    href: 'https://www.instagram.com/onrepeat.col/',
    icon: <Instagram className="h-12 w-12" />,
  },
  {
    label: 'ON REPEAT',
    handle: 'Playlist oficial',
    platform: 'Spotify',
    href: 'https://open.spotify.com/user/31h3wf3qxpang7mencnlcpr7j6jy?si=e641fb32f6be461d',
    icon: <SpotifyIcon className="h-12 w-12" />,
  },
]

export default function SocialMediaPage() {
  const [socialLinks, setSocialLinks] = useState<SocialLink[]>([])
  const [isContactOpen, setIsContactOpen] = useState(false)

  useEffect(() => {
    const fetchSocialLinks = async () => {
      const { data } = await supabase
        .from('social_links')
        .select('*')
        .eq('is_visible', true)
        .order('position')
      
      if (data) setSocialLinks(data)
    }

    fetchSocialLinks()
  }, [])

  return (
    <div className="min-h-screen bg-black">
      <Navigation onContactClick={() => setIsContactOpen(true)} />
      
      <div className="mx-auto max-w-4xl px-6 pt-32 pb-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="mb-16 text-center"
        >
          <h1 className="mb-4 font-bebas text-7xl tracking-wider text-white md:text-8xl">
            Social Media
          </h1>
          <p className="font-archivo text-sm uppercase tracking-[0.3em] text-white/60">
            Connect With Us
          </p>
        </motion.div>

        {/* On Repeat official socials */}
        <p className="font-archivo text-[10px] uppercase tracking-[0.5em] text-white/40 mb-6">On Repeat</p>
        <div className="mb-10 grid gap-6 md:grid-cols-3">
          {ON_REPEAT_SOCIALS.map((social, index) => (
            <motion.a
              key={social.platform}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.08, duration: 0.6, ease: "easeOut" }}
              className="group relative overflow-hidden rounded-lg border border-white/10 bg-zinc-950 p-8 transition-colors duration-200 ease-out hover:border-white/25 hover:bg-zinc-900"
            >
              <div className="flex items-center gap-6">
                <div className="text-white/80 transition-colors duration-200 group-hover:text-white">
                  {social.icon}
                </div>
                <div>
                  <h3 className="mb-1 font-bebas text-3xl tracking-wider text-white">
                    {social.platform}
                  </h3>
                  <p className="font-archivo text-sm text-white/60 group-hover:text-white/80 transition-colors">
                    {social.handle} →
                  </p>
                </div>
              </div>
              <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-white/5 opacity-60 transition-opacity duration-200 group-hover:opacity-100" />
            </motion.a>
          ))}
        </div>

        <div className="h-px w-full bg-white/10 mb-10" />

        {/* Team personal Instagrams */}
        <p className="font-archivo text-[10px] uppercase tracking-[0.5em] text-white/40 mb-6">Team</p>
        <div className="mb-16 grid gap-6 md:grid-cols-2">
          <motion.a
            href="https://www.instagram.com/kevsgoo"
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.6, ease: "easeOut" }}
            className="group relative overflow-hidden rounded-lg border border-white/10 bg-zinc-950 p-8 transition-colors duration-200 ease-out hover:border-white/25 hover:bg-zinc-900"
          >
            <div className="flex items-center gap-6">
              <div className="text-white/80 transition-colors duration-200 group-hover:text-white">
                <Instagram className="h-12 w-12" />
              </div>
              <div>
                <h3 className="mb-1 font-bebas text-3xl tracking-wider text-white">
                  KEVSGOO
                </h3>
                <p className="font-archivo text-sm text-white/60 group-hover:text-white/80 transition-colors">
                  Instagram →
                </p>
              </div>
            </div>
          </motion.a>

          <motion.a
            href="https://www.instagram.com/juliaanasep"
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6, ease: "easeOut" }}
            className="group relative overflow-hidden rounded-lg border border-white/10 bg-zinc-950 p-8 transition-colors duration-200 ease-out hover:border-white/25 hover:bg-zinc-900"
          >
            <div className="flex items-center gap-6">
              <div className="text-white/80 transition-colors duration-200 group-hover:text-white">
                <Instagram className="h-12 w-12" />
              </div>
              <div>
                <h3 className="mb-1 font-bebas text-3xl tracking-wider text-white">
                  JULIAANASEP
                </h3>
                <p className="font-archivo text-sm text-white/60 group-hover:text-white/80 transition-colors">
                  Instagram →
                </p>
              </div>
            </div>
          </motion.a>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mb-16 text-center"
        >
          <p className="font-archivo text-xs uppercase tracking-[0.5em] text-white/40 mb-4">
            Official Email
          </p>
          <a 
            href="mailto:onrepeattco@gmail.com" 
            className="font-bebas text-4xl tracking-widest text-white hover:text-white/80 transition-colors"
          >
            onrepeattco@gmail.com
          </a>
        </motion.div>

        {socialLinks.length > 0 && (
          <>
            <div className="h-px w-full bg-white/10 mb-16" />
            <div className="grid gap-6 md:grid-cols-2">
              {socialLinks.map((link, index) => (
                <motion.a
                  key={link.id}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.08, duration: 0.6, ease: "easeOut" }}
                  className="group relative overflow-hidden rounded-lg border border-white/10 bg-zinc-950 p-8 transition-colors duration-200 ease-out hover:border-white/25 hover:bg-zinc-900"
                >
                  <div className="flex items-center gap-6">
                    <div className="text-white/80 transition-colors duration-200 group-hover:text-white">
                      {getIcon(link.platform)}
                    </div>
                    <div>
                      <h3 className="mb-1 font-bebas text-3xl tracking-wider text-white">
                        {link.platform}
                      </h3>
                      <p className="font-archivo text-sm text-white/60 group-hover:text-white/80 transition-colors">
                        Visitar perfil →
                      </p>
                    </div>
                  </div>
                  <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-white/5 opacity-60 transition-opacity duration-200 group-hover:opacity-100" />
                </motion.a>
              ))}
            </div>
          </>
        )}
      </div>

      <Footer onContactClick={() => setIsContactOpen(true)} />
      <ContactForm isOpen={isContactOpen} onClose={() => setIsContactOpen(false)} />
    </div>
  )
}
