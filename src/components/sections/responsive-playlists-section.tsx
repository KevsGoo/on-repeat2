"use client";

import Headline from "@/components/atoms/headline";
import Tagline from "@/components/atoms/tagline";
import Button from "@/components/atoms/button";

export default function ResponsivePlaylistsSection() {
  return (
    <section className="space-y-8 mb-20 bg-black py-12">
      <div className="max-w-3xl mx-auto px-4 space-y-6 text-center">
        <Headline className="text-hero text-primary">
          La Playlist On Repeat
        </Headline>
        <Tagline className="text-display-item text-secondary">
          Descubre la mejor selección de música en tiempo real. Escucha lo que otros están escuchando ahora.
        </Tagline>
        <Button
          href="https://open.spotify.com/playlist/0NTACLAKc1JkVPfMBEty9L"
          target="_blank"
          rel="noopener noreferrer"
          className="mx-auto rounded-pill bg-primary text-white hover:bg-primary/90 py-2.5 px-6"
        >
          Escuchar ahora
        </Button>
        <div className="relative z-20 bg-spotify-gradient rounded-12 overflow-hidden mt-4">
          <iframe
            data-testid="embed-iframe"
            style={{ borderRadius: '12px', width: '100%', height: '352px' }}
            src="https://open.spotify.com/embed/playlist/0NTACLAKc1JkVPfMBEty9L?utm_source=generator&theme=0&si=dedf1a9149454bdb"
            frameBorder="0"
            allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
            loading="lazy"
          />
        </div>
      </div>
    </section>
  );
}
