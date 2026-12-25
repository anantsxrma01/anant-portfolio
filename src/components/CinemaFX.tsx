import React, { useEffect, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useScroll,
  useSpring,
} from 'framer-motion';

/**
 * Luxury cinema opening curtain — 1.05s gold hairline draw + velvet split reveal.
 */
export const IntroCurtain: React.FC = () => {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = window.setTimeout(() => setVisible(false), 1150);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          aria-hidden="true"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.45, delay: 0.2 } }}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 200,
            pointerEvents: 'none',
            display: 'flex',
            flexDirection: 'column',
          }}
        >
          {/* Top curtain panel */}
          <motion.div
            initial={{ y: '0%' }}
            exit={{ y: '-100%' }}
            transition={{ duration: 0.72, ease: [0.76, 0, 0.24, 1] }}
            style={{
              flex: 1,
              background: '#050506',
              display: 'flex',
              alignItems: 'flex-end',
              justifyContent: 'center',
              paddingBottom: 18,
            }}
          >
            <motion.span
              initial={{ opacity: 0, letterSpacing: '0.52em', y: 12 }}
              animate={{ opacity: 1, letterSpacing: '0.32em', y: 0 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              style={{
                fontFamily: 'var(--font-serif)',
                fontSize: 'clamp(16px, 2.2vw, 24px)',
                fontWeight: 700,
                color: '#e5c98f',
              }}
            >
              ANANT SHARMA
            </motion.span>
          </motion.div>

          {/* Expanding antique-gold hairline across seam */}
          <motion.div
            initial={{ scaleX: 0, opacity: 0.9 }}
            animate={{ scaleX: 1, opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.78, ease: [0.16, 1, 0.3, 1] }}
            style={{
              height: 1,
              background:
                'linear-gradient(90deg, transparent 0%, #c9a25e 30%, #f3ede2 50%, #c9a25e 70%, transparent 100%)',
              transformOrigin: 'center',
            }}
          />

          {/* Bottom curtain panel */}
          <motion.div
            initial={{ y: '0%' }}
            exit={{ y: '100%' }}
            transition={{ duration: 0.72, ease: [0.76, 0, 0.24, 1] }}
            style={{
              flex: 1,
              background: '#050506',
              display: 'flex',
              alignItems: 'flex-start',
              justifyContent: 'center',
              paddingTop: 18,
            }}
          >
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.58 }}
              transition={{ delay: 0.25, duration: 0.5 }}
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: 10,
                letterSpacing: '0.28em',
                color: '#c9a25e',
                textTransform: 'uppercase',
              }}
            >
              AI-POWERED BUILDER
            </motion.span>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

/**
 * Razor-thin brass scroll progress indicator fixed along the top edge.
 */
export const ScrollProgressBar: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        height: 2,
        background: 'linear-gradient(90deg, #8b1e24 0%, #c9a25e 52%, #f3ede2 100%)',
        transformOrigin: '0% 50%',
        scaleX,
        zIndex: 120,
        pointerEvents: 'none',
        boxShadow: '0 0 12px rgba(201, 162, 94, 0.55)',
      }}
    />
  );
};

/**
 * Ambient mouse-following warm chiaroscuro spotlight across obsidian surfaces.
 */
export const CursorSpotlight: React.FC = () => {
  const mx = useMotionValue(-600);
  const my = useMotionValue(-600);
  const sx = useSpring(mx, { stiffness: 120, damping: 24, mass: 0.4 });
  const sy = useSpring(my, { stiffness: 120, damping: 24, mass: 0.4 });

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      mx.set(e.clientX - 240);
      my.set(e.clientY - 240);
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, [mx, my]);

  return (
    <motion.div
      aria-hidden="true"
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: 480,
        height: 480,
        x: sx,
        y: sy,
        borderRadius: '9999px',
        background:
          'radial-gradient(circle, rgba(201, 162, 94, 0.085) 0%, rgba(139, 30, 36, 0.03) 38%, rgba(5, 5, 6, 0) 70%)',
        pointerEvents: 'none',
        zIndex: 4,
      }}
    />
  );
};

/**
 * Subtle drifting golden dust motes rising gently in the Hero spotlight.
 */
const MOTES = Array.from({ length: 18 }, (_, i) => ({
  id: i,
  left: `${8 + ((i * 17) % 84)}%`,
  top: `${16 + ((i * 23) % 76)}%`,
  size: i % 3 === 0 ? 3 : 2,
  delay: (i * 0.42) % 4,
  dur: 6 + (i % 5) * 1.6,
}));

export const AmbientEmbers: React.FC = () => (
  <div
    aria-hidden="true"
    style={{ position: 'absolute', inset: 0, pointerEvents: 'none', overflow: 'hidden', zIndex: 14 }}
  >
    {MOTES.map((m) => (
      <motion.span
        key={m.id}
        initial={{ opacity: 0, y: 18 }}
        animate={{
          opacity: [0, 0.55, 0],
          y: [-10, -78],
          x: [0, m.id % 2 === 0 ? 14 : -14],
        }}
        transition={{
          duration: m.dur,
          delay: m.delay,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        style={{
          position: 'absolute',
          left: m.left,
          top: m.top,
          width: m.size,
          height: m.size,
          borderRadius: '9999px',
          background: '#e5c98f',
          boxShadow: '0 0 8px rgba(229, 201, 143, 0.8)',
        }}
      />
    ))}
  </div>
);

/**
 * Editorial masked line reveal — observes the stationary outer box so Framer Motion's
 * IntersectionObserver ALWAYS triggers cleanly even while the inner line slides up from 108%.
 */
export const RevealLine: React.FC<{
  children: React.ReactNode;
  delay?: number;
  className?: string;
  style?: React.CSSProperties;
}> = ({ children, delay = 0, className = '', style }) => (
  <motion.span
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true, amount: 0.1 }}
    style={{ display: 'block', overflow: 'hidden', paddingBottom: '0.08em' }}
  >
    <motion.span
      className={className}
      variants={{
        hidden: { y: '108%', opacity: 0 },
        visible: {
          y: '0%',
          opacity: 1,
          transition: { duration: 0.82, delay, ease: [0.16, 1, 0.3, 1] },
        },
      }}
      style={{ display: 'block', ...style }}
    >
      {children}
    </motion.span>
  </motion.span>
);

/**
 * Scroll-triggered antique-gold hairline rule divider.
 */
export const GoldRule: React.FC<{ style?: React.CSSProperties }> = ({ style }) => (
  <motion.div
    aria-hidden="true"
    initial={{ scaleX: 0, opacity: 0 }}
    whileInView={{ scaleX: 1, opacity: 1 }}
    viewport={{ once: true, amount: 0.8 }}
    transition={{ duration: 1.0, ease: [0.16, 1, 0.3, 1] }}
    style={{
      height: 1,
      background:
        'linear-gradient(90deg, rgba(201,162,94,0) 0%, rgba(201,162,94,0.5) 50%, rgba(201,162,94,0) 100%)',
      transformOrigin: 'center',
      ...style,
    }}
  />
);
