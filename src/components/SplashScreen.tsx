'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';

export default function SplashScreen() {
  const [phase, setPhase] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const t1 = setTimeout(() => setPhase(1), 1600); // bar pill appears
    const t2 = setTimeout(() => setPhase(2), 1900); // bar expands to fullscreen
    const t3 = setTimeout(() => setVisible(false), 2800); // unmount
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); };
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
      }}
    >
      {/* ── Logo + Text group ── */}
      <div
        style={{
          position: 'relative',
          zIndex: 2,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '18px',
          // Duolingo-style: whole group bounces up from below
          animation: 'splashDuolingo 0.65s cubic-bezier(0.34, 1.8, 0.64, 1) 0.1s both',
        }}
      >
        {/* Logo — black bg blends with black splash, only logo graphic shows */}
        <Image
          src="/icon-512.png"
          alt="On Repeat"
          width={148}
          height={148}
          priority
          style={{
            borderRadius: '30px',
            display: 'block',
          }}
        />

        {/* Text below logo */}
        <p
          style={{
            color: '#ffffff',
            fontFamily: 'Inter, sans-serif',
            fontSize: '22px',
            fontWeight: 800,
            letterSpacing: '0.12em',
            margin: 0,
            opacity: 0,
            animation: 'splashTextIn 0.4s ease-out 0.55s both',
          }}
        >
          ON REPEAT
        </p>
      </div>

      {/* ── White bar ── */}
      <div
        style={{
          position: 'absolute',
          left: '50%',
          top: '50%',
          transform: 'translateX(-50%) translateY(-50%)',
          width: phase >= 2 ? '220vw' : phase >= 1 ? '100px' : '0px',
          height: phase >= 2 ? '300vh' : '5px',
          backgroundColor: '#ffffff',
          borderRadius: phase >= 2 ? '0' : '9999px',
          transition:
            phase >= 2
              ? 'width 0.4s ease-in, height 0.5s cubic-bezier(0.7, 0, 0.84, 0) 0.06s, border-radius 0.08s ease'
              : 'width 0.28s cubic-bezier(0.34, 1.56, 0.64, 1)',
          zIndex: 3,
        }}
      />
    </div>
  );
}
