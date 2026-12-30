import type { Metadata } from "next";
import { Geist, Geist_Mono, Anton, Bodoni_Moda, Archivo, Cormorant_Garamond, IBM_Plex_Mono, Nunito } from "next/font/google";
import "glisse/styles.css";
import "./globals.css";
import "./passport.css";
import { VisualEditsMessenger } from "orchids-visual-edits";
import ErrorReporter from "@/components/ErrorReporter";
import Script from "next/script";
import { Toaster } from "@/components/ui/sonner";
import NotificationPrompt from "@/components/notificationPrompt";
import SplashScreenWrapper from "@/components/SplashScreenWrapper";
import ScrollProgress from "@/components/ScrollProgress";
import PageTransition from "@/components/PageTransition";
import PWAUpdater from "@/components/PWAUpdater";
/*import NewsletterPopup from "@/components/NewsletterPopup";*/

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// On Repeat brand faces — self-hosted by next/font, so production never
// depends on a class name without a real file behind it.
const anton = Anton({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-anton",
  display: "swap",
});

const bodoni = Bodoni_Moda({
  subsets: ["latin"],
  variable: "--font-bodoni",
  display: "swap",
  style: ["normal", "italic"],
});

const archivo = Archivo({
  subsets: ["latin"],
  variable: "--font-archivo",
  display: "swap",
});

// Azione redesign faces. The reference uses three commercial fonts;
// next/font loads the documented substitutes under the same variable
// names, so swapping them later is a one-line change in this file.
const ppEditorialOld = Cormorant_Garamond({
  weight: ["400"],
  subsets: ["latin"],
  variable: "--font-pp-editorial-old",
  display: "swap",
  style: ["normal", "italic"],
});

const saansTrial = Archivo({
  subsets: ["latin"],
  variable: "--font-saans-trial",
  display: "swap",
});

// Rainbow middle-of-home system: SF Pro Rounded substitute (Nunito).
const nunitoRB = Nunito({
  weight: ["500", "600", "700", "800", "900"],
  subsets: ["latin"],
  variable: "--font-nunito-rb",
  display: "swap",
});

const favoritMono = IBM_Plex_Mono({
  weight: ["400"],
  subsets: ["latin"],
  variable: "--font-favorit-mono",
  display: "swap",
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
  themeColor: '#ad505b',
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
        className={`${geistSans.variable} ${geistMono.variable} ${anton.variable} ${bodoni.variable} ${archivo.variable} ${ppEditorialOld.variable} ${saansTrial.variable} ${favoritMono.variable} ${nunitoRB.variable} antialiased`}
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
        {/*<NewsletterPopup />*/}
        <VisualEditsMessenger />
      {/* impeccable-live-start */}
<script src="http://localhost:8400/live.js?token=db06217f-876b-4210-b1a6-f028a786ab9d"></script>
{/* impeccable-live-end */}
</body>
    </html>
  );
}
