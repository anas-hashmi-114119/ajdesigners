import React, { useEffect, useRef } from 'react';

/**
 * Lightweight global cursor-tracking radial gold glow overlay.
 * Locks 1:1 synchronously to the cursor using GPU-only transform: translate3d()
 * with zero lerp lag.
 */
export default function CursorGlowBackground() {
  const glowRef = useRef(null);

  useEffect(() => {
    const el = glowRef.current;
    if (!el) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    if (reducedMotion || !finePointer) return;

    let latestX = 0;
    let latestY = 0;
    let active = false;
    let rafId = null;

    const flush = () => {
      rafId = null;
      el.style.transform = `translate3d(${(latestX - 280).toFixed(1)}px, ${(latestY - 280).toFixed(1)}px, 0)`;
    };

    const handlePointerMove = (e) => {
      latestX = e.clientX;
      latestY = e.clientY;
      if (!active) {
        active = true;
        el.style.opacity = '1';
      }
      if (!rafId) {
        rafId = requestAnimationFrame(flush);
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
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-30 overflow-hidden"
    >
      <div
        ref={glowRef}
        className="w-[560px] h-[560px] rounded-full transition-opacity duration-300 will-change-transform"
        style={{
          opacity: 0,
          contain: 'layout style paint',
          background:
            'radial-gradient(circle, rgba(221, 167, 79, 0.11) 0%, rgba(198, 148, 64, 0.04) 40%, rgba(0, 0, 0, 0) 72%)',
        }}
      />
    </div>
  );
}
