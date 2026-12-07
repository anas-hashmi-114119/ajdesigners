import React, { useEffect, useRef } from 'react';

/**
 * Lightweight global cursor-tracking radial gold glow overlay.
 * Uses mix-blend-screen so it softly illuminates dark obsidian sections
 * as the pointer moves while staying invisible over pure white sections.
 */
export default function CursorGlowBackground() {
  const glowRef = useRef(null);

  useEffect(() => {
    const el = glowRef.current;
    if (!el) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    if (reducedMotion || !finePointer) return;

    let currentX = window.innerWidth * 0.5;
    let currentY = window.innerHeight * 0.35;
    let targetX = currentX;
    let targetY = currentY;
    let active = false;
    let rafId = null;

    const tick = () => {
      currentX += (targetX - currentX) * 0.12;
      currentY += (targetY - currentY) * 0.12;

      el.style.backgroundImage = `radial-gradient(560px circle at ${currentX.toFixed(1)}px ${currentY.toFixed(1)}px, rgba(221, 167, 79, 0.13) 0%, rgba(198, 148, 64, 0.05) 38%, rgba(0, 0, 0, 0) 72%)`;

      const dist = Math.abs(targetX - currentX) + Math.abs(targetY - currentY);
      if (dist > 0.4) {
        rafId = requestAnimationFrame(tick);
      } else {
        rafId = null;
      }
    };

    const handlePointerMove = (e) => {
      targetX = e.clientX;
      targetY = e.clientY;
      if (!active) {
        active = true;
        el.style.opacity = '1';
      }
      if (!rafId) {
        rafId = requestAnimationFrame(tick);
      }
    };

    const handlePointerLeave = () => {
      active = false;
      el.style.opacity = '0';
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    document.addEventListener('mouseleave', handlePointerLeave);

    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      document.removeEventListener('mouseleave', handlePointerLeave);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      ref={glowRef}
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-30 transition-opacity duration-500"
      style={{
        opacity: 0,
        mixBlendMode: 'screen',
      }}
    />
  );
}
