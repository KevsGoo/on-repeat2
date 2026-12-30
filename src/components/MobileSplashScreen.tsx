'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';

export default function MobileSplashScreen() {
  const [visible, setVisible] = useState(true);
  const starsContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Hide after 1.6s
    const timer = setTimeout(() => setVisible(false), 1600);

    // Generate 17 yellow star icons
    if (starsContainerRef.current) {
      for (let i = 0; i < 17; i++) {
        const star = document.createElement('div');
        const size = Math.random() * 10 + 6; // 6-16px
        const left = Math.random() * 100;
        const top = Math.random() * 100;
        const opacity = (Math.random() * 0.6 + 0.4).toFixed(2);
        const animDuration = (Math.random() * 2 + 1.5).toFixed(1);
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
          filter: drop-shadow(0 0 ${size / 2}px rgba(255,215,0,0.6));
          animation: twinkle ${animDuration}s ease-in-out infinite;
          animation-delay: ${Math.random() * 2}s;
        `;
        starsContainerRef.current.appendChild(star);
      }
    }

    return () => {
      clearTimeout(timer);
      if (starsContainerRef.current) starsContainerRef.current.innerHTML = '';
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
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
      }}
    >
      {/* Yellow stars container */}
      <div
        ref={starsContainerRef}
        style={{
          position: 'absolute',
          inset: 0,
          overflow: 'hidden',
          pointerEvents: 'none',
        }}
      />

      {/* Logo container */}
      <div
        style={{
          position: 'relative',
          animation: 'scaleFade 1.4s cubic-bezier(0.23, 1, 0.32, 1) forwards',
          zIndex: 2,
        }}
      >
        <Image
          src="/icon-512.png"
          alt="On Repeat"
          width={120}
          height={120}
          priority
          style={{
            borderRadius: '30px',
            display: 'block',
            boxShadow: '0 0 40px rgba(130,177,255,0.6)',
          }}
        />
      </div>

      {/* Text */}
      <p
        style={{
          color: '#ffffff',
          fontFamily: 'var(--font-archivo), sans-serif',
          fontSize: 16,
          fontWeight: 800,
          letterSpacing: '0.12em',
          margin: '12px 0 0',
          textShadow: '0 0 20px rgba(130,177,255,0.6)',
          animation: 'fadeUp 0.8s ease-out 0.4s forwards',
          opacity: 0,
          zIndex: 2,
        }}
      >
        ON REPEAT
      </p>

      {/* CSS Animations */}
      <style>{`
        @keyframes twinkle {
          0%, 100% { opacity: 0.4; transform: scale(1); }
          50% { opacity: 1; transform: scale(1.5); }
        }
        @keyframes scaleFade {
          0% { transform: scale(0.3); opacity: 0; }
          60% { transform: scale(1); opacity: 1; }
          100% { transform: scale(1.2); opacity: 0; }
        }
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}
