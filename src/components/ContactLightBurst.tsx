import { useEffect, useRef } from 'react';
import { useReducedMotion } from 'motion/react';

interface ContactLightBurstProps {
  /** Incrementing trigger key (fires when #contato enters view or on CTA jump) */
  triggerKey: number;
}

interface PulseWave {
  radius: number;
  maxRadius: number;
  alpha: number;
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
 * Full-intensity foreground light-burst overlay reproducing the exact AION
 * preloader portal explosion (expanding concentric AION O rings, triple
 * neon-lime shockwaves, radiant bloom flash, and 160 additive light-streak
 * particles) right when the Contact section comes into focus.
 */
export function ContactLightBurst({ triggerKey }: ContactLightBurstProps) {
  const shouldReduceMotion = useReducedMotion();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pulsesRef = useRef<PulseWave[]>([]);
  const particlesRef = useRef<BurstParticle[]>([]);
  const burstStartRef = useRef<number | null>(null);
  const rafRef = useRef<number>(0);

  useEffect(() => {
    if (shouldReduceMotion || triggerKey === 0) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    const width = Math.max(rect.width, 320);
    const height = Math.max(rect.height, 420);
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    // Center right across the upper-center of the Contact spotlight (heading + top of form)
    const cx = width * 0.5;
    const cy = Math.min(height * 0.24, 210);
    const baseRadius = Math.max(52, Math.min(width * 0.13, 98));

    // Triple concentric shockwave rings (matching AionPreloader)
    pulsesRef.current = [0.15, 0.45, 0.85].map((startFactor, idx) => ({
      radius: baseRadius * startFactor,
      maxRadius: Math.max(width, height) * 0.95,
      alpha: 0.98 - idx * 0.14,
    }));

    // 170 luminous light-streak particles bursting outward across the entire Contact section
    particlesRef.current = Array.from({ length: 170 }, (_, i) => {
      const angle = Math.random() * Math.PI * 2;
      const ringOrigin = [0.05, 0.45, 0.72, 1.0][i % 4] * baseRadius;
      const speed = 4.2 + Math.random() * 14.8;
      return {
        x: cx + Math.cos(angle) * ringOrigin,
        y: cy + Math.sin(angle) * ringOrigin,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        size: 1.5 + Math.random() * 2.8,
        life: 0,
        maxLife: 52 + Math.random() * 44,
        hue: i % 4 === 0 ? 'white' : 'lime',
        trail: 7 + Math.random() * 10,
      };
    });

    burstStartRef.current = null;
    let lastTime: number | null = null;

    const draw = (now: number) => {
      if (lastTime === null) lastTime = now;
      if (burstStartRef.current === null) burstStartRef.current = now;

      const dt = Math.max(0, Math.min((now - lastTime) / 16.667, 2.5));
      lastTime = now;

      ctx.clearRect(0, 0, width, height);

      // 1. Radiant radial bloom flash + expanding AION concentric O portal rings (1050ms)
      let portalActive = false;
      const elapsed = Math.max(0, Math.min((now - burstStartRef.current) / 1050, 1));
      if (elapsed < 1) {
        portalActive = true;

        // Bright radial bloom flash
        const bloomIntensity = Math.max(0, Math.sin(elapsed * Math.PI) * 0.72);
        const auraRadius = Math.max(10, baseRadius * (1.9 + elapsed * 8.2));
        const grad = ctx.createRadialGradient(cx, cy, 4, cx, cy, auraRadius);
        grad.addColorStop(
          0,
          `rgba(232, 255, 140, ${(bloomIntensity * 0.92).toFixed(3)})`
        );
        grad.addColorStop(
          0.35,
          `rgba(196, 248, 42, ${(bloomIntensity * 0.48).toFixed(3)})`
        );
        grad.addColorStop(1, 'rgba(6, 7, 6, 0)');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, width, height);

        // Expanding 3-ring AION "O" dissolving outward just like the opening portal
        const ringAlpha = Math.max(0, 1 - elapsed * 1.25);
        if (ringAlpha > 0.01) {
          const portalExpand = 1 + elapsed * 3.1;
          const ringSpecs = [
            { r: baseRadius, bold: 3.6, dir: 1 },
            { r: baseRadius * 0.74, bold: 2.8, dir: -1 },
            { r: baseRadius * 0.48, bold: 2.0, dir: 1 },
          ];
          ringSpecs.forEach((spec, idx) => {
            ctx.save();
            ctx.translate(cx, cy);
            ctx.scale(portalExpand, portalExpand);
            ctx.rotate(elapsed * 2.4 * spec.dir + idx * 0.8);

            ctx.beginPath();
            ctx.arc(0, 0, Math.max(1, spec.r), 0, Math.PI * 2);
            ctx.strokeStyle = `rgba(196, 248, 42, ${(ringAlpha * 0.35).toFixed(3)})`;
            ctx.lineWidth = 1.2;
            ctx.stroke();

            ctx.beginPath();
            ctx.arc(0, 0, Math.max(1, spec.r), 0, Math.PI);
            ctx.strokeStyle = `rgba(196, 248, 42, ${(ringAlpha * 0.92).toFixed(3)})`;
            ctx.lineWidth = spec.bold;
            ctx.lineCap = 'round';
            ctx.shadowColor = `rgba(196, 248, 42, ${(ringAlpha * 0.7).toFixed(3)})`;
            ctx.shadowBlur = idx === 0 ? 18 : 10;
            ctx.stroke();
            ctx.restore();
          });
        }
      }

      // 2. Triple expanding neon-lime shockwave waves
      for (let i = pulsesRef.current.length - 1; i >= 0; i--) {
        const wave = pulsesRef.current[i];
        wave.radius = Math.max(1, wave.radius + 15.5 * dt);
        wave.alpha *= Math.pow(0.94, dt);

        if (wave.alpha <= 0.015 || wave.radius > wave.maxRadius) {
          pulsesRef.current.splice(i, 1);
          continue;
        }

        ctx.beginPath();
        ctx.arc(cx, cy, wave.radius, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(196, 248, 42, ${wave.alpha.toFixed(3)})`;
        ctx.lineWidth = 2.4;
        ctx.stroke();
      }

      // 3. 160 additive luminous streak particles
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      for (let i = particlesRef.current.length - 1; i >= 0; i--) {
        const bp = particlesRef.current[i];
        bp.life += dt;
        bp.x += bp.vx * dt;
        bp.y += bp.vy * dt;
        bp.vx *= Math.pow(0.964, dt);
        bp.vy *= Math.pow(0.964, dt);

        if (bp.life >= bp.maxLife) {
          particlesRef.current.splice(i, 1);
          continue;
        }

        const alpha = Math.pow(1 - bp.life / bp.maxLife, 1.25);
        const rgb = bp.hue === 'white' ? '245, 255, 210' : '196, 248, 42';

        ctx.beginPath();
        ctx.moveTo(bp.x, bp.y);
        ctx.lineTo(
          bp.x - bp.vx * (bp.trail * 0.35),
          bp.y - bp.vy * (bp.trail * 0.35)
        );
        ctx.strokeStyle = `rgba(${rgb}, ${(alpha * 0.85).toFixed(3)})`;
        ctx.lineWidth = bp.size;
        ctx.lineCap = 'round';
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(bp.x, bp.y, bp.size * 0.95, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${rgb}, ${alpha.toFixed(3)})`;
        ctx.fill();
      }
      ctx.restore();

      if (
        portalActive ||
        pulsesRef.current.length > 0 ||
        particlesRef.current.length > 0
      ) {
        rafRef.current = window.requestAnimationFrame(draw);
      } else {
        ctx.clearRect(0, 0, width, height);
      }
    };

    window.cancelAnimationFrame(rafRef.current);
    rafRef.current = window.requestAnimationFrame(draw);

    return () => {
      window.cancelAnimationFrame(rafRef.current);
    };
  }, [triggerKey, shouldReduceMotion]);

  if (shouldReduceMotion) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 w-full h-full z-30"
    />
  );
}
