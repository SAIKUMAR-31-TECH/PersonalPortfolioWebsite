import React, { useState, useEffect, useRef } from 'react';

const CHARS = '!<>-_\\/[]{}~=+*^?#_';

interface HoverScrambleTextProps {
  text: string;
  className?: string;
  duration?: number;
}

export const HoverScrambleText: React.FC<HoverScrambleTextProps> = ({
  text,
  className = '',
  duration = 280,
}) => {
  const [displayText, setDisplayText] = useState(text);
  const [isHovering, setIsHovering] = useState(false);
  const frameRef = useRef<number>(0);
  const startRef = useRef<number>(0);
  const spanRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    setDisplayText(text);
  }, [text]);

  useEffect(() => {
    const el = spanRef.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const parent = el.closest('a, button') || el.parentElement;
    if (!parent) return;

    const onEnter = () => {
      startRef.current = performance.now();
      setIsHovering(true);
    };

    parent.addEventListener('mouseenter', onEnter);
    return () => {
      parent.removeEventListener('mouseenter', onEnter);
    };
  }, []);

  useEffect(() => {
    if (!isHovering) return;

    const animate = (time: number) => {
      const elapsed = time - startRef.current;
      const resolvedCount = Math.floor((elapsed / duration) * text.length);

      if (resolvedCount >= text.length) {
        setDisplayText(text);
        setIsHovering(false);
        return;
      }

      const nextText = text
        .split('')
        .map((char, index) => {
          if (char === ' ') return ' ';
          if (index < resolvedCount) return char;
          return CHARS[Math.floor(Math.random() * CHARS.length)];
        })
        .join('');

      setDisplayText(nextText);
      frameRef.current = requestAnimationFrame(animate);
    };

    frameRef.current = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(frameRef.current);
    };
  }, [isHovering, text, duration]);

  return (
    <span
      ref={spanRef}
      className={`relative inline-block ${className}`}
      aria-label={text}
    >
      <span className="invisible" aria-hidden="true">
        {text}
      </span>
      <span className="absolute left-0 top-0 whitespace-nowrap" aria-hidden="true">
        {displayText}
      </span>
    </span>
  );
};
