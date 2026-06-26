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


export default function AdminPage() {
  const [auth, setAuth] = useState(false)
  const [pass, setPass] = useState('')
  const [error, setError] = useState('')

      const handleLogin = async () => {
      try {
      const res = await fetch('/api/admin-login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password: pass }),
      })
      if (res.ok) {
        setAuth(true)
        setError('')
      } else {
        setError('❌ Contraseña incorrecta')
      }
    } catch {
      setError('❌ Error de conexión')
    }
  }

  // 🔒 LOGIN
  if (!auth) {
    return (
      <main className="min-h-screen bg-black text-white flex items-center justify-center">
        <div className="w-full max-w-sm space-y-6 p-8 bg-zinc-900 rounded-2xl border border-zinc-700">
          <h1 className="text-2xl font-bold text-center">🔒 Admin</h1>

          <input
            type="password"
            value={pass}
            onChange={(e) => setPass(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleLogin()}
            placeholder="Contraseña"
            className="w-full bg-zinc-800 border border-zinc-600 rounded-xl px-4 py-3 text-white"
          />

          {error && <p className="text-red-400 text-center">{error}</p>}

          <button
            onClick={handleLogin}
            className="w-full bg-white text-black py-3 rounded-xl"
          >
            Entrar
          </button>
        </div>
      </main>
    )
  }

  // 🔓 PANEL ADMIN
  return (
    <div className="min-h-screen bg-black">
      <Navigation />
      
      <div className="mx-auto max-w-7xl px-6 pt-32 pb-20">
        <div className="mb-12 text-center">
          <h1 className="mb-4 font-bebas text-7xl tracking-wider text-white">
            Admin Panel
          </h1>
          <p className="font-archivo text-sm uppercase tracking-[0.3em] text-white/60">
            Gestiona todo el contenido del sitio
          </p>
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
          </TabsList>

          <TabsContent value="setup"><SetupAdmin /></TabsContent>
          <TabsContent value="menu"><MenuItemsAdmin /></TabsContent>
          <TabsContent value="videos"><VideosAdmin /></TabsContent>
          <TabsContent value="cover"><CoverAdmin /></TabsContent>
          <TabsContent value="social"><SocialLinksAdmin /></TabsContent>
          <TabsContent value="settings"><SettingsAdmin /></TabsContent>
          <TabsContent value="notifications"><NotificationsAdmin /></TabsContent>
          <TabsContent value="magazine"><MagazineAdmin /></TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
