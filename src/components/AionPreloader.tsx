import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Locale } from '../data/aionContent';

interface AionPreloaderProps {
  locale: Locale;
  onComplete: () => void;
}

interface PulseWave {
  radius: number;
  maxRadius: number;
  alpha: number;
}

interface AmbientParticle {
  angle: number;
  dist: number;
  baseDist: number;
  speed: number;
  size: number;
  alpha: number;
  phase: number;
}

interface BurstParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  life: number;
  maxLife: number;
  hue: 'lime' | 'white';
  trail: number;
}

/**
 * Resn-inspired interactive entrance featuring the full AION identity:
 * subtle watermark A, I, N flanking the interactive physics-reactive AION "O",
 * surrounded by ambient light dust that erupts into a luminous particle
 * light-burst portal when the visitor clicks the center.
 */
export function AionPreloader({ locale, onComplete }: AionPreloaderProps) {
  const shouldReduceMotion = useReducedMotion();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [progress, setProgress] = useState(0);
  const [readyToEnter, setReadyToEnter] = useState(false);
  const [exiting, setExiting] = useState(false);

  const progressRef = useRef(0);
  const readyRef = useRef(false);
  const holdingRef = useRef(false);
  const enteringRef = useRef(false);
  const enterStartRef = useRef(0);

  const pointerRef = useRef({
    targetX: 0,
    targetY: 0,
    rawX: 0,
    rawY: 0,
    x: 0,
    y: 0,
    active: false,
  });

  const pulsesRef = useRef<PulseWave[]>([]);
  const burstParticlesRef = useRef<BurstParticle[]>([]);
  const spinVelocityRef = useRef(0.6);
  const triggerPortalBurstRef = useRef<() => void>(() => {});

  const enterSite = () => {
    if (enteringRef.current) return;
    enteringRef.current = true;
    enterStartRef.current = performance.now();
    progressRef.current = 100;
    setProgress(100);
    setReadyToEnter(true);
    spinVelocityRef.current = 8.5;
    triggerPortalBurstRef.current();

    // Let the particle light-burst bloom for ~480ms before cross-fading into the site
    window.setTimeout(
      () => {
        setExiting(true);
      },
      shouldReduceMotion ? 60 : 480
    );

    window.setTimeout(
      () => {
        onComplete();
      },
      shouldReduceMotion ? 220 : 1080
    );
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.key === 'Enter' || e.key === ' ') && readyRef.current) {
        e.preventDefault();
        enterSite();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    if (shouldReduceMotion) {
      progressRef.current = 100;
      readyRef.current = true;
      setProgress(100);
      setReadyToEnter(true);
      return;
    }

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const getBaseRadius = () => {
      // Sized so the full "A I [O] N" lockup fits comfortably on mobile & desktop
      const maxByWidth = (width * 0.86) / 6.9;
      const maxByHeight = height * 0.16;
      return Math.max(44, Math.min(maxByWidth, maxByHeight, 108));
    };

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    // Seed gentle ambient light dust particles orbiting around the AION O
    const ambientParticles: AmbientParticle[] = Array.from({ length: 64 }, (_, i) => {
      const distMult = 0.65 + Math.random() * 2.5;
      return {
        angle: (Math.PI * 2 * i) / 64 + Math.random() * 0.4,
        dist: distMult,
        baseDist: distMult,
        speed: (0.002 + Math.random() * 0.0055) * (i % 2 === 0 ? 1 : -1),
        size: 0.9 + Math.random() * 1.9,
        alpha: 0.18 + Math.random() * 0.5,
        phase: Math.random() * Math.PI * 2,
      };
    });

    const ringOffsets = [
      { x: 0, y: 0, vx: 0, vy: 0, angle: 0, stiffness: 0.065, damping: 0.82, pull: 1.0 },
      { x: 0, y: 0, vx: 0, vy: 0, angle: 0.4, stiffness: 0.095, damping: 0.8, pull: 0.72 },
      { x: 0, y: 0, vx: 0, vy: 0, angle: -0.3, stiffness: 0.13, damping: 0.78, pull: 0.45 },
      { x: 0, y: 0, vx: 0, vy: 0, angle: 0, stiffness: 0.18, damping: 0.75, pull: 0.28 },
    ];

    let lastTime = performance.now();
    let lastReportedProgress = 0;

    const spawnTapRipple = (cx: number, cy: number, baseRadius: number) => {
      pulsesRef.current.push({
        radius: baseRadius * 0.24,
        maxRadius: baseRadius * 2.3,
        alpha: 0.85,
      });

      for (let i = 0; i < 18; i++) {
        const angle = (Math.PI * 2 * i) / 18 + Math.random() * 0.3;
        const speed = 2.2 + Math.random() * 3.8;
        const startR = baseRadius * (0.45 + Math.random() * 0.55);
        burstParticlesRef.current.push({
          x: cx + Math.cos(angle) * startR,
          y: cy + Math.sin(angle) * startR,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          size: 1.3 + Math.random() * 2,
          life: 0,
          maxLife: 36 + Math.random() * 22,
          hue: i % 3 === 0 ? 'white' : 'lime',
          trail: 4,
        });
      }
    };

    const spawnPortalLightExplosion = (cx: number, cy: number, baseRadius: number) => {
      // Triple concentric light shockwaves
      [0.15, 0.45, 0.85].forEach((startFactor, idx) => {
        pulsesRef.current.push({
          radius: baseRadius * startFactor,
          maxRadius: Math.max(width, height) * 0.95,
          alpha: 0.95 - idx * 0.15,
        });
      });

      // 150 luminous light streak particles bursting outward across the screen
      for (let i = 0; i < 150; i++) {
        const angle = Math.random() * Math.PI * 2;
        const ringOrigin = [0.05, 0.5, 0.75, 1.0][i % 4] * baseRadius;
        const speed = 3.8 + Math.random() * 14.5;
        burstParticlesRef.current.push({
          x: cx + Math.cos(angle) * ringOrigin,
          y: cy + Math.sin(angle) * ringOrigin,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          size: 1.2 + Math.random() * 2.8,
          life: 0,
          maxLife: 45 + Math.random() * 42,
          hue: i % 4 === 0 ? 'white' : 'lime',
          trail: 6 + Math.random() * 10,
        });
      }
    };

    triggerPortalBurstRef.current = () => {
      const cx = width / 2;
      const cy = height / 2 - 14;
      spawnPortalLightExplosion(cx, cy, getBaseRadius());
    };

    const handlePointerMove = (e: PointerEvent) => {
      const cx = width / 2;
      const cy = height / 2 - 14;
      const nx = (e.clientX - cx) / Math.max(width * 0.5, 1);
      const ny = (e.clientY - cy) / Math.max(height * 0.5, 1);
      pointerRef.current.targetX = Math.max(-1, Math.min(1, nx));
      pointerRef.current.targetY = Math.max(-1, Math.min(1, ny));
      pointerRef.current.rawX = e.clientX;
      pointerRef.current.rawY = e.clientY;
      pointerRef.current.active = true;

      // Subtle photon dust trail on pointer movement
      if (!enteringRef.current && Math.random() < 0.35) {
        const driftAngle = Math.random() * Math.PI * 2;
        burstParticlesRef.current.push({
          x: e.clientX + (Math.random() - 0.5) * 10,
          y: e.clientY + (Math.random() - 0.5) * 10,
          vx: Math.cos(driftAngle) * 0.6,
          vy: Math.sin(driftAngle) * 0.6 - 0.25,
          size: 1 + Math.random() * 1.4,
          life: 0,
          maxLife: 24 + Math.random() * 18,
          hue: Math.random() > 0.7 ? 'white' : 'lime',
          trail: 2,
        });
      }
    };

    const handlePointerDown = (e: PointerEvent) => {
      if ((e.target as HTMLElement)?.closest('button')) return;
      holdingRef.current = true;
      spinVelocityRef.current = Math.min(spinVelocityRef.current + 2.4, 5.2);

      const cx = width / 2;
      const cy = height / 2 - 14;
      const baseRadius = getBaseRadius();
      const dist = Math.hypot(e.clientX - cx, e.clientY - cy);

      if (readyRef.current && dist <= baseRadius * 1.35) {
        enterSite();
        return;
      }

      spawnTapRipple(cx, cy, baseRadius);
      if (!readyRef.current) {
        progressRef.current = Math.min(100, progressRef.current + 14);
      }
    };

    const handlePointerUp = () => {
      holdingRef.current = false;
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointerdown', handlePointerDown);
    window.addEventListener('pointerup', handlePointerUp);
    window.addEventListener('pointercancel', handlePointerUp);

    /**
     * Draws the sleek geometric A, I, and N watermark letters flanking the
     * interactive concentric O, matching the authentic AION wordmark proportions.
     */
    const drawWatermarkAIN = (
      cx: number,
      cy: number,
      r: number,
      fadeAlpha: number,
      ptrX: number
    ) => {
      const topY = cy - r * 0.96;
      const botY = cy + r * 0.96;
      const strokeW = Math.max(1.8, r * 0.072);

      // Subtle proximity illumination when pointer drifts left or right
      const leftBoost = ptrX < 0 ? Math.abs(ptrX) * 0.08 : 0;
      const rightBoost = ptrX > 0 ? Math.abs(ptrX) * 0.08 : 0;

      ctx.save();
      ctx.lineWidth = strokeW;
      ctx.lineCap = 'square';
      ctx.lineJoin = 'miter';

      // Left side: A and I
      const leftAlpha = (0.14 + leftBoost) * fadeAlpha;
      ctx.strokeStyle = `rgba(220, 240, 210, ${leftAlpha.toFixed(3)})`;

      // Letter A
      const aRight = cx - r * 1.98;
      const aLeft = cx - r * 3.55;
      const aApexX = (aLeft + aRight) / 2;
      const aBarY = cy + r * 0.34;
      const barFrac = (aBarY - topY) / (botY - topY);
      const aBarLeft = aApexX - ((aApexX - aLeft) * barFrac);
      const aBarRight = aApexX + ((aRight - aApexX) * barFrac);

      ctx.beginPath();
      ctx.moveTo(aLeft, botY);
      ctx.lineTo(aApexX, topY);
      ctx.lineTo(aRight, botY);
      ctx.moveTo(aBarLeft, aBarY);
      ctx.lineTo(aBarRight, aBarY);
      ctx.stroke();

      // Letter I
      const iX = cx - r * 1.5;
      ctx.beginPath();
      ctx.moveTo(iX, topY);
      ctx.lineTo(iX, botY);
      ctx.stroke();

      // Right side: N
      const rightAlpha = (0.14 + rightBoost) * fadeAlpha;
      ctx.strokeStyle = `rgba(220, 240, 210, ${rightAlpha.toFixed(3)})`;
      const nLeft = cx + r * 1.5;
      const nRight = cx + r * 3.12;
      ctx.beginPath();
      ctx.moveTo(nLeft, botY);
      ctx.lineTo(nLeft, topY);
      ctx.lineTo(nRight, botY);
      ctx.lineTo(nRight, topY);
      ctx.stroke();

      ctx.restore();
    };

    const draw = (now: number) => {
      const dt = Math.min((now - lastTime) / 16.667, 2.5);
      lastTime = now;

      if (!readyRef.current) {
        const speedMultiplier = holdingRef.current ? 2.2 : 1;
        const easeStep = progressRef.current < 75 ? 1.15 : 0.85;
        progressRef.current = Math.min(
          100,
          progressRef.current + easeStep * speedMultiplier * dt
        );

        const rounded = Math.floor(progressRef.current);
        if (rounded !== lastReportedProgress) {
          lastReportedProgress = rounded;
          setProgress(rounded);
        }

        if (progressRef.current >= 100) {
          readyRef.current = true;
          setReadyToEnter(true);
          spawnTapRipple(width / 2, height / 2 - 14, getBaseRadius());
        }
      }

      const enterElapsed = enteringRef.current
        ? Math.min((now - enterStartRef.current) / 720, 1)
        : 0;

      const targetSpin = enteringRef.current ? 9.0 : holdingRef.current ? 3.2 : 0.72;
      spinVelocityRef.current += (targetSpin - spinVelocityRef.current) * 0.05 * dt;

      const ptr = pointerRef.current;
      const idleWaveX = Math.sin(now * 0.0012) * 0.14;
      const idleWaveY = Math.cos(now * 0.0015) * 0.11;
      const desiredX = enteringRef.current ? 0 : ptr.active ? ptr.targetX : idleWaveX;
      const desiredY = enteringRef.current ? 0 : ptr.active ? ptr.targetY : idleWaveY;

      ptr.x += (desiredX - ptr.x) * 0.12 * dt;
      ptr.y += (desiredY - ptr.y) * 0.12 * dt;

      const cx = width / 2;
      const cy = height / 2 - 14;
      const baseRadius = getBaseRadius();
      const maxShift = baseRadius * 0.36;

      for (let i = 0; i < ringOffsets.length; i++) {
        const ring = ringOffsets[i];
        const tx = ptr.x * maxShift * ring.pull;
        const ty = ptr.y * maxShift * ring.pull;
        ring.vx =
          (ring.vx + (tx - ring.x) * ring.stiffness * dt) * Math.pow(ring.damping, dt);
        ring.vy =
          (ring.vy + (ty - ring.y) * ring.stiffness * dt) * Math.pow(ring.damping, dt);
        ring.x += ring.vx * dt;
        ring.y += ring.vy * dt;

        const dir = i % 2 === 0 ? 1 : -1;
        ring.angle += 0.012 * spinVelocityRef.current * dir * (1 + i * 0.22) * dt;
      }

      ctx.clearRect(0, 0, width, height);

      // Ambient radial neon-lime light aura + bloom flash on portal entry
      const enterBloom = enteringRef.current
        ? Math.sin(enterElapsed * Math.PI) * 0.65
        : 0;
      const auraRadius =
        baseRadius *
        (enteringRef.current
          ? 2.4 + enterElapsed * 8.5
          : holdingRef.current || readyRef.current
          ? 2.6
          : 2.15);

      const grad = ctx.createRadialGradient(
        cx + ringOffsets[0].x * 0.6,
        cy + ringOffsets[0].y * 0.6,
        4,
        cx,
        cy,
        auraRadius
      );
      grad.addColorStop(
        0,
        `rgba(220, 255, 115, ${(0.18 + enterBloom * 0.72).toFixed(3)})`
      );
      grad.addColorStop(
        0.4,
        `rgba(196, 248, 42, ${(0.11 + enterBloom * 0.35).toFixed(3)})`
      );
      grad.addColorStop(1, 'rgba(6, 7, 6, 0)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, width, height);

      // Draw watermark A, I, N flanking the interactive O
      const watermarkFade = enteringRef.current
        ? Math.max(0, 1 - enterElapsed * 2.2)
        : 0.45 + (progressRef.current / 100) * 0.55;
      if (watermarkFade > 0.01) {
        drawWatermarkAIN(cx, cy, baseRadius, watermarkFade, ptr.x);
      }

      // Draw ambient orbiting light dust particles (additive glow)
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      for (let i = 0; i < ambientParticles.length; i++) {
        const p = ambientParticles[i];
        p.angle += p.speed * (enteringRef.current ? 5 : 1) * dt;
        const targetDist = enteringRef.current
          ? p.baseDist + enterElapsed * 9
          : holdingRef.current
          ? p.baseDist * 0.78
          : p.baseDist;
        p.dist += (targetDist - p.dist) * 0.06 * dt;

        const px =
          cx +
          ringOffsets[0].x * 0.35 +
          Math.cos(p.angle) * baseRadius * p.dist;
        const py =
          cy +
          ringOffsets[0].y * 0.35 +
          Math.sin(p.angle) * baseRadius * p.dist;

        const twinkle = 0.55 + Math.sin(now * 0.003 + p.phase) * 0.45;
        const finalAlpha =
          p.alpha * twinkle * (enteringRef.current ? Math.max(0, 1 - enterElapsed) : 1);

        if (finalAlpha > 0.02) {
          ctx.beginPath();
          ctx.arc(px, py, p.size, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(202, 250, 74, ${finalAlpha.toFixed(3)})`;
          ctx.fill();
        }
      }
      ctx.restore();

      // Draw expanding shockwave pulses
      for (let i = pulsesRef.current.length - 1; i >= 0; i--) {
        const wave = pulsesRef.current[i];
        wave.radius += (enteringRef.current ? 16 : 5.4) * dt;
        wave.alpha *= Math.pow(enteringRef.current ? 0.94 : 0.93, dt);

        if (wave.alpha <= 0.015 || wave.radius > wave.maxRadius) {
          pulsesRef.current.splice(i, 1);
          continue;
        }

        ctx.beginPath();
        ctx.arc(cx + ringOffsets[2].x, cy + ringOffsets[2].y, wave.radius, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(196, 248, 42, ${wave.alpha.toFixed(3)})`;
        ctx.lineWidth = enteringRef.current ? 2.2 : 1.5;
        ctx.stroke();
      }

      // Draw interactive AION "O" concentric rings (expanding cleanly during portal open)
      const tiltScaleX = 1 - Math.abs(ptr.x) * 0.1;
      const tiltScaleY = 1 - Math.abs(ptr.y) * 0.1;
      const holdScale = holdingRef.current ? 1.07 : 1;
      const portalExpand = enteringRef.current ? 1 + enterElapsed * 2.8 : 1;
      const ringAlphaFade = enteringRef.current ? Math.max(0, 1 - enterElapsed * 1.4) : 1;
      const pctRatio = progressRef.current / 100;

      const ringSpecs = [
        { radius: baseRadius, thin: 1.5, bold: 4.2, opacity: 0.95, spring: ringOffsets[0] },
        { radius: baseRadius * 0.75, thin: 1.35, bold: 3.4, opacity: 0.88, spring: ringOffsets[1] },
        { radius: baseRadius * 0.5, thin: 1.3, bold: 2.2, opacity: 0.9, spring: ringOffsets[2] },
      ];

      if (ringAlphaFade > 0.01) {
        ringSpecs.forEach((spec, idx) => {
          ctx.save();
          ctx.translate(cx + spec.spring.x, cy + spec.spring.y);
          ctx.scale(
            tiltScaleX * holdScale * portalExpand,
            tiltScaleY * holdScale * portalExpand
          );
          ctx.rotate(spec.spring.angle);

          ctx.beginPath();
          ctx.arc(0, 0, spec.radius, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(196, 248, 42, ${(
            spec.opacity *
            0.44 *
            ringAlphaFade
          ).toFixed(3)})`;
          ctx.lineWidth = spec.thin;
          ctx.stroke();

          const arcSpan = Math.PI * (0.35 + pctRatio * 0.65);
          const startA = (Math.PI - arcSpan) / 2;
          ctx.beginPath();
          ctx.arc(0, 0, spec.radius, startA, startA + arcSpan);
          ctx.strokeStyle = `rgba(196, 248, 42, ${ringAlphaFade.toFixed(3)})`;
          ctx.lineWidth = spec.bold;
          ctx.lineCap = 'round';
          ctx.shadowColor = `rgba(196, 248, 42, ${(0.6 * ringAlphaFade).toFixed(3)})`;
          ctx.shadowBlur = idx === 0 ? 16 : 9;
          ctx.stroke();

          ctx.restore();
        });
      }

      // Draw luminous burst light particles & streak trails (additive light blending)
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      for (let i = burstParticlesRef.current.length - 1; i >= 0; i--) {
        const bp = burstParticlesRef.current[i];
        bp.life += dt;
        bp.x += bp.vx * dt;
        bp.y += bp.vy * dt;
        bp.vx *= Math.pow(0.965, dt);
        bp.vy *= Math.pow(0.965, dt);

        if (bp.life >= bp.maxLife) {
          burstParticlesRef.current.splice(i, 1);
          continue;
        }

        const alpha = Math.pow(1 - bp.life / bp.maxLife, 1.3);
        const rgb = bp.hue === 'white' ? '240, 255, 200' : '196, 248, 42';

        // Light streak tail
        ctx.beginPath();
        ctx.moveTo(bp.x, bp.y);
        ctx.lineTo(bp.x - bp.vx * (bp.trail * 0.32), bp.y - bp.vy * (bp.trail * 0.32));
        ctx.strokeStyle = `rgba(${rgb}, ${(alpha * 0.72).toFixed(3)})`;
        ctx.lineWidth = bp.size;
        ctx.lineCap = 'round';
        ctx.stroke();

        // Bright particle head
        ctx.beginPath();
        ctx.arc(bp.x, bp.y, bp.size * 0.9, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${rgb}, ${alpha.toFixed(3)})`;
        ctx.fill();
      }
      ctx.restore();

      // Glowing central AION "O" core dot
      if (ringAlphaFade > 0.01) {
        const coreSpring = ringOffsets[3];
        const corePulse =
          1 + Math.sin(now * 0.006) * 0.14 + (holdingRef.current ? 0.35 : 0);
        ctx.save();
        ctx.beginPath();
        ctx.arc(
          cx + coreSpring.x,
          cy + coreSpring.y,
          Math.max(4.5, baseRadius * 0.062) * corePulse,
          0,
          Math.PI * 2
        );
        ctx.fillStyle = `rgba(212, 255, 92, ${ringAlphaFade.toFixed(3)})`;
        ctx.shadowColor = `rgba(196, 248, 42, ${(0.9 * ringAlphaFade).toFixed(3)})`;
        ctx.shadowBlur = 20;
        ctx.fill();
        ctx.restore();
      }

      animationFrameId = window.requestAnimationFrame(draw);
    };

    animationFrameId = window.requestAnimationFrame(draw);

    return () => {
      window.cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('pointerup', handlePointerUp);
      window.removeEventListener('pointercancel', handlePointerUp);
    };
  }, [shouldReduceMotion]);

  const centerPrompt =
    locale === 'pt' ? 'clique no centro' : 'click the center';
  const enterAriaLabel =
    locale === 'pt' ? 'Entrar na AION' : 'Enter AION';

  return (
    <AnimatePresence>
      {!exiting && (
        <motion.div
          key="aion-preloader"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            transition: { duration: 0.6, ease: [0.76, 0, 0.24, 1] },
          }}
          className="fixed inset-0 z-50 bg-[#060706] flex flex-col items-center justify-center select-none overflow-hidden cursor-pointer"
          role="dialog"
          aria-modal="true"
          aria-label="AION"
        >
          {/* Full-screen Interactive Physics & Light-Particle Canvas */}
          <canvas
            ref={canvasRef}
            className="absolute inset-0 w-full h-full touch-none"
          />

          {/* Accessible invisible hit area centered directly over the AION O */}
          {readyToEnter && (
            <button
              type="button"
              onClick={enterSite}
              aria-label={enterAriaLabel}
              className="relative z-20 -mt-7 w-44 h-44 sm:w-56 sm:h-56 rounded-full bg-transparent focus-visible:outline-2 focus-visible:outline-[#C2F53B]"
            />
          )}

          {/* Subtle watermark status / center-click cue */}
          <div className="pointer-events-none absolute bottom-14 sm:bottom-16 inset-x-6 flex flex-col items-center z-20">
            <AnimatePresence mode="wait">
              {readyToEnter ? (
                <motion.p
                  key="ready-watermark"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: [0.22, 0.44, 0.22] }}
                  exit={{ opacity: 0 }}
                  transition={{
                    duration: 3.2,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                  className="font-display text-xs tracking-[0.28em] text-[#C2F53B] lowercase"
                >
                  {centerPrompt}
                </motion.p>
              ) : (
                <motion.div
                  key="loading-bar"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.22 }}
                  className="flex flex-col items-center gap-2.5"
                >
                  <span className="font-mono text-xs text-[#C2F53B]/55 tabular-nums tracking-[0.2em]">
                    {String(progress).padStart(2, '0')}%
                  </span>
                  <div className="w-32 h-px bg-[#1A1F1A] overflow-hidden">
                    <div
                      className="h-full bg-[#C2F53B]/70 transition-transform duration-150 ease-out origin-left"
                      style={{ transform: `scaleX(${progress / 100})` }}
                    />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
