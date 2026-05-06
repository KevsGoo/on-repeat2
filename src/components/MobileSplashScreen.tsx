'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';

export default function MobileSplashScreen() {
  const [visible, setVisible] = useState(true);

  // Hide after 1.6s
  useEffect(() => {
    const timer = setTimeout(() => setVisible(false), 1600);
    return () => clearTimeout(timer);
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
      {/* CSS-only animated background stars - 5 colorful elements */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          overflow: 'hidden',
        }}
      >
        <Image
          src="/star-yellow.svg"
          alt="star"
          width={12}
          height={12}
          style={{
            position: 'absolute',
            left: '15%',
            top: '25%',
            opacity: 0.7,
            animation: 'twinkle 2s infinite',
            filter: 'drop-shadow(0 0 12px rgba(255,215,0,0.6))',
          }}
        />
        <Image
          src="/star-yellow.svg"
          alt="star"
          width={10}
          height={10}
          style={{
            position: 'absolute',
            left: '85%',
            top: '35%',
            opacity: 0.7,
            animation: 'twinkle 2.5s infinite 0.5s',
            filter: 'drop-shadow(0 0 10px rgba(255,215,0,0.5))',
          }}
        />
        <Image
          src="/star-yellow.svg"
          alt="star"
          width={8}
          height={8}
          style={{
            position: 'absolute',
            left: '65%',
            top: '65%',
            opacity: 0.7,
            animation: 'twinkle 1.8s infinite 1s',
            filter: 'drop-shadow(0 0 8px rgba(255,215,0,0.5))',
          }}
        />
        <Image
          src="/star-yellow.svg"
          alt="star"
          width={9}
          height={9}
          style={{
            position: 'absolute',
            left: '35%',
            top: '80%',
            opacity: 0.6,
            animation: 'twinkle 2.2s infinite 0.3s',
            filter: 'drop-shadow(0 0 11px rgba(255,215,0,0.6))',
          }}
        />
        <Image
          src="/star-yellow.svg"
          alt="star"
          width={11}
          height={11}
          style={{
            position: 'absolute',
            left: '50%',
            top: '15%',
            opacity: 0.7,
            animation: 'twinkle 2.8s infinite 0.8s',
            filter: 'drop-shadow(0 0 13px rgba(255,215,0,0.6))',
          }}
        />
      </div>

      {/* Logo container */}
      <div
        style={{
          position: 'relative',
          animation: 'scaleFade 1.4s cubic-bezier(0.34, 1.56, 0.64, 1) forwards',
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
          fontFamily: 'Inter, sans-serif',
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
