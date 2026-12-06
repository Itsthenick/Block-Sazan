'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

/** Navbar "scrolled" state + .reveal fade-in, same behaviour as the legacy inline script. */
export default function ScrollEffects() {
  const pathname = usePathname();

  useEffect(() => {
    const navbar = document.querySelector('.navbar');

    const revealOnScroll = () => {
      document.querySelectorAll('.reveal').forEach((item) => {
        if (item.getBoundingClientRect().top < window.innerHeight - 100) {
          item.classList.add('active');
        }
      });
    };

    const onScroll = () => {
      if (window.scrollY > 50) navbar?.classList.add('scrolled');
      else navbar?.classList.remove('scrolled');
      revealOnScroll();
    };

    revealOnScroll();
    onScroll();
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, [pathname]);

  return null;
}
