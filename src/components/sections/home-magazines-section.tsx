"use client"

import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { supabase } from '@/lib/supabase';

interface Magazine {
  id: string;
  title: string;
  artista: string;
  portada_url: string;
  slug: string;
}

function MagazineCard({ magazine, index }: { magazine: Magazine; index: number }) {
  const [hovered, setHovered] = useState(false);
  const router = useRouter();

  return (
    <motion.div
      key={magazine.id}
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.08, duration: 0.6 }}
      className="relative break-inside-avoid mb-4 overflow-hidden rounded-lg cursor-pointer"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onTouchStart={() => setHovered(true)}
      onTouchEnd={() => setTimeout(() => setHovered(false), 1200)}
      onClick={() => router.push(`/magazines/${magazine.slug}`)}
    >
      <img
        src={magazine.portada_url}
        alt={magazine.title}
        className="w-full object-cover transition-transform duration-500"
        style={{ transform: hovered ? 'scale(1.04)' : 'scale(1)' }}
      />
      <div
        className="absolute inset-0 transition-opacity duration-300"
        style={{
          background: 'linear-gradient(to top, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.3) 50%, transparent 100%)',
          opacity: hovered ? 1 : 0.4,
        }}
      />
      <div
        className="absolute bottom-0 left-0 right-0 px-4 py-5 transition-all duration-300"
        style={{
          transform: hovered ? 'translateY(0)' : 'translateY(4px)',
          opacity: hovered ? 1 : 0.9,
        }}
      >
        <p className="font-bebas text-xl tracking-widest text-white leading-none">
          {magazine.artista}
        </p>
        <p className="mt-1 font-archivo text-xs uppercase tracking-[0.2em] text-white/70">
          {magazine.title}
        </p>
      </div>
    </motion.div>
  );
}

export default function HomeMagazinesSection() {
  const [magazines, setMagazines] = useState<Magazine[]>([]);

  useEffect(() => {
    const fetchMagazines = async () => {
      const { data } = await supabase
        .from('magazines')
        .select('id,title,artista,portada_url,slug')
        .order('created_at', { ascending: false });
      if (data) setMagazines(data as Magazine[]);
    };
    fetchMagazines();
  }, []);

  return (
    <section className="bg-black py-[80px] md:py-[100px]">
      <div className="container max-w-[1440px] mx-auto px-6">
        <div className="mb-12 text-center">
          <h2 className="text-white text-[48px] md:text-[64px] font-bebas tracking-wider mb-4">
            Nuestras Revistas
          </h2>
          <p className="font-archivo text-sm uppercase tracking-[0.3em] text-white/60">
            Ediciones especiales
          </p>
        </div>
        {magazines.length === 0 ? (
          <p className="text-center text-white/60 font-archivo">
            No hay revistas disponibles aún.
          </p>
        ) : (
          <>
            <div className="flex gap-6 overflow-x-auto no-scrollbar scroll-smooth snap-x snap-mandatory">
              {magazines.map((mag, idx) => (
                <div key={mag.id} className="flex-shrink-0 w-[60vw] md:w-[38vw] lg:w-[28vw] xl:w-[22vw] snap-center">
                  <MagazineCard magazine={mag} index={idx} />
                </div>
              ))}
            </div>
            <style jsx global>{`
              .no-scrollbar::-webkit-scrollbar { display: none; }
              .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
            `}</style>
          </>
        )}
      </div>
    </section>
  );
}
