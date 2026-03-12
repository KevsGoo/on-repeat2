import React from 'react';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';

/**
 * SchoolDevelopersCTA Component
 * Clones the "Still at school?" split-section with pixel-perfect accuracy.
 * Features a large portrait image on the left and a light-blue info block on the right.
 */
const SchoolDevelopersCTA = () => {
  return (
    <section className="w-full bg-black py-[120px] md:py-[160px] px-6">
      <div className="max-w-[1440px] mx-auto">
        <div className="flex flex-col md:flex-row gap-6">
          {/* Left Column: Image */}
          <div className="w-full md:w-1/2 overflow-hidden rounded-[24px]">
            <div className="relative aspect-[4/5] md:aspect-square lg:aspect-[4/5] w-full h-full">
              <Image
                src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/bd11e98b-8cfd-49aa-96cb-80cecdce3d03-lifeatspotify-com/assets/images/0e92977bfd76dc8620ec1be1b7493dedefed15cc-2000-15.jpg"
                alt="Students wearing headphones"
                fill
                className="object-cover transition-transform duration-700 hover:scale-105"
                sizes="(max-width: 768px) 100vw, 50vw"
                priority
              />
            </div>
          </div>

          {/* Right Column: CTA Block */}
          <div className="w-full md:w-1/2 flex flex-col justify-between bg-[#82B1FF] rounded-[24px] p-10 md:p-12 lg:p-16 min-h-[480px]">
            <div>
              <h2 className="text-[32px] md:text-[40px] lg:text-[48px] font-[900] leading-[1.1] tracking-[-0.02em] text-black mb-6">
                Still at school?
              </h2>
            </div>

            <div className="mt-auto">
              <p className="text-[16px] md:text-[18px] font-[450] leading-[1.6] text-black mb-10 max-w-[540px]">
                We’re thrilled you’re thinking of a career in our industry and are interested in all things Spotify. 
                Whilst