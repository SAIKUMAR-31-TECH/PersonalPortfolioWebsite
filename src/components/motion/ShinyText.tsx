import React from 'react';

interface ShinyTextProps {
  text: string;
  className?: string;
  speedSec?: number;
}

/**
 * Continuous warm copper-amber metallic shimmer text.
 * Adapted from React Bits ShinyText (MIT + Commons Clause v1.0).
 */
export const ShinyText: React.FC<ShinyTextProps> = ({
  text,
  className = '',
  speedSec = 4.2,
}) => {
  return (
    <span
      className={`shiny-copper-text inline-block ${className}`.trim()}
      style={{
        ['--shiny-duration' as string]: `${speedSec}s`,
      }}
    >
      {text}
    </span>
  );
};
