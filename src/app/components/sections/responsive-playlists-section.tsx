"use client";

import Headline from "@/components/atoms/headline";
import Tagline from "@/components/atoms/tagline";
import Button from "@/components/atoms/button";

for (const child of document.querySelectorAll('.hover-scale')) {
    child.addEventListener('mouseenter', () => {
        (child as HTMLElement).style.transform = 'scale(1.02)';
    });

    child.addEventListener('mouseleave', () => {
        (child as HTMLElement).style.transform = 'scale(1)';
    });
}

export default function ResponsivePlaylistsSection() {
  return (
    <section className="space-y-8lg mb-20 bg-black">
      <div className="max-w-xl lg:w-full mx-auto px-4 mb-10 sm:mb-2 space-y-6">
        <Headline className="text-hero text-center text-primary text-shadow-1">
          La Playlist On Repeat
        </Headline>
        <Tagline className="text-display-item text-center text-secondary text-sm">
          Descubre la mejor seleccioñn de música en tiempo real. Escucha lo que otros están escuchando ahora.
        </Tagline>

        <div className="mt-8 rounded-pill bg-primary w-full text-center max-w-sm mx-auto">
          <Button
            href="https://open.spotify.com/playlist/0NTACLAKc1JkVPfMBEty9L"
            target="_blank"
            rel="noopener noreferrer"
            className="flex justify-center items-center py-2.5 text-base font-medium space-x-2">
            Escuchar ahora
          </Button>
        </div>

        <div className="relative z-20 bg-spotify-gradient rounded-12 overflow-hidden col-span-full">
          <iframe
            data-testid="embed-iframe"
            style={{ borderRadius: '12px', width: '100%', height: '352' }}
            src="https://open.spotify.com/embed/playlist/0NTACLAKc1JkVPfMBEty9L?utm_source=generator&theme=0&si=dedf1a9149454bdb"
            frameBorder="0"
            allowfullscreen
            allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
            loading="lazy"
          />
        </div>
      </div>
    </section>
  );
}