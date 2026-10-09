"use client"

import React from 'react';
import Image from 'next/image';
import { Instagram, Twitter, Music, Mail, ExternalLink } from 'lucide-react';

const ConnectCollaborateSection = () => {
  const links = [
    {
      label: "Envíanos un correo",
      text: "Email",
      href: "mailto:onrepeattco@gmail.com",
      icon: <Mail className="w-5 h-5 text-black" />
    },
    {
      label: "Síguenos en Instagram",
      text: "Instagram",
      href: "https://www.instagram.com/onrepeat.col/",
      icon: <Instagram className="w-5 h-5 text-black" />
    },
    {
      label: "Síguenos en TikTok",
      text: "TikTok",
      href: "https://www.tiktok.com/@onrepeat.col",
      icon: <Music className="w-5 h-5 text-black" />
    },
    {
      label: "Síguenos en Twitter",
      text: "Twitter",
      href: "https://twitter.com/onrepeatcol",
      icon: <Twitter className="w-5 h-5 text-black" />
    },
    {
      label: "Escúchanos en Spotify",
      text: "Spotify",
      href: "https://open.spotify.com/user/31h3wf3qxpang7mencnlcpr7j6jy?si=e641fb32f6be461d",
      icon: <ExternalLink className="w-5 h-5 text-black" />
    },
  ];

  return (
    <section className="bg-black py-[80px] md:py-[100px]">
      <div className="container max-w-[1440px] mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
          {/* Left: Connect Section */}
          <div className="w-full lg:w-1/2">
            <h2 className="text-white text-[28px] md:text-[36px] font-bold mb-8 tracking-tight">
              Conecta con nosotros
            </h2>
            <div className="space-y-3">
              {links.map((link, index) => (
                <a
                  key={index}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between w-full bg-[#181818] hover:bg-[#282828] transition-colors duration-200 rounded-[100px] px-6 py-4 md:py-5 min-h-[70px] no-underline"
                >
                  <div className="flex items-center gap-4">
                    <div className="flex items-center justify-center w-10 h-10 bg-[#82B1FF] rounded-full transition-colors duration-200 group-hover:bg-white">
                      {link.icon}
                    </div>
                    <span className="text-white text-base md:text-lg font-medium">
                      {link.label}
                    </span>
                  </div>
                  <div className="flex items-center justify-center w-8 h-8 bg-[#82B1FF] rounded-full transition-colors duration-200 group-hover:bg-white">
                    <Image
                      src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/bd11e98b-8cfd-49aa-96cb-80cecdce3d03-lifeatspotify-com/assets/images/arrow-right-14.svg"
                      alt="Arrow"
                      width={14}
                      height={14}
                      className="brightness-0"
                    />
                  </div>
                </a>
              ))}
            </div>
          </div>

          {/* Right: Collaborations Section */}
          <div className="w-full lg:w-1/2 flex items-center">
            <div className="bg-[#82B1FF] rounded-[24px] p-8 md:p-10 w-full">
              <h3 className="text-black text-[24px] md:text-[32px] font-black mb-4 tracking-tight">
                On Repeat Collaborations
              </h3>
              <p className="text-black text-[15px] md:text-[17px] font-medium leading-[1.5] mb-6">
                En On Repeat estamos siempre abiertos a nuevas colaboraciones. Si eres una empresa, promotora, sello, artista o marca que quiere conectar con la escena urbana de verdad, hablemos.
              </p>
              <a
                href="mailto:onrepeattco@gmail.com"
                className="inline-flex items-center gap-3 bg-black hover:bg-[#282828] transition-colors rounded-[100px] h-[56px] px-8 no-underline"
              >
                <span className="text-white text-[16px] font-bold tracking-tight whitespace-nowrap">Contáctanos</span>
                <div className="bg-white w-[32px] h-[32px] rounded-full flex items-center justify-center transition-colors duration-200 group-hover:bg-black/90">
                  <Image
                    src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/bd11e98b-8cfd-49aa-96cb-80cecdce3d03-lifeatspotify-com/assets/images/arrow-right-14.svg"
                    alt=""
                    width={14}
                    height={14}
                  />
                </div>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ConnectCollaborateSection;
