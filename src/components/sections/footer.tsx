"use client"

import React from 'react';
import { ArrowUp, Instagram, Twitter, Mail } from 'lucide-react';

const TikTokIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.34 6.34 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.69a8.18 8.18 0 0 0 4.78 1.52V6.75a4.85 4.85 0 0 1-1.01-.06z"/>
  </svg>
)

const SpotifyIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z"/>
  </svg>
)

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const socialLinks = [
    { name: 'TikTok', href: 'https://www.tiktok.com/@onrepeat.col', icon: <TikTokIcon className="w-4 h-4" /> },
    { name: 'Instagram', href: 'https://www.instagram.com/onrepeat.col/', icon: <Instagram className="w-4 h-4" /> },
    { name: 'Twitter', href: 'https://twitter.com/onrepeatcol', icon: <Twitter className="w-4 h-4" /> },
    { name: 'Spotify', href: 'https://open.spotify.com/user/31h3wf3qxpang7mencnlcpr7j6jy?si=e641fb32f6be461d', icon: <SpotifyIcon className="w-4 h-4" /> },
    { name: 'Email', href: 'mailto:onrepeattco@gmail.com', icon: <Mail className="w-4 h-4" /> },
  ];

  return (
    <footer className="bg-black text-white pt-20">
      <div className="container max-w-[1440px] mx-auto px-6">
        
          {/* Navigation Grid */}
          <div className="flex justify-center mb-16 px-4 md:px-0">
            {/* Estar actualizado */}
            <div className="bg-[#121212] p-8 rounded-[24px] min-h-[350px] flex flex-col w-full max-w-xs">
            <h3 className="text-sm font-bold uppercase tracking-widest text-[#A7A7A7] mb-12">Estar actualizado</h3>
            <ul className="space-y-4">
              <li>
                <a href="/" className="text-[#A7A7A7] hover:text-white transition-colors text-sm font-medium">
                  Inicio
                </a>
              </li>
              {socialLinks.map((item) => (
                <li key={item.name}>
                  <a href={item.href} target="_blank" rel="noopener noreferrer" className="text-[#A7A7A7] hover:text-white transition-colors text-sm font-medium">
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-[#282828] py-8 flex flex-col md:flex-row justify-between items-center text-[12px] font-medium text-[#A7A7A7] gap-6 px-4 md:px-0">
          <div className="flex flex-col md:flex-row items-center gap-x-8 gap-y-4">
            <span className="text-white">© {new Date().getFullYear()} ON REPEAT. ALL RIGHTS RESERVED.</span>
            <div className="flex gap-4">
              <span className="text-white/60">@kevsgoo</span>
              <span className="text-white/60">@juliaanasep</span>
            </div>
            <div className="flex gap-4 items-center">
              {socialLinks.map((link) => (
                <a 
                  key={link.name} 
                  href={link.href} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  {link.icon}
                </a>
              ))}
            </div>
            <div className="flex gap-4">
              <a href="/privacy-policy" className="hover:text-white transition-colors">Política de Privacidad</a>
              <a href="/terms" className="hover:text-white transition-colors">Términos y Condiciones</a>
            </div>
          </div>

          <button
            onClick={scrollToTop}
            className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-black hover:scale-110 transition-transform duration-300"
            aria-label="Scroll to top"
          >
            <ArrowUp className="w-6 h-6" />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
