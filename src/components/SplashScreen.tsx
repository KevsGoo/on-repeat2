'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';

export default function SplashScreen() {
  const [phase, setPhase] = useState(0);
  const [visible, setVisible] = useState(true);
  const [rotateY, setRotateY] = useState(0);

  useEffect(() => {
    // Start 3D rotation animation
    const rotInterval = setInterval(() => {
      setRotateY(prev => (prev + 2) % 360);
    }, 30);

    const t1 = setTimeout(() => setPhase(1), 800);  // logo appears + 3D rotation starts
    const t2 = setTimeout(() => setPhase(2), 1400);  // expand with 3D effect
    const t3 = setTimeout(() => setVisible(false), 2200); // unmount

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearInterval(rotInterval);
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
        overflow: 'hidden',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        perspective: '1200px', // 3D perspective
      }}
    >
      {/* ── 3D Rotating Background ── */}
      <div
        style={{
          position: 'absolute',
          inset: '-50%',
          background: 'linear-gradient(135deg, rgba(130,177,255,0.15) 0%, rgba(0,0,0,0) 50%, rgba(130,177,255,0.1) 100%)',
          transform: `rotateY(${rotateY}deg) rotateX(10deg)`,
          transition: 'transform 0.1s linear',
          opacity: phase >= 2 ? 0 : 1,
          zIndex: 1,
        }}
      />

      {/* ── Logo + 3D Container ── */}
      <div
        style={{
          position: 'relative',
          zIndex: 2,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '18px',
          transform: `
            scale(${phase >= 2 ? 1.1 : phase >= 1 ? 1 : 0.3})
            rotateY(${phase >= 2 ? 0 : rotateY * 0.5}deg)
            translateZ(${phase >= 2 ? 100 : 0}px)
          `,
          opacity: phase >= 2 ? 0 : 1,
          transition: 'all 0.6s cubic-bezier(0.34, 1.56, 0.64, 1)',
          transformStyle: 'preserve-3d',
        }}
      >
        {/* Logo with 3D glow */}
        <div
          style={{
            position: 'relative',
            borderRadius: '30px',
            overflow: 'hidden',
            boxShadow: phase >= 1
              ? '0 0 60px rgba(130,177,255,0.6), 0 0 120px rgba(130,177,255,0.3), 0 0 200px rgba(130,177,255,0.1)'
              : '0 0 0px rgba(130,177,255,0)',
            transition: 'box-shadow 0.8s ease-out',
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
          {/* Rotating glow ring */}
          <div
            style={{
              position: 'absolute',
              inset: '-20px',
              borderRadius: '50%',
              border: '2px solid rgba(130,177,255,0.4)',
              transform: `rotateZ(${rotateY * 2}deg)`,
              transition: 'transform 0.1s linear',
              animation: 'pulse 2s ease-in-out infinite',
            }}
          />
        </div>

        {/* Text below logo with 3D effect */}
        <p
          style={{
            color: '#ffffff',
            fontFamily: 'Inter, sans-serif',
            fontSize: '22px',
            fontWeight: 800,
            letterSpacing: '0.12em',
            margin: 0,
            opacity: phase >= 1 ? 1 : 0,
            transform: `translateZ(20px)`,
            transition: 'opacity 0.4s ease-out 0.3s',
            textShadow: '0 0 20px rgba(130,177,255,0.8)',
          }}
        >
          ON REPEAT
        </p>
      </div>

      {/* ── 3D Expanding Cube Effect ── */}
      <div
        style={{
          position: 'absolute',
          left: '50%',
          top: '50%',
          transform: `
            translateX(-50%)
            translateY(-50%)
            translateZ(${phase >= 2 ? -500 : 0}px)
            rotateX(45deg)
            rotateY(${rotateY}deg)
          `,
          width: phase >= 2 ? '300vw' : phase >= 1 ? '100px' : '0px',
          height: phase >= 2 ? '300vh' : phase >= 1 ? '100px' : '0px',
          backgroundColor: '#ffffff',
          borderRadius: phase >= 2 ? '0' : '9999px',
          transition: `
            width 0.4s cubic-bezier(0.7, 0, 0.84, 0),
            height 0.5s cubic-bezier(0.7, 0, 0.84, 0) 0.06s,
            border-radius 0.08s ease,
            transform 0.6s cubic-bezier(0.34, 1.56, 0.64, 1)
          `,
          zIndex: 3,
          transformStyle: 'preserve-3d',
        }}
      />

      {/* ── CSS Animations ── */}
      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 0.4; transform: scale(1) rotateZ(0deg); }
          50% { opacity: 0.8; transform: scale(1.1) rotateZ(180deg); }
        }
      `}</style>
    </div>
  );
}
