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
      className="relative overflow-hidden rounded-lg cursor-pointer"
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

// Skeleton Loader para cuando cargan las revistas
function MagazineSkeleton() {
  return (
    <div className="relative overflow-hidden rounded-lg cursor-pointer">
      <div className="w-full aspect-[3/4] bg-gray-800 animate-pulse" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/85 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 px-4 py-5">
        <div className="h-8 bg-gray-700 rounded animate-pulse" />
        <div className="mt-1 h-4 bg-gray-700 rounded w-3/4 animate-pulse" />
      </div>
    </div>
  );
}

export default function HomeMagazinesSection() {
  const [magazines, setMagazines] = useState<Magazine[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchMagazines = async () => {
      setIsLoading(true);
      const { data } = await supabase
        .from('magazines')
        .select('id,title,artista,portada_url,slug,created_at')
        .order('created_at', { ascending: false })

      if (data) setMagazines(data as Magazine[]);
      setTimeout(() => setIsLoading(false), 800); // Simulate loading for better UX
    };
    fetchMagazines();
  }, []);

  return (
    <section className="bg-black py-[80px] md:py-[100px]">
      <div className="container max-w-[1440px] mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-12 text-center"
          viewport={{ once: false }}
        >
          <h2 className="text-white text-[48px] md:text-[64px] font-bebas tracking-wider mb-4">
            Nuestras Revistas
          </h2>
          <p className="font-archivo text-sm uppercase tracking-[0.3em] text-white/60">
            Ediciones especiales
          </p>
        </motion.div>

        {isLoading ? (
          <div className="flex gap-6 overflow-x-auto no-scrollbar scroll-smooth snap-x snap-mandatory">
            {[...Array(6)].map((_, idx) => (
              <div key={idx} className="flex-shrink-0 w-[60vw] md:w-[38vw] lg:w-[28vw] xl:w-[22vw] snap-center">
                <MagazineSkeleton />
              </div>
            ))}
          </div>
        ) : magazines.length === 0 ? (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center text-white/60 font-archivo"
          >
            No hay revistas disponibles aún.
          </motion.p>
        ) : (
          <motion.div
            className="flex gap-6 overflow-x-auto no-scrollbar scroll-smooth snap-x snap-mandatory"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={{
              hidden: { opacity: 0 },
              visible: {
                opacity: 1,
                transition: {
                  staggerChildren: 0.1
                }
              }
            }}
          >
            {magazines.map((mag, idx) => (
              <motion.div
                key={mag.id}
                className="flex-shrink-0 w-[60vw] md:w-[38vw] lg:w-[28vw] xl:w-[22vw] snap-center"
                variants={{
                  hidden: { opacity: 0, x: 50 },
                  visible: { opacity: 1, x: 0 }
                }}
              >
                <MagazineCard magazine={mag} index={idx} />
              </motion.div>
            ))}
          </motion.div>
        )}

        <style jsx global>{`
          .no-scrollbar::-webkit-scrollbar { display: none; }
          .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
        `}</style>
      </div>
    </section>
  );
}