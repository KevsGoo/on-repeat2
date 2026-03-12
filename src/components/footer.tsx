"use client"

import { Instagram } from 'lucide-react'
import { motion } from 'framer-motion'

interface FooterProps {
  onContactClick: () => void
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

export function Footer({ onContactClick }: FooterProps) {
  const handleContactClick = () => {
    window.location.href = 'mailto:onrepeattco@gmail.com'
    onContactClick()
  }

  return (
    <footer className="w-full bg-black py-20 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-12">
          <div className="flex flex-col items-center md:items-start">
            <img 
              src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/render/image/public/document-uploads/loggg-1765998027821.png?width=8000&height=8000&resize=contain" 
              alt="On Repeat"
              className="h-12 w-auto mb-6"
              style={{ mixBlendMode: 'screen' }}
            />
            <p className="font-archivo text-xs uppercase tracking-[0.3em] text-white/40">
              © {new Date().getFullYear()} ON REPEAT. ALL RIGHTS RESERVED.
            </p>
          </div>

          <div className="flex gap-12 sm:gap-16">
            <div className="flex flex-col items-center gap-4">
              <p className="font-archivo text-[10px] uppercase tracking-[0.4em] text-white/30">Follow</p>
              <div className="flex gap-8 items-center">
                <a 
                  href="https://www.instagram.com/onrepeat.col/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-white/60 hover:text-white transition-colors"
                >
                  <Instagram className="h-6 w-6" />
                </a>
                <a 
                  href="https://www.tiktok.com/@onrepeat.col" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-white/60 hover:text-white transition-colors"
                >
                  <TikTokIcon className="h-6 w-6" />
                </a>
                <a 
                  href="https://open.spotify.com/user/31h3wf3qxpang7mencnlcpr7j6jy?si=e641fb32f6be461d" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-white/60 hover:text-white transition-colors"
                >
                  <SpotifyIcon className="h-6 w-6" />
                </a>
              </div>
            </div>

            <div className="flex flex-col items-center gap-4">
              <p className="font-archivo text-[10px] uppercase tracking-[0.4em] text-white/30">Contact</p>
              <button 
                onClick={handleContactClick}
                className="font-archivo text-xs uppercase tracking-widest text-white/60 hover:text-white transition-colors underline underline-offset-8 decoration-white/20 hover:decoration-white"
              >
                Contact Us
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
