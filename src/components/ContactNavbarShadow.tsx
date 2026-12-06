'use client';

import { useEffect } from 'react';

export default function ContactNavbarShadow() {
  useEffect(() => {
    const el = document.getElementById('contactNavbar');
    const onScroll = () => {
      if (el)
        el.style.boxShadow =
          window.scrollY > 18 ? '0 8px 28px rgba(15,23,42,.10)' : '0 4px 18px rgba(15,23,42,.06)';
    };
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return null;
}
