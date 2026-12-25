import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

interface FlightPathProps {
  containerRef: React.RefObject<HTMLElement | null>;
}

const PATH_D =
  'M 720 80 C 860 280, 820 460, 710 620 C 600 780, 680 960, 770 1160 C 850 1340, 760 1580, 620 1760 C 560 1840, 520 1920, 500 1980';

/**
 * Masked antique-gold dashed thread behind the Record/Experience timeline,
 * paired with a rotating brass crosshair waypoint riding the scroll curve.
 */
export const FlightPath: React.FC<FlightPathProps> = ({ containerRef }) => {
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 75%', 'end 65%'],
  });

  const pathLength = useTransform(scrollYProgress, [0, 1], [0.02, 1]);
  const markerY = useTransform(scrollYProgress, [0, 1], [80, 1940]);
  const markerX = useTransform(scrollYProgress, [0, 0.25, 0.5, 0.75, 1], [720, 710, 770, 680, 500]);
  const markerRotate = useTransform(scrollYProgress, [0, 1], [0, 270]);

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1000 2050"
      preserveAspectRatio="none"
      style={{
        position: 'absolute',
        inset: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex: 1,
        overflow: 'hidden',
      }}
    >
      <defs>
        <mask id="gold-thread-mask" maskUnits="userSpaceOnUse">
          <rect x="0" y="0" width="1000" height="2050" fill="black" />
          <motion.path
            d={PATH_D}
            fill="none"
            stroke="white"
            strokeWidth="26"
            strokeLinecap="round"
            style={{ pathLength }}
          />
        </mask>
      </defs>

      <path
        d={PATH_D}
        fill="none"
        stroke="rgba(201, 162, 94, 0.14)"
        strokeWidth="1.6"
        strokeDasharray="6 11"
        vectorEffect="non-scaling-stroke"
      />
      <path
        d={PATH_D}
        fill="none"
        stroke="rgba(229, 201, 143, 0.62)"
        strokeWidth="2"
        strokeDasharray="6 11"
        vectorEffect="non-scaling-stroke"
        mask="url(#gold-thread-mask)"
      />

      {/* Brass crosshair marker riding scroll curve */}
      <motion.g style={{ x: markerX, y: markerY, rotate: markerRotate, opacity: pathLength }}>
        <circle r="13" fill="rgba(5,5,6,0.9)" stroke="#c9a25e" strokeWidth="1.8" />
        <line x1="-20" y1="0" x2="20" y2="0" stroke="#e5c98f" strokeWidth="1.4" />
        <line x1="0" y1="-20" x2="0" y2="20" stroke="#e5c98f" strokeWidth="1.4" />
        <circle r="2.6" fill="#8b1e24" />
      </motion.g>
    </svg>
  );
};
