"use client"

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { motion } from 'framer-motion'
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

const FALLBACK_MENU_ITEMS: MenuItem[] = [
  { id: 'home', label: 'Home', slug: 'home', position: 0, is_visible: true },
  { id: 'videos', label: 'Videos', slug: 'videos', position: 1, is_visible: true },
  { id: 'cover', label: 'Cover', slug: 'cover', position: 2, is_visible: true },
  { id: 'magazines', label: 'Magazines', slug: 'magazines', position: 3, is_visible: true },
  { id: 'social-media', label: 'Social Media', slug: 'social-media', position: 4, is_visible: true },
]

export function Navigation({ onContactClick }: NavigationProps) {
  const [menuItems, setMenuItems] = useState<MenuItem[]>(FALLBACK_MENU_ITEMS)
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const fetchMenuItems = async () => {
      try {
        const { data, error } = await supabase
          .from('menu_items')
          .select('*')
          .eq('is_visible', true)
          .order('position')

        if (error) {
          console.error('Error fetching menu items, using fallback:', error)
          return
        }

        if (data && data.length > 0) {
          setMenuItems(data)
        }
      } catch (err) {
        console.error('Unexpected error fetching menu items, using fallback:', err)
      }
    }

    fetchMenuItems()

    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = isMobileMenuOpen ? 'hidden' : ''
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

  const activeClass = "px-4 py-2 rounded-full text-sm font-semibold tracking-widest uppercase text-white bg-white/10"
  const inactiveClass = "px-4 py-2 rounded-full text-sm font-semibold tracking-widest uppercase text-white/70 hover:text-white hover:bg-white/5"

  const glassStyle = {
    background: "rgba(255,255,255,0.08)",
    backdropFilter: "blur(24px) saturate(180%)",
    WebkitBackdropFilter: "blur(24px) saturate(180%)",
    boxShadow: "0 8px 32px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.08)",
  }

  const solidMenuOpenStyle = {
    background: "rgba(0,0,0,0.92)",
    backdropFilter: "blur(40px)",
    WebkitBackdropFilter: "blur(40px)",
  }

  return (
    <>
      <motion.nav
        initial={{ y: -16, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className={
          isMobileMenuOpen
            ? "fixed left-0 right-0 top-0 z-[1200] py-3 transition-all duration-500"
            : "fixed left-0 right-0 top-0 z-[1200] border-b border-white/[0.1] py-3 transition-all duration-500"
        }
        style={isMobileMenuOpen ? solidMenuOpenStyle : glassStyle}
      >
        <div className="mx-auto flex max-w-[1440px] items-center justify-between px-6">
          <Link href="/" className="flex items-center relative z-[1001]">
            <img 
              src="https://vpnkulspeflxrjsmicqd.supabase.co/storage/v1/object/public/logos/icon-512%20(2).png" 
              alt="On Repeat"
              className="h-10 w-auto"
              style={{ mixBlendMode: 'screen' }}
            />
          </Link>

          <div className="hidden md:flex items-center space-x-1">
            {menuItems.map((item) => {
              const href = `/${item.slug === 'home' ? '' : item.slug}`
              const isActive = pathname === href
              return (
                <Link
                  key={item.id}
                  href={href}
                  onClick={(e) => handleItemClick(e, item)}
                  className={isActive ? activeClass : inactiveClass}
                >
                  {item.label}
                </Link>
              )
            })}
          </div>

          <button
            onClick={() => setIsMobileMenuOpen((prev) => !prev)}
            className="md:hidden p-2 text-white rounded-full hover:bg-white/10 transition-colors relative z-[1100]"
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? (
              <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="4" y1="12" x2="20" y2="12" />
                <line x1="4" y1="6" x2="20" y2="6" />
                <line x1="4" y1="18" x2="20" y2="18" />
              </svg>
            )}
          </button>
        </div>
      </motion.nav>

      {/* Mobile menu overlay - mismo diseño que Header.tsx (home) */}
      {isMobileMenuOpen && (
        <div
          className="md:hidden fixed top-0 left-0 w-screen h-screen z-[1000]"
          style={{
            background: "rgba(0,0,0,0.92)",
            backdropFilter: "blur(40px)",
            WebkitBackdropFilter: "blur(40px)",
          }}
        >
          <nav className="flex flex-col items-start justify-center h-full w-full px-8 gap-6">
            {menuItems.map((item) => (
              <Link
                key={item.id}
                href={`/${item.slug === 'home' ? '' : item.slug}`}
                onClick={(e) => {
                  handleItemClick(e, item)
                  if (!item.label.toLowerCase().includes('contact')) {
                    setIsMobileMenuOpen(false)
                  }
                }}
                className="block text-4xl font-black text-white/90 hover:text-white transition-colors uppercase tracking-tight"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </>
  )
}