import React, { useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

interface TiltCardProps {
  children: React.ReactNode;
  onClick: () => void;
  baseRotation: number;
  offsetY: number;
  delay?: number;
}

/**
 * Tactile 3D perspective tilt card with moving warm-gold specular highlight sheen.
 */
export const TiltCard: React.FC<TiltCardProps> = ({
  children,
  onClick,
  baseRotation,
  offsetY,
  delay = 0,
}) => {
  const ref = useRef<HTMLButtonElement>(null);
  const [hovered, setHovered] = useState(false);

  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const spx = useSpring(px, { stiffness: 220, damping: 24 });
  const spy = useSpring(py, { stiffness: 220, damping: 24 });

  const rotateY = useTransform(spx, [0, 1], [-8, 8]);
  const rotateX = useTransform(spy, [0, 1], [7, -7]);
  const glowX = useTransform(spx, [0, 1], ['0%', '100%']);
  const glowY = useTransform(spy, [0, 1], ['0%', '100%']);

  const handleMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    px.set(Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width)));
    py.set(Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height)));
  };

  const handleLeave = () => {
    setHovered(false);
    px.set(0.5);
    py.set(0.5);
  };

  return (
    <div style={{ perspective: 950 }}>
      <motion.button
        ref={ref}
        type="button"
        onClick={onClick}
        onPointerEnter={() => setHovered(true)}
        onPointerMove={handleMove}
        onPointerLeave={handleLeave}
        initial={{ opacity: 0, y: 44, rotate: baseRotation }}
        whileInView={{ opacity: 1, y: offsetY, rotate: baseRotation }}
        viewport={{ once: true, amount: 0.2 }}
        whileHover={{ y: offsetY - 12, rotate: 0, scale: 1.03 }}
        transition={{
          opacity: { duration: 0.65, delay, ease: [0.16, 1, 0.3, 1] },
          y: { type: 'spring', stiffness: 220, damping: 22 },
          rotate: { type: 'spring', stiffness: 220, damping: 22 },
          scale: { type: 'spring', stiffness: 260, damping: 22 },
        }}
        style={{
          position: 'relative',
          width: '100%',
          textAlign: 'left',
          padding: '12px 12px 18px',
          borderRadius: 12,
          border: hovered
            ? '1px solid rgba(229, 201, 143, 0.58)'
            : '1px solid rgba(201, 162, 94, 0.24)',
          background: '#0e0d11',
          cursor: 'pointer',
          rotateX: hovered ? rotateX : 0,
          rotateY: hovered ? rotateY : 0,
          transformStyle: 'preserve-3d',
          overflow: 'hidden',
          boxShadow: hovered
            ? '0 32px 68px rgba(0, 0, 0, 0.8), 0 0 32px rgba(201, 162, 94, 0.12)'
            : '0 24px 54px rgba(0, 0, 0, 0.65)',
          transition: 'border-color 0.28s ease, box-shadow 0.28s ease',
        }}
      >
        {/* Dynamic gold cursor specular reflection */}
        <motion.div
          aria-hidden="true"
          style={{
            position: 'absolute',
            width: 240,
            height: 240,
            borderRadius: '9999px',
            left: glowX,
            top: glowY,
            x: '-50%',
            y: '-50%',
            pointerEvents: 'none',
            opacity: hovered ? 0.9 : 0,
            transition: 'opacity 0.28s ease',
            background:
              'radial-gradient(circle, rgba(229, 201, 143, 0.2) 0%, transparent 70%)',
          }}
        />
        <div style={{ position: 'relative', zIndex: 2 }}>{children}</div>
      </motion.button>
    </div>
  );
};
