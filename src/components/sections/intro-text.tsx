import React from 'react';

const IntroText: React.FC = () => {
  return (
    <section
      className="relative overflow-hidden py-24 md:py-40"
      aria-labelledby="intro-headline"
    >
      {/* ── Background ─────────────────────────────────────────────────── */}
      <div className="absolute inset-0 z-0">
        {/*
          VIDEO BACKGROUND — cuando tengas el video, ponlo en /public/videos/concert-fans.mp4
          y descomenta el bloque de abajo:
        */}
        {/*
        <video
          className="absolute inset-0 w-full h-full object-cover"
          autoPlay
          muted
          loop
          playsInline
        >
          <source src="/videos/concert-fans.mp4" type="video/mp4" />
        </video>
        */}

        {/* Gradient placeholder (se reemplaza con el video) */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#0d0015] via-[#0a0010] to-[#00050d]" />
        {/* Glow spots de atmósfera de concierto */}
        <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-[#af77f5]/10 rounded-full blur-[120px] -translate-y-1/2" />
        <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-[#82b1ff]/8 rounded-full blur-[100px] translate-y-1/2" />
      </div>

      {/* Dark overlay for readability */}
      <div className="absolute inset-0 z-[1] bg-black/50" />

      {/* ── Content ────────────────────────────────────────────────────── */}
      <div className="container mx-auto px-6 relative z-10">
        {/* Headline Row */}
        <div className="flex justify-center">
          <div className="w-full max-w-4xl text-center">
            <h2
              id="intro-headline"
              className="text-white font-spotify-heavy text-[32px] md:text-[64px] leading-[1.2] tracking-[-0.02em] mb-4 md:mb-6"
            >
              <span>Somos más que fans</span>
            </h2>
          </div>
        </div>

        {/* Paragraph Row */}
        <div className="flex justify-center">
          <div className="w-full max-w-[640px] text-center">
            <p className="text-white/70 text-[16px] md:text-[18px] font-normal leading-[1.6]">
              Sí, somos fans. Fans de verdad, de los que conocen cada canción, cada letra, cada momento que marcó. Pero On Repeat va más allá de eso. Creemos en el arte detrás de cada track, en el proceso creativo de cada artista, en la cultura que construye la música urbana día a día. No solo consumimos contenido — lo vivimos, lo sentimos y lo celebramos. Porque apoyar la música es apoyar a quienes la hacen posible, y eso es algo que llevamos en el ADN.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default IntroText;
