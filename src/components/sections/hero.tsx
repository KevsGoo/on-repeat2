"use client";

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';

const HeroSection = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const images = [
    "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/render/image/public/project-uploads/bd11e98b-8cfd-49aa-96cb-80cecdce3d03/1-1772733934765.png?width=8000&height=8000&resize=contain",
    "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/render/image/public/project-uploads/bd11e98b-8cfd-49aa-96cb-80cecdce3d03/2-1772733934765.png?width=8000&height=8000&resize=contain",
    "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/render/image/public/project-uploads/bd11e98b-8cfd-49aa-96cb-80cecdce3d03/3-1772733934765.png?width=8000&height=8000&resize=contain",
    "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/render/image/public/project-uploads/bd11e98b-8cfd-49aa-96cb-80cecdce3d03/4-1772733934766.png?width=8000&height=8000&resize=contain",
    "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/render/image/public/project-uploads/bd11e98b-8cfd-49aa-96cb-80cecdce3d03/5-1772733934765.png?width=8000&height=8000&resize=contain",
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % images.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [images.length]);

  return (
    <section className="relative w-full">
      <div className="container-fluid px-0">
        <div
          className="relative min-h-[600px] md:min-h-[800px] lg:min-h-[900px] flex items-center justify-center overflow-hidden"
          style={{
            borderRadius: '0px 0px 24px 24px'
          }}
        >
          {/* Background Images Carousel */}
          <div className="absolute inset-0 z-0">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 1.5 }}
                className="absolute inset-0"
              >
                <Image
                  src={images[currentIndex]}
                  alt={`On Repeat Slide ${currentIndex + 1}`}
                  fill
                  priority
                  className="object-cover object-center"
                  sizes="100vw"
                />
              </motion.div>
            </AnimatePresence>
            {/* Dark overlay for text readability */}
            <div className="absolute inset-0 bg-black/40" />
          </div>

          {/* Content Container */}
          <div className="container relative z-10 px-6 sm:px-8 md:px-12">
            <div className="flex flex-col items-center text-center">
              <motion.div
                initial={{ opacity: 0, y: 30, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 1.2, ease: "backOut" }}
              >
                <img
                  src="https://vpnkulspeflxrjsmicqd.supabase.co/storage/v1/object/public/logos/icon-512%20(2).png"
                  alt="On Repeat"
                  className="h-24 md:h-32 w-auto mb-8 mx-auto"
                  style={{ mixBlendMode: 'screen' }}
                />
                  <h1 className="text-hero text-white mb-6 max-w-[900px] tracking-tighter uppercase">
                    DONDE LA MÚSICA VIVE
                  </h1>
                  <p className="font-body text-lg text-white/80 mb-10 tracking-widest uppercase">
                    EXPERIMENTA LA MÚSICA DE UNA NUEVA MANERA
                  </p>
              </motion.div>

              <div className="flex justify-center gap-6">
                <a
                  href="/videos"
                  className="group relative inline-flex items-center justify-center bg-white text-black px-10 py-4 rounded-pill font-bold transition-all duration-300 hover:scale-105 overflow-hidden"
                  style={{ fontSize: '14px', fontWeight: 700 }}
                >
                  <span className="relative z-10">ENTER</span>
                  {/* Glow effect */}
                  <motion.div
                    className="absolute inset-0 rounded-pill bg-[#82B1FF] opacity-0 group-hover:opacity-100 blur-lg transition-opacity duration-300"
                    animate={{
                      scale: [1, 1.2, 1],
                      opacity: [0.3, 0.6, 0.3]
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      ease: "easeInOut"
                    }}
                  />
                </a>
              </div>
            </div>
          </div>

          {/* Carousel Indicators */}
          <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex gap-2">
            {images.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentIndex(idx)}
                className={`h-1.5 w-8 rounded-full transition-all duration-300 ${
                  idx === currentIndex ? 'bg-white' : 'bg-white/30'
                }`}
                aria-label={`Go to slide ${idx + 1}`}
              />
            ))}
          </div>
        </div>
      </div>

      <style jsx global>{`
        .text-hero {
          font-size: clamp(2.5rem, 6vw, 5rem);
          line-height: 1.1;
          font-weight: 900;
        }
        .rounded-pill {
          border-radius: 6.25rem;
        }
      `}</style>
    </section>
  );
};

export default HeroSection;
