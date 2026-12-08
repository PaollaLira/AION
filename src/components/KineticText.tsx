import React, { useState } from 'react';

interface KineticTextProps {
  text: string;
  /** Optional color class for the incoming rolled character layer (e.g. text-[#C2F53B]) */
  accentClassName?: string;
  className?: string;
}

/**
 * Locomotive.ca-inspired staggered letter-by-letter vertical roll animation.
 * Triggers smoothly on hover, keyboard focus, and click/tap while staying
 * 100% accessible to screen readers via sr-only full text.
 */
export function KineticText({
  text,
  accentClassName = '',
  className = '',
}: KineticTextProps) {
  const [clicked, setClicked] = useState(false);

  const handlePointerDown = () => {
    setClicked(true);
    window.setTimeout(() => setClicked(false), 480);
  };

  const chars = Array.from(text);

  return (
    <span
      onPointerDown={handlePointerDown}
      className={`inline-flex items-center whitespace-nowrap ${
        clicked ? 'kinetic-active' : ''
      } ${className}`}
    >
      <span className="sr-only">{text}</span>
      <span aria-hidden="true" className="inline-flex">
        {chars.map((char, index) => {
          const isSpace = char === ' ';
          const delayMs = Math.min(index * 16, 220);
          return (
            <span
              key={`${index}-${char}`}
              className="kinetic-char"
              style={{ ['--char-delay' as string]: `${delayMs}ms` }}
            >
              <span className="kinetic-char-top">
                {isSpace ? '\u00A0' : char}
              </span>
              <span className={`kinetic-char-bottom ${accentClassName}`}>
                {isSpace ? '\u00A0' : char}
              </span>
            </span>
          );
        })}
      </span>
    </span>
  );
}
