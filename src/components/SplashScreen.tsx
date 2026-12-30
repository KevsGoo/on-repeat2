'use client';

import { useEffect, useState, useRef } from 'react';
import Image from 'next/image';

export default function SplashScreen() {
  const [phase, setPhase] = useState(0);
  const [visible, setVisible] = useState(true);
  const [rotateY, setRotateY] = useState(0);
  const [glitch, setGlitch] = useState(false);
  const particlesRef = useRef<HTMLDivElement>(null);
  const logosRef = useRef<HTMLDivElement>(null);
  const starsRef = useRef<HTMLDivElement>(null);
  const yellowStarsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // 3D rotation
    const rotInterval = setInterval(() => {
      setRotateY(prev => (prev + 1) % 360);
    }, 30);

    // Glitch effect
    const glitchInterval = setInterval(() => {
      setGlitch(true);
      setTimeout(() => setGlitch(false), 100);
    }, 2000);

    const t1 = setTimeout(() => setPhase(1), 600);
    const t2 = setTimeout(() => setPhase(2), 1200);
    const t3 = setTimeout(() => setVisible(false), 2000);

    // Create galaxy particles (150+ dense in center)
    if (particlesRef.current) {
      for (let i = 0; i < 150; i++) {
        const p = document.createElement('div');
        const size = Math.random() * 3 + 0.5;
        const isCenter = Math.random() > 0.5;
        // Gaussian-like distribution: more dense in center
        const left = isCenter
          ? 50 + (Math.random() - 0.5) * 40
          : Math.random() * 100;
        const top = isCenter
          ? 50 + (Math.random() - 0.5) * 40
          : Math.random() * 100;
        // Star colors: white, blue, yellow, red, purple
        const colors = [
          'rgba(255,255,255,',  // white
          'rgba(130,177,255,',  // blue
          'rgba(255,255,200,',  // yellow
          'rgba(255,200,200,',  // red-ish
          'rgba(200,130,255,',  // purple
        ];
        const colorBase = colors[Math.floor(Math.random() * colors.length)];
        const opacity = (Math.random() * 0.8 + 0.2).toFixed(2);
        const animDuration = (Math.random() * 3 + 2).toFixed(1);
        p.style.cssText = `
          position: absolute;
          width: ${size}px;
          height: ${size}px;
          background: ${colorBase}${opacity});
          border-radius: 50%;
          left: ${left}%;
          top: ${top}%;
          animation: twinkle${i % 5} ${animDuration}s ease-in-out infinite;
          animation-delay: ${Math.random() * 3}s;
          box-shadow: 0 0 ${size * 2}px ${colorBase}0.6);
        `;
        particlesRef.current.appendChild(p);
      }
    }

    // Create logo stars (80+ scattered like a galaxy)
    if (logosRef.current) {
      for (let i = 0; i < 80; i++) {
        const logoStar = document.createElement('div');
        const size = Math.random() * 18 + 6;
        const isCenter = Math.random() > 0.4;
        const left = isCenter
          ? 50 + (Math.random() - 0.5) * 50
          : Math.random() * 100;
        const top = isCenter
          ? 50 + (Math.random() - 0.5) * 50
          : Math.random() * 100;
        const opacity = (Math.random() * 0.6 + 0.2).toFixed(2);
        const animDuration = (Math.random() * 4 + 3).toFixed(1);
        logoStar.style.cssText = `
          position: absolute;
          width: ${size}px;
          height: ${size}px;
          left: ${left}%;
          top: ${top}%;
          opacity: ${opacity};
          animation: logoFloat${i % 4} ${animDuration}s ease-in-out infinite;
          animation-delay: ${Math.random() * 3}s;
          pointer-events: none;
          filter: drop-shadow(0 0 ${Math.random() * 8 + 2}px rgba(130,177,255,0.8));
        `;
        const img = document.createElement('img');
        img.src = '/icon-512.png';
        img.style.cssText = `
          width: 100%;
          height: 100%;
          object-fit: contain;
          mix-blend-mode: screen;
        `;
        logoStar.appendChild(img);
        logosRef.current.appendChild(logoStar);
      }
    }

    // Create larger "star" dots (50)
    if (starsRef.current) {
      for (let i = 0; i < 50; i++) {
        const star = document.createElement('div');
        const size = Math.random() * 4 + 1;
        const left = Math.random() * 100;
        const top = Math.random() * 100;
        const opacity = (Math.random() * 0.9 + 0.1).toFixed(2);
        const hue = Math.random() * 360;
        star.style.cssText = `
          position: absolute;
          width: ${size}px;
          height: ${size}px;
          background: hsl(${hue}, 80%, 80%);
          border-radius: 50%;
          left: ${left}%;
          top: ${top}%;
          opacity: ${opacity};
          animation: twinkle${(i % 5) + 5} ${(Math.random() * 2 + 1).toFixed(1)}s ease-in-out infinite;
          animation-delay: ${Math.random() * 2}s;
          box-shadow: 0 0 ${size * 3}px hsla(${hue}, 80%, 80%, 0.5);
        `;
        starsRef.current.appendChild(star);
      }
    }

    // Add yellow star icons
    if (yellowStarsRef.current) {
      for (let i = 0; i < 43; i++) {
        const star = document.createElement('div');
        const size = Math.random() * 12 + 8; // 8-20px
        const left = Math.random() * 100;
        const top = Math.random() * 100;
        const opacity = (Math.random() * 0.6 + 0.4).toFixed(2);
        const anim = (Math.random() * 3 + 2).toFixed(1);
        star.style.cssText = `
          position: absolute;
          width: ${size}px;
          height: ${size}px;
          left: ${left}%;
          top: ${top}%;
          opacity: ${opacity};
          background-image: url('/star-yellow.svg');
          background-size: contain;
          background-repeat: no-repeat;
          filter: drop-shadow(0 0 ${size / 2}px rgba(255,215,0,0.7));
          animation: twinkleStar ${anim}s ease-in-out infinite;
          animation-delay: ${Math.random() * 2}s;
        `;
        yellowStarsRef.current.appendChild(star);
      }
    }

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearInterval(rotInterval);
      clearInterval(glitchInterval);
      if (particlesRef.current) particlesRef.current.innerHTML = '';
      if (logosRef.current) logosRef.current.innerHTML = '';
      if (starsRef.current) starsRef.current.innerHTML = '';
      if (yellowStarsRef.current) yellowStarsRef.current.innerHTML = '';
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 9999,
        backgroundColor: '#000000',
        backgroundImage: 'none',
        overflow: 'hidden',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        perspective: '1200px',
      }}
    >
      {/* Galaxy Particles Container */}
      <div
        ref={particlesRef}
        style={{
          position: 'absolute',
          inset: 0,
          zIndex: 1,
          pointerEvents: 'none',
        }}
      />

      {/* Logo Stars Galaxy */}
      <div
        ref={logosRef}
        style={{
          position: 'absolute',
          inset: 0,
          zIndex: 1,
          pointerEvents: 'none',
        }}
      />

      {/* Colored Stars */}
      <div
        ref={starsRef}
        style={{
          position: 'absolute',
          inset: 0,
          zIndex: 1,
          pointerEvents: 'none',
        }}
      />
        {/* Yellow star icons */}
        <div
          ref={yellowStarsRef}
          style={{
            position: 'absolute',
            inset: 0,
            zIndex: 1,
            pointerEvents: 'none',
          }}
        />

      {/* Dark background - solid black */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundColor: '#000000',
          transform: `rotateY(${rotateY}deg) rotateX(10deg)`,
          transition: 'transform 0.1s linear',
          opacity: phase >= 2 ? 0 : 1,
          zIndex: 0,
        }}
      />

      {/* 3D Logo Container */}
      <div
        style={{
          position: 'relative',
          zIndex: 2,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '18px',
          transform: `
            scale(${phase >= 2 ? 1.2 : phase >= 1 ? 1 : 0.3})
            rotateY(${phase >= 2 ? 0 : rotateY * 0.5}deg)
            translateZ(${phase >= 2 ? 100 : 0}px)
          `,
          opacity: phase >= 2 ? 0 : 1,
          transition: 'all 0.6s cubic-bezier(0.16, 1, 0.3, 1)',
          transformStyle: 'preserve-3d',
          filter: glitch ? 'none' : 'none',
        }}
      >
        {/* Logo with Glow */}
        <div
          style={{
            position: 'relative',
            borderRadius: '30px',
            overflow: 'hidden',
            boxShadow: phase >= 1
              ? '0 0 80px rgba(130,177,255,0.6), 0 0 160px rgba(130,177,255,0.3), 0 0 240px rgba(130,177,255,0.1)'
              : '0 0 0px rgba(130,177,255,0)',
            transition: 'box-shadow 0.8s ease-out',
            animation: glitch ? 'glitch 0.3s ease-in-out' : 'none',
          }}
        >
          <Image
            src="/icon-512.png"
            alt="On Repeat"
            width={148}
            height={148}
            priority
            style={{
              borderRadius: '30px',
              display: 'block',
              transform: `rotateY(${rotateY * 0.3}deg)`,
              transition: 'transform 0.1s linear',
            }}
          />
          {/* Glitch layers */}
          {glitch && (
            <>
              <div style={{
                position: 'absolute',
                inset: 0,
                background: 'rgba(255,0,0,0.3)',
                transform: 'translateX(5px)',
                mixBlendMode: 'screen',
              }} />
              <div style={{
                position: 'absolute',
                inset: 0,
                background: 'rgba(0,255,255,0.3)',
                transform: 'translateX(-5px)',
                mixBlendMode: 'screen',
              }} />
            </>
          )}
          {/* Rotating glow ring */}
          <div
            style={{
              position: 'absolute',
              inset: '-30px',
              borderRadius: '50%',
              border: '3px solid rgba(130,177,255,0.6)',
              transform: `rotateZ(${rotateY * 2}deg)`,
              transition: 'transform 0.1s linear',
              animation: 'pulse-ring 2s ease-in-out infinite',
            }}
          />
        </div>

        {/* Text with 3D + Glitch */}
        <p
          style={{
            color: '#ffffff',
            fontFamily: 'var(--font-archivo), sans-serif',
            fontSize: '22px',
            fontWeight: 800,
            letterSpacing: '0.12em',
            margin: 0,
            textShadow: '0 0 30px rgba(130,177,255,0.8), 0 0 60px rgba(130,177,255,0.4)',
            transform: `translateZ(30px)`,
            transition: 'opacity 0.3s ease-out 0.2s',
            animation: glitch ? 'glitch-text 0.3s ease-in-out' : 'none',
          }}
        >
          ON REPEAT
        </p>
      </div>

      {/* 3D Expanding Cube Effect */}
      <div
        style={{
          position: 'absolute',
          left: '50%',
          top: '50%',
          transform: `
            translateX(-50%)
            translateY(-50%)
            translateZ(${phase >= 2 ? -800 : 0}px)
            rotateX(60deg)
            rotateY(${rotateY}deg)
            scale(${phase >= 2 ? 4 : 1})
          `,
          width: phase >= 2 ? '400vw' : phase >= 1 ? '120px' : '0px',
          height: phase >= 2 ? '400vh' : phase >= 1 ? '120px' : '0px',
          backgroundColor: '#ffffff',
          borderRadius: phase >= 2 ? '0' : '9999px',
          transition: `
            width 0.5s cubic-bezier(0.7, 0, 0.84, 0),
            height 0.6s cubic-bezier(0.7, 0, 0.84, 0) 0.05s,
            border-radius 0.08s ease,
            transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)
          `,
          zIndex: 3,
          transformStyle: 'preserve-3d',
        }}
      />

      {/* CSS Animations */}
      <style>{`
        @keyframes twinkle0 {
          0%, 100% { opacity: 0.3; transform: scale(1); }
          50% { opacity: 1; transform: scale(1.5); }
        }
        @keyframes twinkle1 {
          0%, 100% { opacity: 0.5; transform: scale(1); }
          50% { opacity: 0.9; transform: scale(1.3); }
        }
        @keyframes twinkle2 {
          0%, 100% { opacity: 0.4; transform: scale(1.2); }
          50% { opacity: 1; transform: scale(1.6); }
        }
        @keyframes twinkle3 {
          0%, 100% { opacity: 0.6; transform: scale(1); }
          50% { opacity: 0.8; transform: scale(1.4); }
        }
        @keyframes twinkle4 {
          0%, 100% { opacity: 0.3; transform: scale(1.1); }
          50% { opacity: 1; transform: scale(1.7); }
        }
        @keyframes twinkle5 {
          0%, 100% { transform: scale(1); opacity: 0.2; }
          50% { transform: scale(2); opacity: 1; }
        }
        @keyframes twinkle6 {
          0%, 100% { transform: scale(1); opacity: 0.4; }
          50% { transform: scale(1.8); opacity: 0.9; }
        }
        @keyframes twinkle7 {
          0%, 100% { transform: scale(1.2); opacity: 0.3; }
          50% { transform: scale(1.5); opacity: 1; }
        }
        @keyframes twinkle8 {
          0%, 100% { transform: scale(1); opacity: 0.5; }
          50% { transform: scale(2.2); opacity: 0.8; }
        }
        @keyframes twinkle9 {
          0%, 100% { transform: scale(1.1); opacity: 0.3; }
          50% { transform: scale(1.9); opacity: 1; }
        }
        @keyframes twinkleStar {
          0%, 100% { opacity: 0.4; transform: scale(1); }
          50% { opacity: 1; transform: scale(1.5); }
        }
        @keyframes logoFloat0 {
          0%, 100% { transform: translateY(0) rotate(0deg); opacity: 0.3; }
          50% { transform: translateY(-150px) rotate(180deg); opacity: 0.8; }
        }
        @keyframes logoFloat1 {
          0%, 100% { transform: translateY(0) rotate(0deg); opacity: 0.2; }
          50% { transform: translateY(-100px) rotate(-180deg); opacity: 0.7; }
        }
        @keyframes logoFloat2 {
          0%, 100% { transform: translateY(0) rotate(0deg); opacity: 0.4; }
          50% { transform: translateY(-180px) rotate(90deg); opacity: 0.9; }
        }
        @keyframes logoFloat3 {
          0%, 100% { transform: translateY(0) rotate(0deg); opacity: 0.3; }
          50% { transform: translateY(-130px) rotate(-90deg); opacity: 0.6; }
        }
        @keyframes pulse-ring {
          0%, 100% { opacity: 0.4; transform: rotateZ(0deg) scale(1); }
          50% { opacity: 0.8; transform: rotateZ(180deg) scale(1.1); }
        }
        @keyframes glitch {
          0% { clip-path: inset(40% 0 61% 0); transform: translateX(-5px); }
          20% { clip-path: inset(92% 0 1% 0); transform: translateX(5px); }
          40% { clip-path: inset(43% 0 1% 0); transform: translateX(-2px); }
          60% { clip-path: inset(25% 0 58% 0); transform: translateX(3px); }
          80% { clip-path: inset(54% 0 7% 0); transform: translateX(-1px); }
          100% { clip-path: inset(0 0 0 0); transform: translateX(0); }
        }
        @keyframes glitch-text {
          0% { transform: translateZ(30px) translateX(-3px); opacity: 0.8; }
          25% { transform: translateZ(30px) translateX(3px); opacity: 1; }
          50% { transform: translateZ(30px) translateX(-2px); opacity: 0.9; }
          75% { transform: translateZ(30px) translateX(2px); opacity: 1; }
          100% { transform: translateZ(30px) translateX(0); opacity: 1; }
        }
      `}</style>
    </div>
  );
}
