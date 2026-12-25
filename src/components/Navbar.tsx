import React, { useEffect, useState } from 'react';
import { PORTFOLIO } from '../data/portfolio';

const NAV_LINKS = [
  { id: 'about', label: 'About' },
  { id: 'work', label: 'Work' },
  { id: 'experience', label: 'Record' },
  { id: 'contact', label: 'Contact' },
];

export const Navbar: React.FC = () => {
  const [active, setActive] = useState<string>('hero');

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      const vh = window.innerHeight;
      const mid = y + vh * 0.42;

      for (const id of ['contact', 'experience', 'work', 'about']) {
        const el = document.getElementById(id);
        if (el && mid >= el.offsetTop) {
          setActive(id);
          return;
        }
      }
      setActive('hero');
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollTo = (id: string) => {
    if (id === 'hero') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <header
      style={{
        position: 'fixed',
        top: 18,
        left: 0,
        right: 0,
        zIndex: 70,
        display: 'flex',
        justifyContent: 'center',
        pointerEvents: 'none',
        padding: '0 16px',
      }}
    >
      <nav
        aria-label="Primary navigation"
        style={{
          pointerEvents: 'auto',
          display: 'inline-flex',
          alignItems: 'center',
          gap: 4,
          padding: '6px 8px',
          borderRadius: 9999,
          background: 'rgba(10, 9, 12, 0.78)',
          backdropFilter: 'blur(18px)',
          WebkitBackdropFilter: 'blur(18px)',
          border: '1px solid rgba(201, 162, 94, 0.28)',
          boxShadow: '0 14px 36px rgba(0, 0, 0, 0.58)',
        }}
      >
        <button
          type="button"
          onClick={() => scrollTo('hero')}
          aria-label="Back to top"
          style={{
            width: 30,
            height: 30,
            borderRadius: 9999,
            border: '1px solid rgba(201, 162, 94, 0.55)',
            cursor: 'pointer',
            display: 'grid',
            placeItems: 'center',
            background: 'linear-gradient(135deg, #c9a25e 0%, #9b773b 100%)',
            color: '#050506',
            fontFamily: 'var(--font-serif)',
            fontSize: 11,
            fontWeight: 900,
            letterSpacing: '0.02em',
            marginRight: 4,
          }}
        >
          {PORTFOLIO.initials}
        </button>

        {NAV_LINKS.map((link) => {
          const isCurrent = active === link.id;
          return (
            <button
              key={link.id}
              type="button"
              onClick={() => scrollTo(link.id)}
              style={{
                border: 'none',
                background: isCurrent ? 'rgba(201, 162, 94, 0.16)' : 'transparent',
                color: isCurrent ? '#e5c98f' : 'rgba(243, 237, 226, 0.72)',
                padding: '6px 13px',
                borderRadius: 9999,
                fontFamily: 'var(--font-mono)',
                fontSize: 11,
                fontWeight: isCurrent ? 600 : 500,
                letterSpacing: '0.06em',
                textTransform: 'uppercase',
                cursor: 'pointer',
                transition: 'all 0.22s ease',
              }}
            >
              {link.label}
            </button>
          );
        })}
      </nav>
    </header>
  );
};
