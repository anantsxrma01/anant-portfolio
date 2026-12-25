import React from 'react';

interface SoftCloudProps {
  className?: string;
  style?: React.CSSProperties;
  dark?: boolean;
  opacity?: number;
}

/**
 * Layered soft volumetric cumulus cloud rendered with radial gradients & subtle SVG filter
 * so it scales cleanly at any resolution with silky feathered edges.
 */
export const SoftCloud: React.FC<SoftCloudProps> = ({
  className = '',
  style,
  dark = false,
  opacity = 0.9,
}) => {
  const c1 = dark ? 'rgba(62, 88, 128, 0.42)' : 'rgba(255, 255, 255, 0.95)';
  const c2 = dark ? 'rgba(34, 52, 82, 0.55)' : 'rgba(232, 244, 254, 0.85)';
  const c3 = dark ? 'rgba(14, 25, 45, 0.0)' : 'rgba(220, 238, 252, 0.0)';

  return (
    <div
      aria-hidden="true"
      className={className}
      style={{
        position: 'absolute',
        pointerEvents: 'none',
        opacity,
        filter: dark ? 'blur(22px)' : 'blur(14px)',
        ...style,
      }}
    >
      <div style={{ position: 'relative', width: '100%', height: '100%' }}>
        <div
          style={{
            position: 'absolute',
            left: '12%',
            bottom: '10%',
            width: '44%',
            height: '62%',
            borderRadius: '9999px',
            background: `radial-gradient(circle at 50% 35%, ${c1} 0%, ${c2} 55%, ${c3} 100%)`,
          }}
        />
        <div
          style={{
            position: 'absolute',
            left: '30%',
            bottom: '20%',
            width: '46%',
            height: '76%',
            borderRadius: '9999px',
            background: `radial-gradient(circle at 48% 30%, ${c1} 0%, ${c2} 58%, ${c3} 100%)`,
          }}
        />
        <div
          style={{
            position: 'absolute',
            right: '8%',
            bottom: '8%',
            width: '42%',
            height: '58%',
            borderRadius: '9999px',
            background: `radial-gradient(circle at 52% 38%, ${c1} 0%, ${c2} 56%, ${c3} 100%)`,
          }}
        />
        <div
          style={{
            position: 'absolute',
            left: '2%',
            bottom: '0%',
            width: '96%',
            height: '44%',
            borderRadius: '9999px',
            background: `radial-gradient(ellipse at 50% 60%, ${c2} 0%, ${c3} 80%)`,
          }}
        />
      </div>
    </div>
  );
};
