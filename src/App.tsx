import React, { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useScroll, useSpring, useTransform } from 'framer-motion';
import {
  ArrowDown,
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  BookOpen,
  Check,
  Code2,
  Cpu,
  Globe,
  Layers,
  Terminal,
  Zap,
} from 'lucide-react';
import { ExperienceItem, PORTFOLIO, ProjectItem } from './data/portfolio';
import { Navbar } from './components/Navbar';
import { HalfFacePeek } from './components/AvatarSidePeeks';
import { ProjectArtwork } from './components/ProjectArtwork';
import { ProjectModal } from './components/ProjectModal';
import { FlightPath } from './components/FlightPath';
import { TiltCard } from './components/TiltCard';
import {
  AmbientEmbers,
  CursorSpotlight,
  GoldRule,
  IntroCurtain,
  RevealLine,
  ScrollProgressBar,
} from './components/CinemaFX';

const BadgeGlyph: React.FC<{ glyph: ExperienceItem['badges'][number]['glyph'] }> = ({ glyph }) => {
  const props = { size: 17, strokeWidth: 1.9 };
  switch (glyph) {
    case 'cpu':
      return <Cpu {...props} />;
    case 'terminal':
      return <Terminal {...props} />;
    case 'zap':
      return <Zap {...props} />;
    case 'layers':
      return <Layers {...props} />;
    case 'globe':
      return <Globe {...props} />;
    case 'book':
      return <BookOpen {...props} />;
    default:
      return <Code2 {...props} />;
  }
};

const HERO_LETTERS = PORTFOLIO.heroName.split('');
const asset = (file: string) => `${import.meta.env.BASE_URL}assets/${file}`;

