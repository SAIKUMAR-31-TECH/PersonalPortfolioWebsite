import React from 'react';

interface BorderBeamProps {
  className?: string;
  size?: number;
  durationSec?: number;
  colorFrom?: string;
  colorTo?: string;
  borderWidth?: number;
}

/**
 * Traveling luminous beam along card boundaries in warm copper/amber tones.
 * Adapted from Motion Primitives BorderBeam (MIT) using native CSS keyframes.
 */
export const BorderBeam: React.FC<BorderBeamProps> = ({
  className = '',
  size = 180,
  durationSec = 10,
  colorFrom = '#ff6e28',
  colorTo = '#ffb070',
  borderWidth = 1.5,
}) => {
  return (
    <div
      aria-hidden="true"
      className={`border-beam-host pointer-events-none absolute inset-0 rounded-[inherit] ${className}`.trim()}
      style={{
        padding: borderWidth,
        WebkitMask: 'linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)',
        WebkitMaskComposite: 'xor',
        mask: 'linear-gradient(#000 0 0) content-box exclude, linear-gradient(#000 0 0)',
      }}
    >
      <div
        className="border-beam-runner"
        style={{
          width: size,
          height: size,
          background: `radial-gradient(circle, ${colorTo} 0%, ${colorFrom} 45%, transparent 72%)`,
          animationDuration: `${durationSec}s`,
        }}
      />
    </div>
  );
};
