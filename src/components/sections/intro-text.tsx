'use client';
import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

const IntroText: React.FC = () => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current || !videoRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      const scrollProgress = -rect.top / (rect.height - window.innerHeight);
      const translateY = scrollProgress * 80;
      videoRef.current.style.transform = `translateY(${translateY}px)`;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden py-24 md:py-40"
      aria-labelledby="intro-headline"
    >
      {/* Video parallax background */}
      <div className="absolute inset-0 z-0">
        <video
          ref={videoRef}
          className="absolute inset-0 w-full h-full object-cover scale-125 transition-none"
          autoPlay
          muted
          loop
          playsInline
          style={{ willChange: 'transform' }}
        >
          <source src="/videos/concert-fans.MP4" type="video/mp4" />
        </video>
      </div>

      {/* Dark overlay */}
      <div className="absolute inset-0 z-[1] bg-black/60" />

      {/* Content */}
      <div className="container mx-auto px-6 relative z-10">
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
        <div className="flex justify-center">
          <div className="w-full max-w-[640px] text-center">
            <p className="text-white/70 text-[16px] md:text-[18px] font-normal leading-[1.6]">
              Sí, somos fans. Fans de verdad, de los que conocen cada canción, cada letra, cada momento que marcó. Pero On Repeat va más allá de eso. Creemos en el arte detrás de cada track, en el proceso creativo de cada artista, en la cultura que construye la música urbana día a día. No solo consumimos contenido lo vivimos, lo sentimos y lo celebramos. Porque apoyar la música es apoyar a quienes la hacen posible, y eso es algo que llevamos en el ADN.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default IntroText;