'use client';

import { useEffect, useState } from 'react';

export default function useResponsive() {
  const [width, setWidth] = useState(0);

  useEffect(() => {
    const update = () => setWidth(window.innerWidth);
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, []);

  return {
    width,
    xs: width > 0 && width < 640,
    sm: width >= 640,
    lg: width >= 1024,
  };
}