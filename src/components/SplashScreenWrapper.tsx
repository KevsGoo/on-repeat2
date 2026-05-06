'use client';

import { useEffect, useState } from 'react';
import SplashScreen from './SplashScreen';
import MobileSplashScreen from './MobileSplashScreen';

export default function SplashScreenWrapper() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const checkMobile = () => {
      const ua = navigator.userAgent;
      const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
      const isSmallScreen = window.innerWidth < 768;
      const isMobileUA = /Mobi|Android|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(ua);
      setIsMobile(isSmallScreen || isMobileUA || (isTouchDevice && isSmallScreen));
    };

    checkMobile();
    window.addEventListener('resize', checkMobile);

    return () => {
      window.removeEventListener('resize', checkMobile);
    };
  }, []);

  // Render the appropriate splash based on device type
  return isMobile ? <MobileSplashScreen /> : <SplashScreen />;
}
