import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

/**
 * SmoothScrollProvider
 * Uses pure native hardware-accelerated scrolling for direct 1:1 mouse wheel
 * and trackpad control—zero artificial inertia, zero behind-scrolling, zero lag.
 */
export default function SmoothScrollProvider({ children }) {
  const location = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return <div className="smooth-scroll-wrapper">{children}</div>;
}
