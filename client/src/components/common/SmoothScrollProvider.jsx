import React, { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import Lenis from 'lenis';

/**
 * SmoothScrollProvider
 * Uses Lenis with a responsive lerp (0.14) for silky-smooth continuous flow
 * on mouse wheel and trackpad across both Windows and macOS.
 */
export default function SmoothScrollProvider({ children }) {
  const location = useLocation();
  const lenisRef = useRef(null);

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isAppleDevice = /Mac|iPhone|iPad|iPod/i.test(navigator.userAgent || navigator.platform || '');
    if (reducedMotion || isAppleDevice) return;

    const lenis = new Lenis({
      lerp: 0.14,
      smoothWheel: true,
      wheelMultiplier: 1.0,
      syncTouch: false,
    });
    lenisRef.current = lenis;

    let rafId;
    const raf = (time) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo(0, 0);
    }
  }, [location.pathname]);

  return <div className="smooth-scroll-wrapper">{children}</div>;
}
