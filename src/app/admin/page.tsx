"use client"

import { useState } from 'react'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Navigation } from '@/components/navigation'
import { MenuItemsAdmin } from '@/components/admin/menu-items-admin'
import { VideosAdmin } from '@/components/admin/videos-admin'
import { CoverAdmin } from '@/components/admin/cover-admin'
import { SocialLinksAdmin } from '@/components/admin/social-links-admin'
import { SettingsAdmin } from '@/components/admin/settings-admin'
import { SetupAdmin } from '@/components/admin/setup-admin'
import { NotificationsAdmin } from '@/components/admin/notifications-admin'
import { MagazineAdmin } from '@/components/admin/magazines-admin'
import { supabase } from '@/lib/supabase'
import { NewsletterAdmin } from '@/components/admin/newsletter-admin'

export default function AdminPage() {
  const [auth, setAuth] = useState(false)
  const [email, setEmail] = useState('')
  const [pass, setPass] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleLogin = async () => {
    setLoading(true)
    setError('')
    const { error } = await supabase.auth.signInWithPassword({ email, password: pass })
    if (error) {
      setError('Email o contraseña incorrectos')
    } else {
      setAuth(true)
    }
    setLoading(false)
  }

  const handleLogout = async () => {
    await supabase.auth.signOut()
    setAuth(false)
    setEmail('')
    setPass('')
  }

  if (!auth) {
    return (
      <main className="min-h-screen bg-black text-white flex items-center justify-center">
        <div className="w-full max-w-sm space-y-4 p-8 bg-zinc-900 rounded-2xl border border-zinc-700">
          <h1 className="text-2xl font-bold text-center">Admin</h1>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email"
            className="w-full bg-zinc-800 border border-zinc-600 rounded-xl px-4 py-3 text-white"
          />
          <input
            type="password"
            value={pass}
            onChange={(e) => setPass(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleLogin()}
            placeholder="Contraseña"
            className="w-full bg-zinc-800 border border-zinc-600 rounded-xl px-4 py-3 text-white"
          />
          {error && <p className="text-red-400 text-center text-sm">{error}</p>}
          <button
            onClick={handleLogin}
            disabled={loading}
            className="w-full bg-white text-black py-3 rounded-xl font-semibold disabled:opacity-50"
          >
            {loading ? 'Entrando...' : 'Entrar'}
          </button>
        </div>
      </main>
    )
  }

  return (
    <div className="min-h-screen bg-black">
      <Navigation />
      <div className="mx-auto max-w-7xl px-6 pt-32 pb-20">
        <div className="mb-12 text-center">
          <h1 className="mb-4 font-bebas text-7xl tracking-wider text-white">Admin Panel</h1>
          <p className="font-archivo text-sm uppercase tracking-[0.3em] text-white/60">
            Gestiona todo el contenido del sitio
          </p>
          <button
            onClick={handleLogout}
            className="mt-4 text-xs text-white/40 hover:text-white/70 transition-colors"
          >
            Cerrar sesión
          </button>
        </div>
        <Tabs defaultValue="setup" className="w-full">
          <TabsList className="mb-8 grid w-full grid-cols-8 bg-zinc-950">
            <TabsTrigger value="setup">Setup</TabsTrigger>
            <TabsTrigger value="menu">Menú</TabsTrigger>
            <TabsTrigger value="videos">Videos</TabsTrigger>
            <TabsTrigger value="cover">Cover</TabsTrigger>
            <TabsTrigger value="social">Social</TabsTrigger>
            <TabsTrigger value="settings">Config</TabsTrigger>
            <TabsTrigger value="notifications">Notif</TabsTrigger>
            <TabsTrigger value="magazine">Magazine</TabsTrigger>
            <TabsTrigger value="newsletter">Newsletter</TabsTrigger>
          </TabsList>
          <TabsContent value="setup"><SetupAdmin /></TabsContent>
          <TabsContent value="menu"><MenuItemsAdmin /></TabsContent>
          <TabsContent value="videos"><VideosAdmin /></TabsContent>
          <TabsContent value="cover"><CoverAdmin /></TabsContent>
          <TabsContent value="social"><SocialLinksAdmin /></TabsContent>
          <TabsContent value="settings"><SettingsAdmin /></TabsContent>
          <TabsContent value="notifications"><NotificationsAdmin /></TabsContent>
          <TabsContent value="magazine"><MagazineAdmin /></TabsContent>
          <TabsContent value="newsletter"><NewsletterAdmin /></TabsContent>
        </Tabs>
      </div>
    </div>
  )
}