"use client"

import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const highlightVideos = [
  { id: "7656889494745943303", description: "Se cumplieron 3 años del lanzamiento de DATA de Tainy" },
  { id: "7636989123223473415", description: "Álvarito Diaz llegando al Listening Party de Omakase en Bogotá" },
  { id: "7599722224655912199", description: "Canción exclusiva de Bad Bunny en su último show en Medellín — DTMF World Tour" },
  { id: "7599768470141685010", description: "Bad Bunny cantando 'No Me Conoce' en su concierto en Medellín" },
  { id: "7613189102548094226", description: "Jowell & Randy en Bogotá con un show en 3D que lo tuvo todo" },
  { id: "7586421545917041938", description: "Mora cierra su tour 'Lo Mismo De La Otra Vez' en el Choliseo de Puerto Rico" },
  { id: "7570137429621869842", description: "Ousi y su gran Primera Musa Tour — una noche para no olvidar" },
  { id: "7567056838924061970", description: "Rauw Alejandro en concierto — Cosa Nuestra Tour en Bogotá" },
  { id: "7560088058868043020", description: "Eladio Carrión en Bogotá — DONKBRN World Tour, una de las mejores experiencias" },
];

function TikTokThumb({ id, description, index }: { id: string; description: string; index: number }) {
  const [thumb, setThumb] = useState('');
  const videoUrl = `https://www.tiktok.com/@onrepeat.col/video/${id}`;

  useEffect(() => {
    fetch(`/api/tiktok-oembed?url=${encodeURIComponent(videoUrl)}`)
      .then(r => r.json())
      .then(d => { if (d.thumbnail_url) setThumb(d.thumbnail_url); })
      .catch(() => {});
  }, [id, videoUrl]);

  return (
    <motion.a
      href={videoUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="flex-shrink-0 w-[60vw] md:w-[38vw] lg:w-[28vw] xl:w-[22vw] snap-center group cursor-pointer"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ delay: Math.min(index, 4) * 0.08, duration: 0.6, ease: "easeOut" }}
    >
      <div className="relative aspect-[9/16] w-full overflow-hidden rounded-[24px] transition-colors duration-200 ease-out">
        {thumb ? (
          <img
            src={thumb}
            alt={description}
            className="absolute inset-0 w-full h-full object-cover"
          />
        ) : (
          <div className="absolute inset-0 w-full h-full animate-pulse bg-white/5" />
        )}
        <div className="absolute inset-0 bg-black/30 group-hover:bg-black/20 transition-colors duration-200" />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="bg-white/90 rounded-full p-5 transition-colors duration-200 group-hover:bg-white">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="black" className="w-8 h-8 translate-x-0.5">
              <path fillRule="evenodd" d="M4.5 5.653c0-1.426 1.529-2.33 2.779-1.643l11.54 6.348c1.295.712 1.295 2.573 0 3.285L7.28 19.991c-1.25.687-2.779-.217-2.779-1.643V5.653z" clipRule="evenodd" />
            </svg>
          </div>
        </div>
      </div>
      <p className="mt-4 text-[#A7A7A7] text-sm font-medium tracking-tight leading-snug">
        {description}
      </p>
    </motion.a>
  );
}

const MusicHighlightsCarousel = () => {
  return (
    <motion.section
      className="bg-black py-[120px] md:py-[160px] overflow-hidden"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <div className="container mx-auto px-6">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <h2 className="text-white text-[48px] md:text-[64px] font-black tracking-tighter uppercase mb-4">
            DESTACADOS RECIENTES
          </h2>
          <p className="text-[#A7A7A7] text-lg uppercase tracking-widest">Lo que vivimos, lo que sentimos</p>
        </motion.div>
        <div className="flex gap-6 overflow-x-auto no-scrollbar scroll-smooth snap-x snap-mandatory">
          {highlightVideos.map((v, idx) => (
            <TikTokThumb key={v.id} id={v.id} description={v.description} index={idx} />
          ))}
        </div>
      </div>

      <style jsx global>{`
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>
    </motion.section>
  );
};

export default MusicHighlightsCarousel;
