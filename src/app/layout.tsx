import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { VisualEditsMessenger } from "orchids-visual-edits";
import ErrorReporter from "@/components/ErrorReporter";
import Script from "next/script";
import { Toaster } from "@/components/ui/sonner";
import NotificationPrompt from "@/components/notificationPrompt";
import SplashScreenWrapper from "@/components/SplashScreenWrapper";
import ScrollProgress from "@/components/ScrollProgress";
import PageTransition from "@/components/PageTransition";
import PWAUpdater from "@/components/PWAUpdater";
import NewsletterPopup from "@/components/NewsletterPopup";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "On Repeat | Hecho en Colombia",
  description: "La referencia musical de Colombia. Conciertos en vivo, reviews y tendencias urbanas desde Bogotá. +1.4M de views en TikTok.",
  manifest: '/manifest.json',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'black',
    title: 'On Repeat',
  },
  icons: {
    apple: [
      { url: '/icon-192.png', sizes: '192x192', type: 'image/png' },
      { url: '/icon-512.png', sizes: '512x512', type: 'image/png' },
    ],
  },
  verification: {
    google: 'icTYrF-G8STpgAyDEpZxvkXHSMqqM9NG66-M51Orqk4',
  },
  alternates: {
    canonical: 'https://www.onrepeat.com.co',
  },
    openGraph: {  
    siteName: 'On Repeat',  
    title: 'On Repeat | Hecho en Colombia',  
    description: 'La referencia musical de Colombia. Conciertos en vivo, reviews y tendencias urbanas desde Bogotá. +1.4M de views en TikTok.',  
    url: 'https://www.onrepeat.com.co',  
    type: 'website',  
  },  
};

export const viewport = {
  themeColor: '#000000',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              "name": "On Repeat",
              "url": "https://www.onrepeat.com.co"
            })
          }}
        />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <ScrollProgress />
        {/* <SplashScreenWrapper /> */}
        <Toaster />
        {/* Google Analytics */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-DKSG2WSB9C"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-DKSG2WSB9C');
          `}
        </Script>
        <Script
          id="orchids-browser-logs"
          src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/scripts/orchids-browser-logs.js"
          strategy="afterInteractive"
        />
        <ErrorReporter />
        <Script
          src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/scripts//route-messenger.js"
          strategy="afterInteractive"
          data-target-origin="*"
          data-message-type="ROUTE_CHANGE"
          data-include-search-params="true"
          data-only-in-iframe="true"
          data-debug="true"
          data-custom-data='{"appName": "YourApp", "version": "1.0.0", "greeting": "hi"}'
        />
        <PageTransition>
          {children}
        </PageTransition>
        <PWAUpdater />
        <NotificationPrompt />
        <NewsletterPopup />
        <VisualEditsMessenger />
        <Script
          src="https://www.tiktok.com/embed.js"
          strategy="lazyOnload"
        />
      </body>
    </html>
  );
}
