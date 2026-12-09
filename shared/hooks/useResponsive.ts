import { useState } from 'react';

export default function useResponsive() {
  const [width, setWidth] = useState(window.innerWidth);

  window.addEventListener('resize', () => setWidth(window.innerWidth));

  return {
    width,
    xs: width < 640,
    sm: width > 640,
    lg: width > 1024,
  };
}
