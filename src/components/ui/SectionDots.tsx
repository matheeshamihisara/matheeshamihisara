import { useEffect, useState } from 'react';
import { navLinks } from '@/data/content';

/**
 * Right-edge vertical dot navigation inspired by editorial landing layouts.
 * Hidden on smaller viewports so content stays uncluttered.
 */
export function SectionDots() {
  const [active, setActive] = useState('home');

  useEffect(() => {
    const ids = navLinks.map((l) => l.href.replace('#', ''));
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { threshold: 0.3, rootMargin: '-15% 0px -35% 0px' }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, []);

  const scrollTo = (href: string) => {
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <nav
      aria-label="Section indicators"
      className="fixed right-5 top-1/2 -translate-y-1/2 z-40 hidden xl:flex flex-col items-center gap-4"
    >
      {navLinks.map((link) => {
        const id = link.href.replace('#', '');
        const isActive = active === id;
        return (
          <button
            key={id}
            onClick={() => scrollTo(link.href)}
            aria-label={`Jump to ${link.label}`}
            title={link.label}
            className="group relative flex items-center justify-center w-6 h-6 focus:outline-none"
          >
            <span
              className={`block rounded-full transition-all duration-300 ${
                isActive
                  ? 'w-5 h-5 border border-brand-cream/85 bg-transparent flex items-center justify-center'
                  : 'w-2 h-2 bg-brand-cream/45 group-hover:bg-brand-gold'
              }`}
            >
              {isActive && <span className="block w-1.5 h-1.5 rounded-full bg-brand-gold" />}
            </span>
          </button>
        );
      })}
    </nav>
  );
}
