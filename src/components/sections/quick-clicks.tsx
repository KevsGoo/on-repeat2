import React from 'react';
import Image from 'next/image';
import { Instagram, Twitter, Music, Mail, ExternalLink } from 'lucide-react';

const QuickClicks = () => {
  const links = [
    {
      label: "Envíanos un correo",
      text: "Email",
      href: "mailto:onrepeat.col@gmail.com", // Assuming a placeholder email
      icon: <Mail className="w-6 h-6 text-black" />
    },
    {
      label: "Síguenos en Instagram",
      text: "Instagram",
      href: "https://www.instagram.com/onrepeat.col/",
      icon: <Instagram className="w-6 h-6 text-black" />
    },
    {
      label: "Síguenos en TikTok",
      text: "TikTok",
      href: "https://www.tiktok.com/@onrepeat.col",
      icon: <Music className="w-6 h-6 text-black" />
    },
    {
      label: "Síguenos en Twitter",
      text: "Twitter",
      href: "https://twitter.com/onrepeatcol",
      icon: <Twitter className="w-6 h-6 text-black" />
    },
    {
      label: "Escúchanos en Spotify",
      text: "Spotify",
      href: "https://open.spotify.com/user/31h3wf3qxpang7mencnlcpr7j6jy?si=e641fb32f6be461d",
      icon: <ExternalLink className="w-6 h-6 text-black" />
    },
  ];

  return (
    <section className="bg-black py-[120px] md:py-[160px]">
      <div className="container max-w-[1440px] mx-auto px-6">
        <div className="flex flex-col items-center">
          <h2 className="text-white text-[32px] md:text-[48px] font-bold mb-12 text-center tracking-tight">
            Conecta con nosotros
          </h2>

          <div className="w-full max-w-[850px] space-y-3">
            {links.map((link, index) => (
              <a
                key={index}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between w-full bg-[#181818] hover:bg-[#282828] transition-colors duration-200 rounded-[100px] px-8 py-6 md:py-8 min-h-[80px] md:min-h-[100px] no-underline"
              >
                <div className="flex items-center gap-4">
                  <div className="flex items-center justify-center w-10 h-10 md:w-12 md:h-12 bg-[#82B1FF] rounded-full transition-transform duration-300 group-hover:scale-110">
                    {link.icon}
                  </div>
                  <div className="flex flex-col">
                    <span className="text-white text-lg md:text-xl font-medium">
                      {link.label}
                    </span>
                  </div>
                </div>
                
                <div className="flex items-center justify-center w-10 h-10 md:w-12 md:h-12 bg-[#82B1FF] rounded-full transition-transform duration-300 group-hover:scale-110">
                  <Image
                    src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/bd11e98b-8cfd-49aa-96cb-80cecdce3d03-lifeatspotify-com/assets/images/arrow-right-14.svg"
                    alt="Arrow"
                    width={18}
                    height={18}
                    className="brightness-0"
                  />
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default QuickClicks;