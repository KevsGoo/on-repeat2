"use client";

import { motion } from "framer-motion";

export default function SpotifyPlaylistSection() {
  return (
    <motion.section
      style={{ background: "linear-gradient(135deg, #0a1a0a 0%, #1a3d1a 40%, #0a1a0a 100%)" }}
      className="py-24 md:py-[120px]"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 1 }}
      className="py-24 md:py-[120px]"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 1 }}
    >
      <div className="container max-w-[1440px] px-6 mx-auto">
        <div className="flex flex-col md:flex-row items-center gap-12 md:gap-16">

          {/* Left: copy */}
          <div className="w-full md:w-5/12 text-center md:text-left">
            <p className="text-white/40 text-sm font-semibold uppercase tracking-[0.2em] mb-4">
              On Repeat · Playlist
            </p>
            <h2 className="text-white text-[32px] md:text-[56px] font-bold leading-[1.15] tracking-[-0.02em] mb-6">
              La música que tenemos On Repeat
            </h2>
            <p className="text-white/60 text-base md:text-[18px] leading-[1.7] mb-8">
              Las canciones que suenan todos nuestros dias, en los conciertos y en el feed. Hecha por el equipo de On Repeat, actualizada cada semana.
            </p>
            <a
              href="https://open.spotify.com/playlist/0NTACLAKc1JkVPfMBEty9L"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-white text-black text-sm font-bold px-6 py-3 rounded-full hover:bg-white/90 transition-colors duration-200"
            >
              <SpotifyIcon />
              Abrir en Spotify
            </a>
          </div>

          {/* Right: embed */}
          <div className="w-full md:w-7/12">
            <div className="relative group">
              <div className="absolute -inset-1 bg-white/5 rounded-[16px] group-hover:bg-white/10 transition-colors duration-300" />
              <iframe
                style={{ borderRadius: "12px" }}
                src="https://open.spotify.com/embed/playlist/0NTACLAKc1JkVPfMBEty9L?utm_source=generator&theme=0&si=dedf1a9149454bdb"
                width="100%"
                height="352"
                frameBorder="0"
                allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                loading="lazy"
                className="relative z-10"
              />
            </div>
          </div>

        </div>
      </div>
    </motion.section>
  );
}

function SpotifyIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
      <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z" />
    </svg>
  );
}