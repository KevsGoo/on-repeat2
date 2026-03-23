import React from 'react';

const DoMoreIntro = () => {
  return (
    <section
      className="relative overflow-hidden py-24 md:py-[120px]"
      aria-labelledby="do-more-heading"
    >
      {/* ── Background ─────────────────────────────────────────────────── */}
      <div className="absolute inset-0 z-0">
        {/*
          VIDEO BACKGROUND — cuando tengas el video, ponlo en /public/videos/concert-bogota.mp4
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
          <source src="/videos/concert-bogota.mp4" type="video/mp4" />
        </video>
        */}

        {/* Gradient placeholder (se reemplaza con el video) */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#00080d] via-[#0a0010] to-[#0d0015]" />
        {/* Glow spots */}
        <div className="absolute top-1/2 right-0 w-[500px] h-[500px] bg-[#82b1ff]/8 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/3" />
        <div className="absolute top-1/2 left-0 w-[400px] h-[400px] bg-[#af77f5]/8 rounded-full blur-[100px] -translate-y-1/2 -translate-x-1/3" />
      </div>

      {/* Dark overlay for readability */}
      <div className="absolute inset-0 z-[1] bg-black/50" />

      {/* ── Content ────────────────────────────────────────────────────── */}
      <div className="container max-w-[1440px] px-6 mx-auto relative z-10">
        <div className="mb-0">
          <div className="flex flex-col items-center">
            <div className="w-full md:w-10/12 text-center mb-6 md:mb-8">
              <h2
                id="do-more-heading"
                className="text-white text-[32px] md:text-[64px] font-bold leading-[1.2] tracking-[-0.02em] m-0"
              >
                De los mejores contenidos en Bogotá
              </h2>
            </div>
            <div className="w-full md:w-6/12 text-center">
              <p className="text-white/70 text-base md:text-[18px] leading-[1.6] font-normal m-0">
                Todo lo que hacemos en On Repeat nace del corazón. No hay fórmulas, no hay atajos — hay pasión pura detrás de cada video, cada toma y cada momento que capturamos. Nos exigimos al máximo porque queremos ser referentes del contenido de conciertos y música urbana en Bogotá, y porque cada artista merece que su show sea recordado como se merece. Cuando un artista confía en nosotros, sabe que va a recibir calidad, entrega y amor genuino por lo que hacemos.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DoMoreIntro;
