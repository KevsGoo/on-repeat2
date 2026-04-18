"use client"

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import { supabase } from '@/lib/supabase'

interface MenuItem {
  id: string
  label: string
  slug: string
  position: number
  is_visible: boolean
}

interface NavigationProps {
  onContactClick?: () => void
}

export function Navigation({ onContactClick }: NavigationProps) {
  const [menuItems, setMenuItems] = useState<MenuItem[]>([])
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const fetchMenuItems = async () => {
      const { data } = await supabase
        .from('menu_items')
        .select('*')
        .eq('is_visible', true)
        .order('position')
      
      if (data) setMenuItems(data)
    }

    fetchMenuItems()

    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [isMobileMenuOpen])

  const handleItemClick = (e: React.MouseEvent, item: MenuItem) => {
    if (item.label.toLowerCase().includes('contact') && onContactClick) {
      e.preventDefault()
      onContactClick()
      setIsMobileMenuOpen(false)
    }
  }

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6 }}
        className={`fixed left-0 right-0 top-0 z-40 transition-all duration-500 ${
          isScrolled ? 'border-b border-white/[0.1]' : 'bg-transparent'
        }`}
        style={isScrolled ? {
          background: "rgba(255,255,255,0.05)",
          backdropFilter: "blur(24px) saturate(180%)",
          WebkitBackdropFilter: "blur(24px) saturate(180%)",
          boxShadow: "0 8px 32px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.08)",
        } : {}}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6">
          <Link href="/" className="flex items-center">
            <img 
              src="https://vpnkulspeflxrjsmicqd.supabase.co/storage/v1/object/sign/logos/70f46c48-ec5a-478c-ba4b-090d0ee99a24-removebg-preview.png?token=eyJraWQiOiJzdG9yYWdlLXVybC1zaWduaW5nLWtleV80YWZhNGZlOS1lNGIzLTQwZDItYTVhNS04Y2VmNTUzNmIzY2QiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJsb2dvcy83MGY0NmM0OC1lYzVhLTQ3OGMtYmE0Yi0wOTBkMGVlOTlhMjQtcmVtb3ZlYmctcHJldmlldy5wbmciLCJpYXQiOjE3NzY1MzEyNTMsImV4cCI6MjA5MTg5MTI1M30.PnROfZT3dOCfwvbdHMlHQDRafSDTA0juX9zfKicn2wo" 
              alt="On Repeat"
              className="h-10 w-auto"
              style={{ mixBlendMode: 'screen' }}
            />
          </Link>

          <div className="hidden md:flex gap-8">
            {menuItems.map((item) => (
              <Link
                key={item.id}
                href={`/${item.slug === 'home' ? '' : item.slug}`}
                onClick={(e) => handleItemClick(e, item)}
                className="font-archivo text-sm uppercase tracking-widest text-white/80 transition-colors hover:text-white"
              >
                {item.label}
              </Link>
            ))}
          </div>

          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden flex flex-col gap-1.5 p-2"
            aria-label="Toggle menu"
          >
            <motion.span
              animate={isMobileMenuOpen ? { rotate: 45, y: 6 } : { rotate: 0, y: 0 }}
              className="block h-0.5 w-6 bg-white"
            />
            <motion.span
              animate={isMobileMenuOpen ? { opacity: 0 } : { opacity: 1 }}
              className="block h-0.5 w-6 bg-white"
            />
            <motion.span
              animate={isMobileMenuOpen ? { rotate: -45, y: -6 } : { rotate: 0, y: 0 }}
              className="block h-0.5 w-6 bg-white"
            />
          </button>
        </div>
      </motion.nav>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-30 bg-black md:hidden"
          >
            <div className="flex flex-col items-center justify-center h-full gap-8 pt-20">
              {menuItems.map((item, index) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 20 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Link
                    href={`/${item.slug === 'home' ? '' : item.slug}`}
                    onClick={(e) => {
                      handleItemClick(e, item)
                      if (!item.label.toLowerCase().includes('contact')) {
                        setIsMobileMenuOpen(false)
                      }
                    }}
                    className="font-bebas text-4xl tracking-wider text-white/80 transition-colors hover:text-white"
                  >
                    {item.label}
                  </Link>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
