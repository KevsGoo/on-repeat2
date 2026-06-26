"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import { usePathname } from "next/navigation";

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  const isHomePage = pathname === "/";
  const showGlass = isScrolled || !isHomePage;

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isMobileMenuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [isMobileMenuOpen]);

  const navItems = [
    { label: "Home", href: "/" },
    { label: "Videos", href: "/videos" },
    { label: "Cover", href: "/cover" },
    { label: "Magazines", href: "/magazines" },
    { label: "Social Media", href: "/social-media" },
  ];

  const activeClass = "px-4 py-2 rounded-full text-sm font-semibold tracking-widest uppercase text-white bg-white/10";
  const inactiveClass = "px-4 py-2 rounded-full text-sm font-semibold tracking-widest uppercase text-white/70 hover:text-white hover:bg-white/5";
  const glassStyle = {
    background: "rgba(255,255,255,0.08)",
    backdropFilter: "blur(24px) saturate(180%)",
    WebkitBackdropFilter: "blur(24px) saturate(180%)",
    boxShadow: "0 8px 32px rgba(0,0,0,0.4)",
  };

  return (
    <header
      className={showGlass ? "fixed top-0 left-0 right-0 z-[1000] py-3 border-b border-white/10 transition-all duration-500" : "fixed top-0 left-0 right-0 z-[1000] py-6 transition-all duration-500"}
      style={showGlass ? glassStyle : {}}
    >
      <div className="container mx-auto px-6 max-w-[1440px]">
        <div className="flex items-center justify-between">
          <a href="/" className="flex-shrink-0 block relative z-[1001]">
            <Image
              src="https://vpnkulspeflxrjsmicqd.supabase.co/storage/v1/object/public/logos/icon-512%20(2).png"
              alt="On Repeat Logo"
              width={120}
              height={40}
              className="h-10 w-auto"
              style={{ mixBlendMode: "screen" }}
            />
          </a>
          <nav className="hidden lg:flex items-center">
            <ul className="flex items-center space-x-1">
              {navItems.map((item) => (
                <li key={item.label}>
                  <a href={item.href} className={pathname === item.href ? activeClass : inactiveClass}>
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <button
            onClick={() => setIsMobileMenuOpen((prev) => !prev)}
            className="lg:hidden p-2 text-white rounded-full hover:bg-white/10 transition-colors relative z-[1001]"
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
          </button>
        </div>
      </div>

      {/* Mobile menu overlay - fixed a la ventana, no depende de scroll del body */}
      {isMobileMenuOpen && (
        <div
          className="lg:hidden fixed top-0 left-0 w-screen h-screen z-[1000]"
          style={{
            background: "rgba(0,0,0,0.92)",
            backdropFilter: "blur(40px)",
            WebkitBackdropFilter: "blur(40px)",
          }}
        >
          <nav className="flex flex-col items-start justify-center h-full w-full px-8 gap-6">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="block text-4xl font-black text-white/90 hover:text-white transition-colors uppercase tracking-tight"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;