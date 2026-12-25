import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

interface HalfFacePeekProps {
  sectionRef: React.RefObject<HTMLElement | null>;
  side: 'left' | 'right';
  photo: '/assets/anant-look-left.jpg' | '/assets/anant-look-right.jpg' | '/assets/anant-down.jpg';
  label?: string;
}

/**
 * Scroll-linked directional studio portrait peek.
 * Uses Anant's real 3/4 rim-lit black-suit photos so he literally gazes INWARD
 * toward the section content from the left or right edge.
 */
export const HalfFacePeek: React.FC<HalfFacePeekProps> = ({
  sectionRef,
  side,
  photo,
  label,
}) => {
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 88%', 'end 12%'],
  });

  const isRight = side === 'right';
  const x = useTransform(
    scrollYProgress,
    [0, 0.34, 0.68, 1],
    isRight ? ['42%', '0%', '0%', '38%'] : ['-42%', '0%', '0%', '-38%']
  );
  const y = useTransform(scrollYProgress, [0, 0.5, 1], ['6%', '0%', '-6%']);
  const opacity = useTransform(scrollYProgress, [0, 0.24, 0.76, 1], [0, 0.94, 0.94, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.94, 1.02, 0.97]);

  return (
    <motion.div
      aria-hidden="true"
      style={{
        position: 'absolute',
        top: isRight ? '50%' : '26%',
        [isRight ? 'right' : 'left']: 0,
        translateY: '-50%',
        x,
        y,
        opacity,
        scale,
        width: isRight ? 'clamp(220px, 34vw, 490px)' : 'clamp(200px, 27vw, 390px)',
        aspectRatio: '1080 / 1313',
        pointerEvents: 'none',
        zIndex: 6,
        overflow: 'hidden',
      }}
    >
      <div
        style={{
          position: 'relative',
          width: '100%',
          height: '100%',
          maskImage: isRight
            ? 'linear-gradient(270deg, rgba(0,0,0,1) 0%, rgba(0,0,0,0.92) 56%, rgba(0,0,0,0) 100%)'
            : 'linear-gradient(90deg, rgba(0,0,0,1) 0%, rgba(0,0,0,0.92) 56%, rgba(0,0,0,0) 100%)',
          WebkitMaskImage: isRight
            ? 'linear-gradient(270deg, rgba(0,0,0,1) 0%, rgba(0,0,0,0.92) 56%, rgba(0,0,0,0) 100%)'
            : 'linear-gradient(90deg, rgba(0,0,0,1) 0%, rgba(0,0,0,0.92) 56%, rgba(0,0,0,0) 100%)',
        }}
      >
        <img
          src={photo}
          alt=""
          draggable={false}
          style={{
            position: 'absolute',
            top: 0,
            [isRight ? 'right' : 'left']: '-34%',
            width: '134%',
            height: '100%',
            objectFit: 'cover',
            objectPosition: 'center top',
            mixBlendMode: 'lighten',
          }}
        />
        {/* Smooth top & bottom obsidian dissolve */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'linear-gradient(180deg, #050506 0%, rgba(5,5,6,0) 14%, rgba(5,5,6,0) 78%, #050506 100%)',
          }}
        />
      </div>

      {label && (
        <div
          style={{
            position: 'absolute',
            bottom: '10%',
            [isRight ? 'right' : 'left']: 12,
            fontFamily: 'var(--font-mono)',
            fontSize: 9,
            letterSpacing: '0.24em',
            color: 'rgba(201, 162, 94, 0.44)',
            textTransform: 'uppercase',
            writingMode: 'vertical-rl',
          }}
        >
          {label}
        </div>
      )}
    </motion.div>
  );
};
