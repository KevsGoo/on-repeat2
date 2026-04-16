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

export default function AdminPage() {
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
          <TabsList className="mb-8 grid w-full grid-cols-7 bg-zinc-950">
            <TabsTrigger value="setup" className="font-archivo uppercase tracking-widest">
              Setup
            </TabsTrigger>
            <TabsTrigger value="menu" className="font-archivo uppercase tracking-widest">
              Menú
            </TabsTrigger>
            <TabsTrigger value="videos" className="font-archivo uppercase tracking-widest">
              Videos
            </TabsTrigger>
            <TabsTrigger value="cover" className="font-archivo uppercase tracking-widest">
              Cover
            </TabsTrigger>
            <TabsTrigger value="social" className="font-archivo uppercase tracking-widest">
              Social
            </TabsTrigger>
            <TabsTrigger value="settings" className="font-archivo uppercase tracking-widest">
              Config
            </TabsTrigger>
            <TabsTrigger value="notifications" className="font-archivo uppercase tracking-widest">
              Notif
            </TabsTrigger>
          </TabsList>

          <TabsContent value="setup">
            <SetupAdmin />
          </TabsContent>

          <TabsContent value="menu">
            <MenuItemsAdmin />
          </TabsContent>

          <TabsContent value="videos">
            <VideosAdmin />
          </TabsContent>

          <TabsContent value="cover">
            <CoverAdmin />
          </TabsContent>

          <TabsContent value="social">
            <SocialLinksAdmin />
          </TabsContent>

          <TabsContent value="settings">
            <SettingsAdmin />
          </TabsContent>

          <TabsContent value="notifications">
            <NotificationsAdmin />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