export function App() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const heroRef = useRef<HTMLElement>(null);
  const aboutRef = useRef<HTMLElement>(null);
  const workRef = useRef<HTMLElement>(null);
  const expRef = useRef<HTMLElement>(null);
  const revealRef = useRef<HTMLElement>(null);
  const contactRef = useRef<HTMLElement>(null);

  // Subtle mouse parallax for the engraved Godfather 1911 centerpiece
  const gunMouseX = useMotionValue(0);
  const gunMouseY = useMotionValue(0);
  const gunParallaxX = useSpring(gunMouseX, { stiffness: 90, damping: 20 });
  const gunParallaxY = useSpring(gunMouseY, { stiffness: 90, damping: 20 });

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      const nx = e.clientX / window.innerWidth - 0.5;
      const ny = e.clientY / window.innerHeight - 0.5;
      gunMouseX.set(nx * 24);
      gunMouseY.set(ny * 14);
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, [gunMouseX, gunMouseY]);

  // Hero scroll parallax: real back portrait pushes in while X-Ray ANANT glides upward
  const { scrollYProgress: heroP } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const backY = useTransform(heroP, [0, 1], ['0%', '14%']);
  const backScale = useTransform(heroP, [0, 1], [1, 1.09]);
  const heroTextY = useTransform(heroP, [0, 1], ['0%', '-20%']);
  const heroTextScale = useTransform(heroP, [0, 1], [1, 1.06]);

  // Pre-end FULL CENTERED AVATAR FACE: dramatic "looks down -> looks straight at YOU!" gaze morph!
  const { scrollYProgress: revealP } = useScroll({
    target: revealRef,
    offset: ['start 86%', 'end 35%'],
  });
  const faceScale = useTransform(revealP, [0, 0.55, 1], [0.86, 1.0, 1.05]);
  const faceContainerOpacity = useTransform(revealP, [0, 0.25, 0.88, 1], [0.08, 1, 1, 0.45]);
  const lookDownOpacity = useTransform(revealP, [0, 0.34, 0.52], [1, 1, 0]);
  const lookUpOpacity = useTransform(revealP, [0.36, 0.56], [0, 1]);
  const spotSize = useTransform(revealP, [0, 0.55], [160, 440]);

  // Finale engraved Godfather 1911 recoil & settle entrance
  const { scrollYProgress: contactP } = useScroll({
    target: contactRef,
    offset: ['start 92%', 'end end'],
  });
  const gunRotate = useTransform(contactP, [0, 0.65, 1], [-8, -1.5, -1.5]);
  const gunScale = useTransform(contactP, [0, 0.65, 1], [0.82, 1.0, 1.0]);
  const gunSlideX = useTransform(contactP, [0, 0.6, 1], [-36, 0, 0]);
  const gunOpacity = useTransform(contactP, [0, 0.28, 1], [0.15, 1, 1]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PORTFOLIO.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2400);
    } catch {
      window.location.href = `mailto:${PORTFOLIO.email}`;
    }
  };

  return (
    <div style={{ position: 'relative', minHeight: '100vh', background: '#050506', overflowX: 'clip' }}>
      {/* Luxury opening title curtain */}
      <IntroCurtain />

      {/* Fixed brass scroll progress hairline */}
      <ScrollProgressBar />

      {/* Mouse-tracking warm chiaroscuro spotlight */}
      <CursorSpotlight />

      {/* Subtle 35mm film grain overlay */}
      <div className="film-grain" aria-hidden="true" />

      {/* Obsidian & brass floating pill nav */}
      <Navbar />

      {/* Dark Godfather Case-Study Modal */}
      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />

      {/* =================================================================== */}
      {/* 1. HERO — REAL Back Photo + Dual-Layer Staggered X-Ray "ANANT"      */}
      {/* =================================================================== */}
      <section
        id="hero"
        ref={heroRef}
        style={{
          position: 'relative',
          minHeight: '100vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          overflow: 'hidden',
          background:
            'radial-gradient(ellipse at 50% 42%, #1d1610 0%, #0b0908 42%, #050506 82%)',
        }}
      >
        {/* Warm blurred overhead spotlight cone */}
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            top: '-16%',
            left: '50%',
            transform: 'translateX(-50%)',
            width: '76vw',
            height: '86vh',
            background:
              'radial-gradient(ellipse at 50% 24%, rgba(201, 162, 94, 0.16) 0%, rgba(201, 162, 94, 0.05) 40%, rgba(5, 5, 6, 0) 70%)',
            filter: 'blur(46px)',
            pointerEvents: 'none',
          }}
        />

        {/* Subtle golden dust motes floating through spotlight */}
        <AmbientEmbers />

        {/* Subtle editorial brass hairline frame */}
        <motion.div
          aria-hidden="true"
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.1, delay: 0.7, ease: [0.16, 1, 0.3, 1] }}
          style={{
            position: 'absolute',
            inset: 'clamp(16px, 2.8vw, 36px)',
            border: '1px solid rgba(201, 162, 94, 0.12)',
            pointerEvents: 'none',
            zIndex: 5,
          }}
        />

        {/* LAYER 1 (BEHIND REAL BACK PHOTO): Solid bold staggered "ANANT" */}
        <motion.div
          style={{
            position: 'absolute',
            inset: 0,
            zIndex: 10,
            display: 'grid',
            placeItems: 'center',
            pointerEvents: 'none',
            y: heroTextY,
            scale: heroTextScale,
            padding: '0 2vw',
          }}
        >
          <h1
            className="xray-display xray-solid"
            style={{
              margin: 0,
              fontSize: 'clamp(74px, 19vw, 286px)',
              whiteSpace: 'nowrap',
              transform: 'translateY(-4vh)',
              display: 'inline-flex',
            }}
          >
            {HERO_LETTERS.map((ch, i) => (
              <motion.span
                key={`solid-${i}`}
                initial={{ y: 70, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{
                  duration: 0.95,
                  delay: 0.78 + i * 0.065,
                  ease: [0.16, 1, 0.3, 1],
                }}
                style={{ display: 'inline-block' }}
              >
                {ch}
              </motion.span>
            ))}
          </h1>
        </motion.div>

        {/* LAYER 2 (MIDDLE): Anant's REAL rim-lit back-side black suit portrait */}
        <motion.div
          initial={{ opacity: 0, scale: 1.07, y: 26 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1.15, delay: 0.65, ease: [0.16, 1, 0.3, 1] }}
          style={{
            position: 'absolute',
            bottom: '-2vh',
            left: '50%',
            x: '-50%',
            zIndex: 20,
            width: 'clamp(340px, 46vw, 660px)',
            pointerEvents: 'none',
            y: backY,
            scale: backScale,
            transformOrigin: 'center bottom',
          }}
        >
          <div
            style={{
              position: 'relative',
              width: '100%',
              maskImage:
                'linear-gradient(180deg, #000 0%, #000 76%, transparent 100%), linear-gradient(90deg, transparent 0%, #000 7%, #000 93%, transparent 100%)',
              maskComposite: 'intersect',
              WebkitMaskImage:
                'linear-gradient(180deg, #000 0%, #000 76%, transparent 100%), linear-gradient(90deg, transparent 0%, #000 7%, #000 93%, transparent 100%)',
              WebkitMaskComposite: 'source-in',
            }}
          >
            <img
              src={asset('anant-back-cut.png')}
              alt="Anant Sharma back portrait"
              draggable={false}
              style={{
                width: '100%',
                height: 'auto',
                display: 'block',
                filter: 'drop-shadow(0 30px 64px rgba(0, 0, 0, 0.92))',
              }}
            />
          </div>
        </motion.div>

        {/* LAYER 3 (IN FRONT): Exact same "ANANT" in HOLLOW X-RAY wireframe!
            Outside his back: seamlessly matches solid Layer 1 (SOLID BOLD).
            Directly over his real hair & black suit: solid Layer 1 hides behind him,
            revealing crisp glowing X-RAY wireframe outline! */}
        <motion.div
          aria-hidden="true"
          style={{
            position: 'absolute',
            inset: 0,
            zIndex: 30,
            display: 'grid',
            placeItems: 'center',
            pointerEvents: 'none',
            y: heroTextY,
            scale: heroTextScale,
            padding: '0 2vw',
          }}
        >
          <span
            className="xray-display xray-outline"
            style={{
              fontSize: 'clamp(74px, 19vw, 286px)',
              whiteSpace: 'nowrap',
              transform: 'translateY(-4vh)',
              display: 'inline-flex',
            }}
          >
            {HERO_LETTERS.map((ch, i) => (
              <motion.span
                key={`xray-${i}`}
                initial={{ y: 70, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{
                  duration: 0.95,
                  delay: 0.78 + i * 0.065,
                  ease: [0.16, 1, 0.3, 1],
                }}
                style={{ display: 'inline-block' }}
              >
                {ch}
              </motion.span>
            ))}
          </span>
        </motion.div>

        {/* Bottom-left role badge */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.25, duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
          style={{
            position: 'absolute',
            left: 'clamp(28px, 4.5vw, 60px)',
            bottom: 'clamp(24px, 4.2vh, 48px)',
            zIndex: 40,
            display: 'flex',
            flexDirection: 'column',
            gap: 5,
          }}
        >
          <span
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: 11,
              fontWeight: 600,
              letterSpacing: '0.14em',
              color: '#c9a25e',
            }}
          >
            {PORTFOLIO.roleBadge}
          </span>
          <span
            style={{
              fontFamily: 'Playfair Display, Georgia, serif',
              fontStyle: 'italic',
              fontSize: 13,
              color: 'rgba(243, 237, 226, 0.62)',
            }}
          >
            {PORTFOLIO.godfatherQuote}
          </span>
        </motion.div>

        {/* Bottom-right Scroll cue */}
        <motion.button
          type="button"
          onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.35, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          whileHover={{ scale: 1.05, borderColor: 'rgba(229, 201, 143, 0.8)' }}
          style={{
            position: 'absolute',
            right: 'clamp(28px, 4.5vw, 60px)',
            bottom: 'clamp(24px, 4.2vh, 48px)',
            zIndex: 40,
            display: 'inline-flex',
            alignItems: 'center',
            gap: 7,
            border: '1px solid rgba(201, 162, 94, 0.42)',
            background: 'rgba(10, 9, 12, 0.72)',
            backdropFilter: 'blur(8px)',
            padding: '8px 14px',
            borderRadius: 999,
            fontFamily: 'var(--font-mono)',
            fontSize: 11,
            fontWeight: 500,
            letterSpacing: '0.08em',
            color: '#e5c98f',
            cursor: 'pointer',
          }}
        >
          Scroll <ArrowDown size={13} className="gentle-bounce" />
        </motion.button>
      </section>

      <GoldRule style={{ margin: '0 8vw' }} />

      {/* =================================================================== */}
      {/* 2. ABOUT — Capo of Code + HALF FACE LOOKING LEFT (RIGHT EDGE)       */}
      {/* =================================================================== */}
      <section
        id="about"
        ref={aboutRef}
        style={{
          position: 'relative',
          minHeight: '100vh',
          display: 'flex',
          alignItems: 'center',
          padding: '130px clamp(24px, 7vw, 108px)',
          overflow: 'hidden',
          background: 'linear-gradient(180deg, #050506 0%, #09080a 50%, #050506 100%)',
        }}
      >
        <HalfFacePeek
          sectionRef={aboutRef}
          side="right"
          photo={asset('anant-look-left.jpg')}
          label="ACT I · THE BUILDER"
        />

        <div style={{ position: 'relative', zIndex: 20, maxWidth: 660 }}>
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 10,
              fontFamily: 'var(--font-mono)',
              fontSize: 11,
              fontWeight: 600,
              letterSpacing: '0.2em',
              color: '#c9a25e',
              marginBottom: 20,
            }}
          >
            <span style={{ width: 28, height: 1, background: '#c9a25e' }} />
            {PORTFOLIO.aboutEyebrow}
          </motion.div>

          <h2
            className="section-heading"
            style={{ margin: '0 0 26px', fontSize: 'clamp(38px, 5.6vw, 72px)', color: '#f3ede2' }}
          >
            <RevealLine delay={0.05}>Built in shadow.</RevealLine>
            <RevealLine delay={0.16} style={{ color: '#e5c98f' }}>Shipped with AI.</RevealLine>
          </h2>

          <motion.p
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.72, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            style={{
              margin: '0 0 18px',
              fontSize: 'clamp(16px, 1.9vw, 21px)',
              lineHeight: 1.65,
              color: 'rgba(243, 237, 226, 0.8)',
              maxWidth: 590,
            }}
          >
            {PORTFOLIO.aboutBio}
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.7, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
            style={{
              margin: '0 0 36px',
              fontFamily: 'Playfair Display, Georgia, serif',
              fontStyle: 'italic',
              fontSize: 'clamp(18px, 2.2vw, 24px)',
              color: '#e5c98f',
            }}
          >
            “{PORTFOLIO.aboutTagline}”
          </motion.p>

          <motion.button
            type="button"
            whileHover={{ scale: 1.04, backgroundColor: 'rgba(201, 162, 94, 0.16)' }}
            whileTap={{ scale: 0.98 }}
            onClick={() => document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' })}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
              border: '1px solid rgba(201, 162, 94, 0.48)',
              background: 'rgba(201, 162, 94, 0.08)',
              color: '#f3ede2',
              fontFamily: 'var(--font-mono)',
              fontSize: 12,
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              cursor: 'pointer',
              padding: '11px 22px',
              borderRadius: 999,
            }}
          >
            {PORTFOLIO.aboutCta} <ArrowDown size={14} className="gentle-bounce" />
          </motion.button>
        </div>
      </section>

      <GoldRule style={{ margin: '0 8vw' }} />

      {/* =================================================================== */}
      {/* 3. SELECTED WORK — 3D Tilt Cards + HALF FACE LOOKING RIGHT (LEFT)   */}
      {/* =================================================================== */}
      <section
        id="work"
        ref={workRef}
        style={{
          position: 'relative',
          minHeight: '106vh',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          padding: '126px clamp(24px, 7vw, 108px)',
          overflow: 'hidden',
          background: 'linear-gradient(180deg, #050506 0%, #0b0a0c 55%, #050506 100%)',
        }}
      >
        <HalfFacePeek
          sectionRef={workRef}
          side="left"
          photo={asset('anant-look-right.jpg')}
          label="ACT II · THE WORK"
        />

        <div style={{ position: 'relative', zIndex: 20, maxWidth: 1140, width: '100%', margin: '0 auto' }}>
          <div
            style={{
              display: 'flex',
              alignItems: 'flex-end',
              justifyContent: 'space-between',
              gap: 24,
              flexWrap: 'wrap',
              marginBottom: 'clamp(42px, 6vw, 72px)',
            }}
          >
            <div>
              <div
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: 11,
                  letterSpacing: '0.2em',
                  color: '#c9a25e',
                  marginBottom: 12,
                }}
              >
                {PORTFOLIO.workEyebrow}
              </div>
              <h2
                className="section-heading"
                style={{ margin: 0, fontSize: 'clamp(40px, 5.8vw, 74px)', color: '#f3ede2' }}
              >
                <RevealLine>{PORTFOLIO.workTitle}</RevealLine>
              </h2>
            </div>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.65, delay: 0.14 }}
              style={{
                margin: 0,
                maxWidth: 300,
                fontSize: 15,
                lineHeight: 1.55,
                color: 'rgba(243, 237, 226, 0.64)',
              }}
            >
              {PORTFOLIO.workCaption}
            </motion.p>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(265px, 1fr))',
              gap: 'clamp(22px, 3vw, 34px)',
              alignItems: 'start',
            }}
          >
            {PORTFOLIO.projects.map((project, idx) => (
              <TiltCard
                key={project.id}
                onClick={() => setSelectedProject(project)}
                baseRotation={project.rotation}
                offsetY={project.offsetY}
                delay={idx * 0.08}
              >
                <div
                  style={{
                    width: '100%',
                    aspectRatio: '16 / 10.5',
                    borderRadius: 6,
                    overflow: 'hidden',
                    background: '#050506',
                    marginBottom: 14,
                    filter: 'contrast(1.06) saturate(0.84)',
                  }}
                >
                  <ProjectArtwork variant={project.artwork} />
                </div>

                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: 12,
                    padding: '0 4px',
                  }}
                >
                  <div>
                    <div
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: 10,
                        fontWeight: 600,
                        letterSpacing: '0.1em',
                        color: '#c9a25e',
                        marginBottom: 3,
                      }}
                    >
                      {project.category}
                    </div>
                    <div
                      style={{
                        fontFamily: 'var(--font-serif)',
                        fontSize: 21,
                        fontWeight: 700,
                        letterSpacing: '0.02em',
                        color: '#f3ede2',
                      }}
                    >
                      {project.title}
                    </div>
                  </div>

                  <span
                    aria-hidden="true"
                    style={{
                      width: 34,
                      height: 34,
                      borderRadius: 9999,
                      background: project.accentBg,
                      color: project.accentText,
                      display: 'grid',
                      placeItems: 'center',
                      flexShrink: 0,
                    }}
                  >
                    <ArrowRight size={16} strokeWidth={2.3} />
                  </span>
                </div>
              </TiltCard>
            ))}
          </div>
        </div>
      </section>

      <GoldRule style={{ margin: '0 8vw' }} />

      {/* =================================================================== */}
      {/* 4. THE RECORD (EXPERIENCE) — Gold Thread + LOOKING DOWN (RIGHT)     */}
      {/* =================================================================== */}
      <section
        id="experience"
        ref={expRef}
        style={{
          position: 'relative',
          padding: '130px clamp(24px, 7vw, 108px) 150px',
          overflow: 'hidden',
          background: 'linear-gradient(180deg, #050506 0%, #09080b 55%, #050506 100%)',
        }}
      >
        <FlightPath containerRef={expRef} />

        <HalfFacePeek
          sectionRef={expRef}
          side="right"
          photo={asset('anant-down.jpg')}
          label="ACT III · THE RECORD"
        />

        <div style={{ position: 'relative', zIndex: 20, maxWidth: 1080, margin: '0 auto' }}>
          <div style={{ marginBottom: 'clamp(80px, 12vh, 140px)' }}>
            <div
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: 11,
                letterSpacing: '0.2em',
                color: '#c9a25e',
                marginBottom: 14,
              }}
            >
              {PORTFOLIO.experienceEyebrow}
            </div>
            <h2
              className="section-heading"
              style={{ margin: 0, fontSize: 'clamp(40px, 6vw, 76px)', color: '#f3ede2' }}
            >
              <RevealLine>{PORTFOLIO.experienceTitle}</RevealLine>
            </h2>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 'clamp(120px, 20vh, 210px)' }}>
            {PORTFOLIO.experiences.map((exp, idx) => (
              <motion.article
                key={exp.id}
                initial={{ opacity: 0, y: 38 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{ duration: 0.72, ease: [0.16, 1, 0.3, 1] }}
                style={{
                  maxWidth: 480,
                  marginLeft:
                    idx === 1
                      ? 'clamp(0px, 22vw, 250px)'
                      : idx === 2
                      ? 'clamp(0px, 4vw, 48px)'
                      : 'clamp(0px, 10vw, 130px)',
                }}
              >
                <div
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: 11,
                    fontWeight: 600,
                    letterSpacing: '0.16em',
                    color: '#c9a25e',
                    marginBottom: 10,
                  }}
                >
                  {exp.period}
                </div>

                <h3
                  style={{
                    margin: '0 0 8px',
                    fontFamily: 'var(--font-serif)',
                    fontSize: 'clamp(26px, 3.3vw, 38px)',
                    fontWeight: 700,
                    letterSpacing: '0.015em',
                    lineHeight: 1.12,
                    color: '#f3ede2',
                  }}
                >
                  {exp.role}
                </h3>

                <div style={{ fontSize: 15, fontWeight: 600, color: '#e5c98f', marginBottom: 6 }}>
                  {exp.organization}
                </div>
                <p style={{ margin: '0 0 22px', fontSize: 15, color: 'rgba(243,237,226,0.7)', lineHeight: 1.6 }}>
                  {exp.description}
                </p>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 14 }}>
                  {exp.badges.map((badge) => (
                    <motion.div
                      key={badge.label}
                      whileHover={{ y: -4, scale: 1.06 }}
                      transition={{ type: 'spring', stiffness: 320, damping: 18 }}
                      style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}
                    >
                      <div
                        style={{
                          width: 44,
                          height: 44,
                          borderRadius: 10,
                          background: '#0f0e12',
                          color: badge.color,
                          display: 'grid',
                          placeItems: 'center',
                          border: '1px solid rgba(201, 162, 94, 0.32)',
                          boxShadow: '0 8px 20px rgba(0,0,0,0.45)',
                        }}
                      >
                        <BadgeGlyph glyph={badge.glyph} />
                      </div>
                      <span
                        style={{
                          fontFamily: 'var(--font-mono)',
                          fontSize: 10,
                          color: 'rgba(243,237,226,0.68)',
                        }}
                      >
                        {badge.label}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <GoldRule style={{ margin: '0 8vw' }} />

      {/* =================================================================== */}
      {/* 5. PRE-END REVEAL — SCROLL GAZE: LOOKS DOWN -> LOOKS AT YOU!        */}
      {/* =================================================================== */}
      <section
        id="portrait"
        ref={revealRef}
        style={{
          position: 'relative',
          minHeight: '112vh',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '110px 24px',
          overflow: 'hidden',
          background:
            'radial-gradient(ellipse at 50% 48%, #18130e 0%, #070608 52%, #050506 100%)',
        }}
      >
        <motion.div
          aria-hidden="true"
          style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            x: '-50%',
            y: '-52%',
            width: spotSize,
            height: spotSize,
            borderRadius: '9999px',
            background:
              'radial-gradient(circle, rgba(201, 162, 94, 0.28) 0%, rgba(139, 30, 36, 0.08) 46%, rgba(5, 5, 6, 0) 72%)',
            filter: 'blur(34px)',
            pointerEvents: 'none',
          }}
        />

        <motion.div
          style={{
            position: 'relative',
            zIndex: 20,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            textAlign: 'center',
            scale: faceScale,
            opacity: faceContainerOpacity,
          }}
        >
          <div
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: 11,
              letterSpacing: '0.28em',
              color: '#c9a25e',
              marginBottom: 24,
            }}
          >
            {PORTFOLIO.revealEyebrow}
          </div>

          {/* Dramatic scroll-scrubbed crossfade: looking DOWN -> locking eyes DIRECTLY at viewer! */}
          <div
            style={{
              position: 'relative',
              width: 'clamp(280px, 34vw, 440px)',
              aspectRatio: '1 / 1',
              borderRadius: '9999px',
              overflow: 'hidden',
              border: '1px solid rgba(201, 162, 94, 0.38)',
              boxShadow:
                '0 0 0 12px rgba(201, 162, 94, 0.04), 0 36px 95px rgba(0, 0, 0, 0.94)',
              marginBottom: 32,
              background: '#050506',
            }}
          >
            <motion.img
              src={asset('anant-down.jpg')}
              alt=""
              aria-hidden="true"
              draggable={false}
              style={{
                position: 'absolute',
                inset: 0,
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                objectPosition: 'center 18%',
                opacity: lookDownOpacity,
              }}
            />
            <motion.img
              src={asset('anant-front.jpg')}
              alt="Anant Sharma"
              draggable={false}
              style={{
                position: 'absolute',
                inset: 0,
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                objectPosition: 'center 18%',
                opacity: lookUpOpacity,
              }}
            />
            <div
              aria-hidden="true"
              style={{
                position: 'absolute',
                inset: 0,
                boxShadow: 'inset 0 0 68px 16px #050506',
                pointerEvents: 'none',
              }}
            />
          </div>

          <h2
            className="section-heading"
            style={{
              margin: '0 0 12px',
              fontSize: 'clamp(26px, 3.8vw, 48px)',
              color: '#f3ede2',
              maxWidth: 680,
            }}
          >
            <RevealLine>{PORTFOLIO.revealTitle}</RevealLine>
          </h2>
          <p
            style={{
              margin: 0,
              fontFamily: 'var(--font-mono)',
              fontSize: 11,
              letterSpacing: '0.2em',
              color: 'rgba(201, 162, 94, 0.82)',
            }}
          >
            {PORTFOLIO.revealSubtitle}
          </p>
        </motion.div>
      </section>

      <GoldRule style={{ margin: '0 8vw' }} />

      {/* =================================================================== */}
      {/* 6. FINALE — ENGRAVED GODFATHER 1911 + X-RAY "LET'S BUILD SOMETHING" */}
      {/* =================================================================== */}
      <section
        id="contact"
        ref={contactRef}
        style={{
          position: 'relative',
          minHeight: '100vh',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '116px clamp(20px, 6vw, 84px) 34px',
          overflow: 'hidden',
          background:
            'radial-gradient(ellipse at 50% 48%, #19130f 0%, #09080a 48%, #040405 100%)',
        }}
      >
        <div
          style={{
            position: 'relative',
            zIndex: 40,
            textAlign: 'center',
            fontFamily: 'var(--font-mono)',
            fontSize: 11,
            letterSpacing: '0.28em',
            color: '#c9a25e',
          }}
        >
          {PORTFOLIO.contactEyebrow}
        </div>

        {/* CENTER STAGE: Real Engraved Godfather 1911 + dual-layer X-Ray text */}
        <div
          style={{
            position: 'relative',
            flex: 1,
            display: 'grid',
            placeItems: 'center',
            minHeight: 'clamp(360px, 56vh, 560px)',
            margin: '16px 0',
          }}
        >
          {/* Ambient barrel smoke drift */}
          <div
            aria-hidden="true"
            className="smoke-drift"
            style={{
              position: 'absolute',
              width: 'clamp(340px, 64vw, 840px)',
              height: 'clamp(220px, 38vh, 420px)',
              background:
                'radial-gradient(ellipse at 58% 42%, rgba(229, 201, 143, 0.16) 0%, rgba(139, 30, 36, 0.08) 40%, transparent 72%)',
              filter: 'blur(42px)',
              pointerEvents: 'none',
              zIndex: 2,
            }}
          />

          {/* LAYER 1 (BACK): Solid bold centered "LET'S BUILD SOMETHING." */}
          <div
            style={{
              gridArea: '1 / 1',
              zIndex: 10,
              textAlign: 'center',
              pointerEvents: 'none',
              padding: '0 2vw',
            }}
          >
            <h2
              className="xray-display xray-solid"
              style={{
                margin: 0,
                fontSize: 'clamp(44px, 8.6vw, 134px)',
                lineHeight: 0.94,
                letterSpacing: '0.03em',
              }}
            >
              {PORTFOLIO.contactHeadingLine1}
              <br />
              {PORTFOLIO.contactHeadingLine2}
            </h2>
          </div>

          {/* LAYER 2 (MIDDLE): REAL engraved silver & gold "The Godfather" 1911 pistol! */}
          <motion.div
            style={{
              gridArea: '1 / 1',
              zIndex: 20,
              width: 'clamp(320px, 54vw, 720px)',
              pointerEvents: 'none',
              rotate: gunRotate,
              scale: gunScale,
              x: gunParallaxX,
              y: gunParallaxY,
              opacity: gunOpacity,
            }}
          >
            <motion.div style={{ x: gunSlideX, position: 'relative', overflow: 'hidden', borderRadius: 8 }}>
              <img
                src={asset('godfather-gun.png')}
                alt="Engraved Godfather 1911"
                draggable={false}
                style={{
                  width: '100%',
                  height: 'auto',
                  display: 'block',
                  filter: 'contrast(1.06) brightness(0.92) drop-shadow(0 30px 60px rgba(0, 0, 0, 0.9))',
                }}
              />
              {/* Periodic metallic gold specular sheen masked STRICTLY to the chrome gun silhouette! */}
              <div
                aria-hidden="true"
                style={{
                  position: 'absolute',
                  inset: 0,
                  overflow: 'hidden',
                  pointerEvents: 'none',
                  maskImage: `url(${asset('godfather-gun.png')})`,
                  WebkitMaskImage: `url(${asset('godfather-gun.png')})`,
                  maskSize: '100% 100%',
                  WebkitMaskSize: '100% 100%',
                  maskRepeat: 'no-repeat',
                  WebkitMaskRepeat: 'no-repeat',
                }}
              >
                <div
                  className="metal-sheen"
                  style={{
                    position: 'absolute',
                    inset: 0,
                    width: '42%',
                    background:
                      'linear-gradient(90deg, transparent 0%, rgba(248, 232, 188, 0.58) 50%, transparent 100%)',
                    mixBlendMode: 'screen',
                  }}
                />
              </div>
            </motion.div>
          </motion.div>

          {/* LAYER 3 (FRONT): Exact same "LET'S BUILD SOMETHING." in HOLLOW X-RAY outline! */}
          <div
            aria-hidden="true"
            style={{
              gridArea: '1 / 1',
              zIndex: 30,
              textAlign: 'center',
              pointerEvents: 'none',
              padding: '0 2vw',
            }}
          >
            <span
              className="xray-display finale-xray-outline"
              style={{
                display: 'block',
                fontSize: 'clamp(44px, 8.6vw, 134px)',
                lineHeight: 0.94,
                letterSpacing: '0.03em',
              }}
            >
              {PORTFOLIO.contactHeadingLine1}
              <br />
              {PORTFOLIO.contactHeadingLine2}
            </span>
          </div>
        </div>

        {/* Minimalist Godfather Footer Bar */}
        <footer
          style={{
            position: 'relative',
            zIndex: 40,
            borderTop: '1px solid rgba(201, 162, 94, 0.2)',
            paddingTop: 22,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: 18,
            fontSize: 13,
            color: 'rgba(243, 237, 226, 0.84)',
          }}
        >
          <button
            type="button"
            onClick={handleCopyEmail}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
              border: 'none',
              background: 'transparent',
              color: copiedEmail ? '#e5c98f' : '#f3ede2',
              fontFamily: 'var(--font-mono)',
              fontSize: 12,
              fontWeight: 500,
              cursor: 'pointer',
              padding: 0,
            }}
          >
            {copiedEmail ? (
              <>
                <Check size={14} color="#c9a25e" /> Copied {PORTFOLIO.email}
              </>
            ) : (
              <>
                {PORTFOLIO.email} <ArrowUpRight size={14} color="#c9a25e" />
              </>
            )}
          </button>

          <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
            {PORTFOLIO.socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noreferrer"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 4,
                  color: 'rgba(243, 237, 226, 0.84)',
                  textDecoration: 'none',
                  fontFamily: 'var(--font-mono)',
                  fontSize: 12,
                }}
              >
                {s.label} <ArrowUpRight size={13} color="#c9a25e" />
              </a>
            ))}
          </div>

          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 5,
              border: 'none',
              background: 'transparent',
              color: '#e5c98f',
              fontFamily: 'var(--font-mono)',
              fontSize: 12,
              cursor: 'pointer',
              padding: 0,
            }}
          >
            Back to top <ArrowUp size={13} />
          </button>

          <div
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: 11,
              letterSpacing: '0.08em',
              color: 'rgba(201, 162, 94, 0.68)',
            }}
          >
            © {PORTFOLIO.year} {PORTFOLIO.fullName.toUpperCase()}
          </div>
        </footer>
      </section>
    </div>
  );
}

export default App;
