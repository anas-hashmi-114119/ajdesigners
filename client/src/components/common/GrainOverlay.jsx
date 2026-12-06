import React from 'react';

/**
 * Lightweight Atmospheric Film Grain Overlay
 * Uses a tiny static radial micro-texture instead of an SVG <feTurbulence> filter
 * to avoid macOS Retina compositor repaints during scrolling.
 */
export default function GrainOverlay() {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-40"
      style={{
        backgroundImage:
          'radial-gradient(rgba(255, 255, 255, 0.03) 1px, transparent 0)',
        backgroundSize: '3px 3px',
        opacity: 0.45,
      }}
    />
  );
}
