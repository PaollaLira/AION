import React from 'react';
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'motion/react';
import { Instagram } from 'lucide-react';
import { AionWordmark } from './AionBrandMark';
import { KineticText } from './KineticText';
import { SiteCopy } from '../data/aionContent';

interface FooterProps {
  copy: SiteCopy['footer'];
  navCopy: SiteCopy['nav'];
}

export function Footer({ copy, navCopy }: FooterProps) {
  const shouldReduceMotion = useReducedMotion();

  const rawX = useMotionValue(50);
  const rawY = useMotionValue(50);
  const smoothX = useSpring(rawX, { stiffness: 120, damping: 24 });
  const smoothY = useSpring(rawY, { stiffness: 120, damping: 24 });
  const hoverAura = useMotionTemplate`radial-gradient(460px circle at ${smoothX}% ${smoothY}%, rgba(194, 245, 59, 0.085), transparent 70%)`;

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (shouldReduceMotion || e.pointerType !== 'mouse') return;
    const rect = e.currentTarget.getBoundingClientRect();
    rawX.set(((e.clientX - rect.left) / rect.width) * 100);
    rawY.set(((e.clientY - rect.top) / rect.height) * 100);
  };

  return (
    <footer
      onPointerMove={handlePointerMove}
      className="relative z-10 border-t border-[#1F241F] bg-[#060706]/92 backdrop-blur-sm overflow-hidden"
    >
      {/* Animated luminous lime light filament sweeping along the top border */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 inset-x-0 h-[1.5px] overflow-hidden"
      >
        <div
          className="aion-footer-beam h-full w-1/3"
          style={{
            background:
              'linear-gradient(90deg, transparent 0%, rgba(194,245,59,0.22) 30%, rgba(210,250,98,0.95) 50%, rgba(194,245,59,0.22) 70%, transparent 100%)',
          }}
        />
      </div>

      {/* Subtle mouse-reactive horizon aura */}
      {!shouldReduceMotion && (
        <motion.div
          aria-hidden="true"
          style={{ background: hoverAura }}
          className="pointer-events-none absolute inset-0 z-0"
        />
      )}

      {/* Discreet rotating orbital arc tucked cleanly into the right corner */}
      <svg
        viewBox="0 0 320 320"
        fill="none"
        aria-hidden="true"
        className="pointer-events-none select-none absolute -right-24 -bottom-28 w-72 h-72 text-[#C2F53B] opacity-[0.11] z-0"
      >
        <g className="aion-ring-outer">
          <circle
            cx="160"
            cy="160"
            r="138"
            stroke="currentColor"
            strokeWidth="1"
            strokeDasharray="48 22 14 20"
          />
        </g>
        <g className="aion-ring-mid">
          <circle
            cx="160"
            cy="160"
            r="98"
            stroke="currentColor"
            strokeWidth="0.9"
            strokeDasharray="34 26 12 18"
          />
        </g>
        <g className="aion-ring-inner">
          <circle
            cx="160"
            cy="160"
            r="58"
            stroke="currentColor"
            strokeWidth="0.9"
            strokeDasharray="24 18"
          />
        </g>
      </svg>

      <div className="relative z-10 max-w-[1280px] mx-auto px-6 py-10">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-8 border-b border-[#161A16]"
        >
          <div>
            <a
              href="#inicio"
              aria-label="AION"
              className="group inline-block"
            >
              <AionWordmark className="h-7 w-auto" />
            </a>
            <p className="mt-2.5 text-sm text-[#9EA89E] leading-snug">
              <span className="block">{copy.taglineTop}</span>
              <span className="block text-[#D5DDD5] mt-0.5">{copy.taglineBottom}</span>
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-sm text-[#9EA89E]">
            <a href="#solucoes" className="group transition-colors">
              <KineticText text={navCopy.solutions} accentClassName="text-[#C2F53B]" />
            </a>
            <a href="#processo" className="group transition-colors">
              <KineticText text={navCopy.process} accentClassName="text-[#C2F53B]" />
            </a>
            <a href="#contato" className="group transition-colors">
              <KineticText text={navCopy.contact} accentClassName="text-[#C2F53B]" />
            </a>
            <a
              href="https://instagram.com/aionsoftware"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-1.5 text-[#C2F53B] transition-colors whitespace-nowrap"
            >
              <Instagram className="w-4 h-4 shrink-0" />
              <KineticText text="@aionsoftware" accentClassName="text-[#F4F6F4]" />
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="pt-5 flex flex-col sm:flex-row sm:items-start justify-between gap-2 text-xs text-[#6C766C]"
        >
          <p>{copy.rights}</p>
          <div className="sm:text-right">
            <p>{copy.remote}</p>
            <p className="mt-0.5 text-[11px] text-[#5B655B] tracking-wide">
              {copy.languages}
            </p>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
