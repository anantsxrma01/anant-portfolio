import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

type Pose = 'seated' | 'falling' | 'landing';

/**
 * Signature "Wait till I leave the chair" scroll-linked character choreography.
 * Single deterministic scroll progress source (window.scrollY / maxScroll) drives:
 *   - Discrete `pose` state ('seated' | 'falling' | 'landing') -> ZERO ghosting ever!
 *   - Smooth spring-interpolated x / y / rotate / scale path across all 5 sections.
 */
export const CharacterJourney: React.FC = () => {
  const progress = useMotionValue(0);
  const smooth = useSpring(progress, {
    stiffness: 110,
    damping: 24,
    mass: 0.4,
  });

  const [pose, setPose] = useState<Pose>('seated');
  const [viewportW, setViewportW] = useState(
    typeof window !== 'undefined' ? window.innerWidth : 1440
  );

  useEffect(() => {
    const update = () => {
      const y = window.scrollY;
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      const p = Math.max(0, Math.min(1, y / maxScroll));
      progress.set(p);

      // Deterministic single active pose — impossible for two poses to stack!
      if (p < 0.032) {
        setPose('seated');
      } else if (p < 0.895) {
        setPose('falling');
      } else {
        setPose('landing');
      }
    };

    const onResize = () => {
      setViewportW(window.innerWidth);
      update();
    };

    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', onResize);
    };
  }, [progress]);

  const isCompact = viewportW < 1100;

  // Carefully tuned X/Y choreography so character frames text without colliding
  const keyframes = [0.0, 0.032, 0.16, 0.34, 0.52, 0.67, 0.81, 0.92, 1.0];

  const xStops = isCompact
    ? ['0vw', '0vw', '39vw', '40vw', '36vw', '-35vw', '34vw', '21vw', '21vw']
    : ['0vw', '0vw', '33vw', '36vw', '30vw', '-27vw', '25vw', '19vw', '19vw'];

  const yStops = isCompact
    ? ['6vh', '0vh', '4vh', '-26vh', '6vh', '4vh', '6vh', '7vh', '7vh']
    : ['6vh', '0vh', '2vh', '-12vh', '4vh', '6vh', '6vh', '8vh', '8vh'];

  const x = useTransform(smooth, keyframes, xStops);
  const y = useTransform(smooth, keyframes, yStops);

  // Upside-down flip occurs cleanly mid-Experience (0.63 -> 0.72), upright for landing!
  const rotate = useTransform(
    smooth,
    [0.0, 0.032, 0.12, 0.24, 0.36, 0.52, 0.63, 0.7, 0.8, 0.895, 1.0],
    [0, 0, -14, -6, 6, -8, -148, -172, -12, 0, 0]
  );

  const scale = useTransform(
    smooth,
    [0.0, 0.032, 0.14, 0.34, 0.52, 0.67, 0.81, 0.92, 1.0],
    isCompact
      ? [0.95, 0.86, 0.48, 0.38, 0.44, 0.44, 0.44, 0.82, 0.82]
      : [0.98, 0.9, 0.7, 0.6, 0.66, 0.68, 0.68, 1.02, 1.02]
  );

  return (
    <div
      aria-hidden="true"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 30,
        pointerEvents: 'none',
        overflow: 'hidden',
        display: 'grid',
        placeItems: 'center',
      }}
    >
      <motion.div
        style={{
          position: 'relative',
          x,
          y,
          rotate,
          scale,
          willChange: 'transform',
        }}
        className="hero-anchor-size"
      >
        <div
          style={{
            position: 'relative',
            width: '100%',
            aspectRatio: '558 / 953',
            transformOrigin: 'center center',
          }}
        >
          {/* Pose 1: Seated in Hero executive chair */}
          {pose === 'seated' && (
            <img
              src="/assets/char-seated.png"
              alt=""
              draggable={false}
              style={{
                position: 'absolute',
                inset: 0,
                width: '100%',
                height: '100%',
                objectFit: 'contain',
                filter: 'drop-shadow(0 18px 28px rgba(15, 23, 42, 0.14))',
                transform: 'translateY(-3%) scale(0.96)',
                transformOrigin: 'center 52%',
              }}
            />
          )}

          {/* Pose 2: Mid-air Falling / Gliding / Flipping */}
          {pose === 'falling' && (
            <img
              src="/assets/char-falling.png"
              alt=""
              draggable={false}
              style={{
                position: 'absolute',
                left: '-18%',
                top: '2%',
                width: '136%',
                height: '96%',
                objectFit: 'contain',
                filter: 'drop-shadow(0 20px 30px rgba(15, 23, 42, 0.16))',
              }}
            />
          )}

          {/* Pose 3: Heroic Superhero Three-Point Crouch Landing */}
          {pose === 'landing' && (
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: -18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ type: 'spring', stiffness: 260, damping: 24 }}
              style={{
                position: 'absolute',
                left: '-38%',
                top: '12%',
                width: '176%',
                height: '82%',
              }}
            >
              {/* Subtle pulsing impact ember ripple */}
              <div
                className="ember-pulse"
                style={{
                  position: 'absolute',
                  left: '10%',
                  right: '14%',
                  bottom: '-2%',
                  height: 36,
                  borderRadius: '9999px',
                  background:
                    'radial-gradient(ellipse at center, rgba(249, 115, 22, 0.58) 0%, rgba(220, 38, 38, 0.35) 38%, rgba(220, 38, 38, 0) 75%)',
                  filter: 'blur(10px)',
                }}
              />
              <img
                src="/assets/char-landing.png"
                alt=""
                draggable={false}
                style={{
                  position: 'relative',
                  width: '100%',
                  height: '100%',
                  objectFit: 'contain',
                  filter: 'drop-shadow(0 24px 36px rgba(0, 0, 0, 0.62))',
                }}
              />
            </motion.div>
          )}
        </div>
      </motion.div>
    </div>
  );
};
