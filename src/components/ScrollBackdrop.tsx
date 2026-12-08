import React from 'react';
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'motion/react';

/**
 * Scroll-reactive atmospheric backdrop inspired by AION's concentric orbital
 * emblem and luminous lime-green horizon glow. Uses compositor-only transforms
 * and automatically respects prefers-reduced-motion.
 */
export function ScrollBackdrop() {
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 65,
    damping: 22,
    restDelta: 0.001,
  });

  // Concentric orbital system 1 (top-right drifting down-left while rotating)
  const ringOneY = useTransform(smoothProgress, [0, 1], ['-8%', '40%']);
  const ringOneX = useTransform(smoothProgress, [0, 1], ['8%', '-18%']);
  const ringOneRotate = useTransform(smoothProgress, [0, 1], [0, 145]);
  const ringOneScale = useTransform(smoothProgress, [0, 0.5, 1], [1, 1.15, 0.94]);

  // Concentric orbital system 2 (bottom-left rising while counter-rotating)
  const ringTwoY = useTransform(smoothProgress, [0, 1], ['28%', '-24%']);
  const ringTwoX = useTransform(smoothProgress, [0, 1], ['-12%', '14%']);
  const ringTwoRotate = useTransform(smoothProgress, [0, 1], [0, -120]);

  // Mid-page floating accent ring gliding horizontally across scroll
  const midRingX = useTransform(smoothProgress, [0, 0.5, 1], ['82%', '46%', '12%']);
  const midRingY = useTransform(smoothProgress, [0, 1], ['38%', '64%']);
  const midRingRotate = useTransform(smoothProgress, [0, 1], [-20, 110]);
  const midRingOpacity = useTransform(smoothProgress, [0, 0.25, 0.75, 1], [0.25, 0.85, 0.85, 0.35]);

  // Soft horizon light flares moving smoothly across sections
  const glowPrimaryY = useTransform(smoothProgress, [0, 1], ['10%', '72%']);
  const glowPrimaryX = useTransform(smoothProgress, [0, 0.5, 1], ['76%', '18%', '70%']);

  const glowSecondaryY = useTransform(smoothProgress, [0, 1], ['78%', '16%']);
  const glowSecondaryX = useTransform(smoothProgress, [0, 0.5, 1], ['12%', '78%', '20%']);

  // Parallax drifting micro-nodes
  const particleSlowY = useTransform(smoothProgress, [0, 1], ['0%', '-22%']);
  const particleFastY = useTransform(smoothProgress, [0, 1], ['8%', '-36%']);

  // Hairline vertical scroll progress beam
  const beamScaleY = useTransform(smoothProgress, [0, 1], [0.14, 1]);

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none overflow-hidden bg-[#060706]"
    >
      {/* Subtle Architectural Coordinate Grid */}
      <div
        className="absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage:
            'linear-gradient(to right, #C2F53B 1px, transparent 1px), linear-gradient(to bottom, #C2F53B 1px, transparent 1px)',
          backgroundSize: '96px 96px',
          maskImage:
            'radial-gradient(ellipse 80% 72% at 50% 45%, black 22%, transparent 100%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 80% 72% at 50% 45%, black 22%, transparent 100%)',
        }}
      />

      {/* Organic Atmospheric Lime Glow 1 */}
      <motion.div
        style={
          shouldReduceMotion
            ? { top: '12%', left: '68%' }
            : { top: glowPrimaryY, left: glowPrimaryX }
        }
        className="absolute -translate-x-1/2 -translate-y-1/2 w-[580px] h-[580px] rounded-full opacity-[0.17] blur-[130px] will-change-transform"
      >
        <div
          className="w-full h-full rounded-full"
          style={{
            background:
              'radial-gradient(circle, rgba(194, 245, 59, 0.78) 0%, rgba(56, 132, 36, 0.28) 45%, rgba(6, 7, 6, 0) 74%)',
          }}
        />
      </motion.div>

      {/* Organic Atmospheric Lime Glow 2 */}
      <motion.div
        style={
          shouldReduceMotion
            ? { top: '75%', left: '14%' }
            : { top: glowSecondaryY, left: glowSecondaryX }
        }
        className="absolute -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full opacity-[0.13] blur-[120px] will-change-transform"
      >
        <div
          className="w-full h-full rounded-full"
          style={{
            background:
              'radial-gradient(circle, rgba(194, 245, 59, 0.6) 0%, rgba(34, 96, 38, 0.22) 50%, rgba(6, 7, 6, 0) 75%)',
          }}
        />
      </motion.div>

      {/* Primary Scroll-Reactive Concentric Orbital Rings (AION Signature Motif) */}
      <motion.div
        style={
          shouldReduceMotion
            ? undefined
            : {
                y: ringOneY,
                x: ringOneX,
                rotate: ringOneRotate,
                scale: ringOneScale,
              }
        }
        className="absolute -top-36 -right-32 w-[680px] h-[680px] sm:w-[840px] sm:h-[840px] will-change-transform"
      >
        <svg viewBox="0 0 800 800" fill="none" className="w-full h-full">
          <circle
            cx="400"
            cy="400"
            r="360"
            stroke="#C2F53B"
            strokeOpacity="0.11"
            strokeWidth="1"
          />
          <path
            d="M 40 400 A 360 360 0 0 0 760 400"
            stroke="#C2F53B"
            strokeOpacity="0.3"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <circle
            cx="400"
            cy="400"
            r="268"
            stroke="#C2F53B"
            strokeOpacity="0.1"
            strokeWidth="1"
            strokeDasharray="6 10"
          />
          <path
            d="M 132 400 A 268 268 0 0 0 668 400"
            stroke="#C2F53B"
            strokeOpacity="0.24"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <circle
            cx="400"
            cy="400"
            r="175"
            stroke="#C2F53B"
            strokeOpacity="0.13"
            strokeWidth="1"
          />
          <circle cx="400" cy="400" r="4.5" fill="#C2F53B" fillOpacity="0.55" />
          <circle cx="760" cy="400" r="4.5" fill="#C2F53B" fillOpacity="0.7" />
          <circle cx="132" cy="400" r="3.5" fill="#C2F53B" fillOpacity="0.55" />
        </svg>
      </motion.div>

      {/* Mid-Page Gliding Orbital Compass */}
      <motion.div
        style={
          shouldReduceMotion
            ? { top: '48%', left: '52%', opacity: 0.5 }
            : {
                top: midRingY,
                left: midRingX,
                rotate: midRingRotate,
                opacity: midRingOpacity,
              }
        }
        className="absolute -translate-x-1/2 -translate-y-1/2 w-[320px] h-[320px] sm:w-[400px] sm:h-[400px] will-change-transform"
      >
        <svg viewBox="0 0 400 400" fill="none" className="w-full h-full">
          <circle
            cx="200"
            cy="200"
            r="172"
            stroke="#C2F53B"
            strokeOpacity="0.12"
            strokeWidth="1"
            strokeDasharray="4 8"
          />
          <path
            d="M 60 200 A 140 140 0 0 0 340 200"
            stroke="#C2F53B"
            strokeOpacity="0.26"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <circle cx="200" cy="200" r="3" fill="#C2F53B" fillOpacity="0.55" />
          <circle cx="340" cy="200" r="3" fill="#C2F53B" fillOpacity="0.75" />
        </svg>
      </motion.div>

      {/* Secondary Counter-Rotating Orbital Arc (Bottom-Left) */}
      <motion.div
        style={
          shouldReduceMotion
            ? undefined
            : {
                y: ringTwoY,
                x: ringTwoX,
                rotate: ringTwoRotate,
              }
        }
        className="absolute -bottom-56 -left-48 w-[640px] h-[640px] sm:w-[760px] sm:h-[760px] will-change-transform"
      >
        <svg viewBox="0 0 700 700" fill="none" className="w-full h-full">
          <circle
            cx="350"
            cy="350"
            r="310"
            stroke="#C2F53B"
            strokeOpacity="0.1"
            strokeWidth="1"
          />
          <path
            d="M 131 131 A 310 310 0 0 1 569 131"
            stroke="#C2F53B"
            strokeOpacity="0.24"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <circle
            cx="350"
            cy="350"
            r="210"
            stroke="#C2F53B"
            strokeOpacity="0.09"
            strokeWidth="1"
            strokeDasharray="3 8"
          />
          <circle cx="350" cy="40" r="4" fill="#C2F53B" fillOpacity="0.6" />
        </svg>
      </motion.div>

      {/* Subtle Depth Parallax Orbital Particles */}
      <motion.div
        style={shouldReduceMotion ? undefined : { y: particleSlowY }}
        className="absolute inset-0 will-change-transform"
      >
        <span className="absolute top-[24%] left-[18%] w-1.5 h-1.5 rounded-full bg-[#C2F53B]/45" />
        <span className="absolute top-[52%] left-[84%] w-1.5 h-1.5 rounded-full bg-[#C2F53B]/40" />
        <span className="absolute top-[78%] left-[32%] w-1 h-1 rounded-full bg-[#C2F53B]/35" />
      </motion.div>

      <motion.div
        style={shouldReduceMotion ? undefined : { y: particleFastY }}
        className="absolute inset-0 will-change-transform"
      >
        <span className="absolute top-[36%] left-[72%] w-1 h-1 rounded-full bg-[#C2F53B]/50" />
        <span className="absolute top-[66%] left-[14%] w-1.5 h-1.5 rounded-full bg-[#C2F53B]/40" />
        <span className="absolute top-[88%] left-[76%] w-1.5 h-1.5 rounded-full bg-[#C2F53B]/45" />
      </motion.div>

      {/* Hairline Scroll Progress Track on Far Right Edge */}
      <div className="hidden lg:block fixed right-5 top-24 bottom-12 w-px bg-[#1B201B]/65">
        <motion.div
          style={shouldReduceMotion ? { scaleY: 1 } : { scaleY: beamScaleY }}
          className="w-full h-full origin-top bg-gradient-to-b from-[#C2F53B] via-[#C2F53B]/75 to-transparent"
        />
      </div>
    </div>
  );
}
