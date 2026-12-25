import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, X } from 'lucide-react';
import { ProjectItem } from '../data/portfolio';
import { ProjectArtwork } from './ProjectArtwork';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  useEffect(() => {
    if (!project) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={project.title}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={onClose}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 110,
            background: 'rgba(3, 3, 4, 0.82)',
            backdropFilter: 'blur(10px)',
            WebkitBackdropFilter: 'blur(10px)',
            display: 'grid',
            placeItems: 'center',
            padding: 20,
          }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 18 }}
            transition={{ type: 'spring', stiffness: 250, damping: 26 }}
            onClick={(e) => e.stopPropagation()}
            style={{
              width: '100%',
              maxWidth: 680,
              maxHeight: '90vh',
              overflowY: 'auto',
              borderRadius: 18,
              background: '#0d0c0f',
              border: '1px solid rgba(201, 162, 94, 0.3)',
              boxShadow: '0 36px 90px rgba(0, 0, 0, 0.78)',
              color: '#f3ede2',
              position: 'relative',
            }}
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              style={{
                position: 'absolute',
                top: 12,
                right: 12,
                zIndex: 10,
                width: 34,
                height: 34,
                borderRadius: 9999,
                border: '1px solid rgba(201, 162, 94, 0.45)',
                background: 'rgba(10, 9, 12, 0.88)',
                color: '#e5c98f',
                display: 'grid',
                placeItems: 'center',
                cursor: 'pointer',
              }}
            >
              <X size={17} />
            </button>

            <div style={{ width: '100%', aspectRatio: '16 / 6.8', overflow: 'hidden' }}>
              <ProjectArtwork variant={project.artwork} />
            </div>

            <div style={{ padding: '20px 26px 24px' }}>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 12,
                  flexWrap: 'wrap',
                  marginBottom: 8,
                }}
              >
                <span
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: 11,
                    fontWeight: 600,
                    letterSpacing: '0.1em',
                    color: '#c9a25e',
                  }}
                >
                  {project.category} · {project.year}
                </span>
                <span
                  style={{
                    fontSize: 11,
                    fontWeight: 600,
                    padding: '3px 10px',
                    borderRadius: 999,
                    background: project.accentBg,
                    color: project.accentText,
                    fontFamily: 'var(--font-mono)',
                  }}
                >
                  {project.role}
                </span>
              </div>

              <h3
                style={{
                  margin: '4px 0 12px',
                  fontFamily: 'var(--font-serif)',
                  fontSize: 30,
                  fontWeight: 700,
                  letterSpacing: '0.02em',
                  color: '#f3ede2',
                }}
              >
                {project.title}
              </h3>

              <p style={{ margin: '0 0 18px', fontSize: 15, lineHeight: 1.65, color: 'rgba(243,237,226,0.78)' }}>
                {project.summary}
              </p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 9, marginBottom: 20 }}>
                {project.highlights.map((item) => (
                  <div key={item} style={{ display: 'flex', alignItems: 'flex-start', gap: 10 }}>
                    <CheckCircle2 size={16} color="#c9a25e" style={{ flexShrink: 0, marginTop: 3 }} />
                    <span style={{ fontSize: 14, color: 'rgba(243,237,226,0.82)', lineHeight: 1.5 }}>{item}</span>
                  </div>
                ))}
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 22 }}>
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: 11,
                      padding: '5px 10px',
                      borderRadius: 6,
                      background: 'rgba(201, 162, 94, 0.1)',
                      color: '#e5c98f',
                      border: '1px solid rgba(201, 162, 94, 0.25)',
                    }}
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 6,
                    padding: '10px 18px',
                    borderRadius: 999,
                    background: 'linear-gradient(135deg, #c9a25e 0%, #9b773b 100%)',
                    color: '#050506',
                    fontSize: 13,
                    fontWeight: 700,
                    textDecoration: 'none',
                  }}
                >
                  View on GitHub <ArrowUpRight size={15} />
                </a>
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 6,
                    padding: '10px 18px',
                    borderRadius: 999,
                    background: 'transparent',
                    color: '#f3ede2',
                    fontSize: 13,
                    fontWeight: 600,
                    textDecoration: 'none',
                    border: '1px solid rgba(201, 162, 94, 0.35)',
                  }}
                >
                  Source Code <ArrowUpRight size={15} />
                </a>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
