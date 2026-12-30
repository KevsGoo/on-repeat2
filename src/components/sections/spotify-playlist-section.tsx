"use client";

import { RainbowTile } from "@/components/brand/RainbowMark";

const PLAYLIST_URL = "https://open.spotify.com/playlist/0NTACLAKc1JkVPfMBEty9L";

export default function SpotifyPlaylistSection() {
  return (
    <section id="playlist" className="rb-sans bg-white py-20 text-[var(--rb-ink)] md:py-24">
      <div className="mx-auto max-w-[1200px] px-5">
        <div>
          <h2 className="text-balance text-[42px] font-black leading-[1.1] tracking-[-0.028em] md:text-[56px]">
            La banda sonora
          </h2>
          <p className="mt-4 max-w-[560px] text-[20px] font-medium leading-[1.25] text-[#454754]">
            Las canciones que suenan en los conciertos y en el feed, elegidas por el equipo y
            actualizadas cada semana.
          </p>
        </div>

        <div className="mt-12 grid items-start gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="text-[24px] font-extrabold leading-[1.2] tracking-[-0.031px] text-[var(--rb-ink)]">
              “La música que tenemos On Repeat.”
            </p>
            <p className="mt-4 max-w-md text-[16px] font-medium leading-[1.4] text-[var(--rb-stone)]">
              Una selección viva de lo que está sonando en la escena: lanzamientos, clásicos
              recientes y canciones que se quedan. Curada por On Repeat, no por un algoritmo.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href={PLAYLIST_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="rb-btn rb-btn-tangerine"
              >
                <SpotifyIcon />
                Abrir en Spotify
                <RainbowTile />
              </a>
            </div>
          </div>

          <div className="md:col-span-7">
            <div className="rb-frame overflow-hidden rounded-[32px] bg-[var(--rb-cloud)] p-[10px]">
              <iframe
                title="Playlist de On Repeat en Spotify"
                src="https://open.spotify.com/embed/playlist/0NTACLAKc1JkVPfMBEty9L?utm_source=generator&theme=0&si=dedf1a9149454bdb"
                width="100%"
                height="352"
                frameBorder="0"
                allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                loading="lazy"
                className="block w-full rounded-[24px]"
              />
            </div>
            <div className="mt-4 flex items-center justify-between text-[16px] font-medium leading-[1.2] text-[var(--rb-stone)]">
              <span>Playlist semanal</span>
              <span>Spotify · On Repeat</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function SpotifyIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64-1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z" />
    </svg>
  );
}
