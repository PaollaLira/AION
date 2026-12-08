import React, { useEffect, useRef } from 'react';

interface TrailPoint {
  x: number;
  y: number;
  life: number;
}

interface MicroSpark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  life: number;
  maxLife: number;
}

const INTERACTIVE_SELECTOR =
  'a, button, input, textarea, select, [role="button"], label';

/**
 * Compact Lusion-inspired lime-green cursor light.
 * Stays tight and crisp so underlying typography never washes out,
 * leaves a delicate fluid tail on motion, and comes alive with a subtle
 * organic floating motion whenever hovering over clickable elements.
 */
export function AionCursorLight() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const isFinePointer = window.matchMedia(
      '(pointer: fine) and (hover: hover)'
    ).matches;
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (!isFinePointer || prefersReducedMotion) {
      return;
    }

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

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

    const state = {
      targetX: -200,
      targetY: -200,
      baseX: -200,
      baseY: -200,
      renderX: -200,
      renderY: -200,
      prevRenderX: -200,
      prevRenderY: -200,
      visible: false,
      opacity: 0,
      hovering: false,
      hoverProgress: 0,
      pressing: false,
      pressProgress: 0,
      hoverPhase: 0,
    };

    const trail: TrailPoint[] = [];
    const sparks: MicroSpark[] = [];

    const checkInteractive = (target: EventTarget | null) => {
      if (!(target instanceof Element)) return false;
      return Boolean(target.closest(INTERACTIVE_SELECTOR));
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse' && e.pointerType !== 'pen') return;

      const firstMove = !state.visible;
      state.targetX = e.clientX;
      state.targetY = e.clientY;
      state.hovering = checkInteractive(e.target);

      if (firstMove) {
        state.baseX = e.clientX;
        state.baseY = e.clientY;
        state.renderX = e.clientX;
        state.renderY = e.clientY;
        state.prevRenderX = e.clientX;
        state.prevRenderY = e.clientY;
        state.visible = true;
      }
    };

    const handlePointerDown = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse' && e.pointerType !== 'pen') return;
      state.pressing = true;
      state.targetX = e.clientX;
      state.targetY = e.clientY;

      // Crisp micro-sparks on click
      for (let i = 0; i < 5; i++) {
        const angle = (Math.PI * 2 * i) / 5 + Math.random() * 0.5;
        const speed = 0.9 + Math.random() * 1.4;
        sparks.push({
          x: state.renderX,
          y: state.renderY,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          size: 1.0 + Math.random() * 0.8,
          life: 0,
          maxLife: 18 + Math.random() * 10,
        });
      }
    };

    const handlePointerUp = () => {
      state.pressing = false;
    };

    const handleMouseLeave = () => {
      state.visible = false;
      state.hovering = false;
      state.pressing = false;
    };

    const handleWindowBlur = () => {
      state.visible = false;
      state.hovering = false;
      state.pressing = false;
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointerdown', handlePointerDown, { passive: true });
    window.addEventListener('pointerup', handlePointerUp, { passive: true });
    document.documentElement.addEventListener('mouseleave', handleMouseLeave);
    window.addEventListener('blur', handleWindowBlur);

    let rafId = 0;
    let lastTime = performance.now();

    const render = (now: number) => {
      rafId = window.requestAnimationFrame(render);
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      ctx.clearRect(0, 0, width, height);

      const targetOpacity = state.visible ? 1 : 0;
      state.opacity += (targetOpacity - state.opacity) * 0.16;

      if (state.opacity < 0.005 && trail.length === 0 && sparks.length === 0) {
        return;
      }

      // Snappy follow for the base cursor position
      state.baseX += (state.targetX - state.baseX) * 0.34;
      state.baseY += (state.targetY - state.baseY) * 0.34;

      state.hoverProgress +=
        ((state.hovering ? 1 : 0) - state.hoverProgress) * 0.14;
      state.pressProgress +=
        ((state.pressing ? 1 : 0) - state.pressProgress) * 0.24;

      // Subtle living motion when resting over clickable elements
      state.hoverPhase += dt * (2.6 + state.hoverProgress * 3.4);
      const hoverAmplitude = state.hoverProgress * (1 - state.pressProgress * 0.45);
      const hoverOffsetX =
        (Math.cos(state.hoverPhase * 1.15) * 6.5 +
          Math.sin(state.hoverPhase * 2.1) * 2.2) *
        hoverAmplitude;
      const hoverOffsetY =
        (Math.sin(state.hoverPhase * 1.55) * 5.2 +
          Math.cos(state.hoverPhase * 0.85) * 1.8) *
        hoverAmplitude;

      state.renderX = state.baseX + hoverOffsetX;
      state.renderY = state.baseY + hoverOffsetY;

      const moveDist = Math.hypot(
        state.renderX - state.prevRenderX,
        state.renderY - state.prevRenderY
      );
      state.prevRenderX = state.renderX;
      state.prevRenderY = state.renderY;

      // Compact luminous tail on movement (including gentle hover orbit)
      if (state.visible && moveDist > 0.35) {
        trail.push({
          x: state.renderX,
          y: state.renderY,
          life: 1,
        });
        if (trail.length > 16) {
          trail.shift();
        }
      }

      ctx.save();

      // 1. Delicate compact lime tail
      for (let i = trail.length - 1; i >= 0; i--) {
        const p = trail[i];
        p.life -= 0.075;

        if (p.life <= 0) {
          trail.splice(i, 1);
          continue;
        }

        const r = 1.6 + p.life * 4.8;
        const a = p.life * p.life * 0.28 * state.opacity;
        const tGrad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, r);
        tGrad.addColorStop(0, `rgba(218, 255, 118, ${a})`);
        tGrad.addColorStop(0.5, `rgba(194, 245, 59, ${a * 0.5})`);
        tGrad.addColorStop(1, 'rgba(194, 245, 59, 0)');

        ctx.fillStyle = tGrad;
        ctx.beginPath();
        ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
        ctx.fill();
      }

      // 2. Tight, crisp lime-green little light (no wide wash/halo over text)
      if (state.opacity > 0.005) {
        const hoverPulse =
          Math.sin(state.hoverPhase * 2.2) * 0.8 * state.hoverProgress;
        const glowRadius = Math.max(
          7,
          10.5 + state.hoverProgress * 2.2 + hoverPulse - state.pressProgress * 2.4
        );

        const glowGrad = ctx.createRadialGradient(
          state.renderX,
          state.renderY,
          0,
          state.renderX,
          state.renderY,
          glowRadius
        );
        glowGrad.addColorStop(0, `rgba(246, 255, 224, ${0.95 * state.opacity})`);
        glowGrad.addColorStop(0.32, `rgba(194, 245, 59, ${0.78 * state.opacity})`);
        glowGrad.addColorStop(0.7, `rgba(194, 245, 59, ${0.18 * state.opacity})`);
        glowGrad.addColorStop(1, 'rgba(194, 245, 59, 0)');

        ctx.fillStyle = glowGrad;
        ctx.beginPath();
        ctx.arc(state.renderX, state.renderY, glowRadius, 0, Math.PI * 2);
        ctx.fill();

        // Crisp bright pinpoint core
        const coreRadius = Math.max(
          1.5,
          2.2 + state.hoverProgress * 0.45 - state.pressProgress * 0.55
        );
        ctx.fillStyle = `rgba(250, 255, 236, ${0.96 * state.opacity})`;
        ctx.beginPath();
        ctx.arc(state.renderX, state.renderY, coreRadius, 0, Math.PI * 2);
        ctx.fill();
      }

      // 3. Subtle click sparks
      for (let i = sparks.length - 1; i >= 0; i--) {
        const sp = sparks[i];
        sp.life += 1;
        sp.x += sp.vx;
        sp.y += sp.vy;
        sp.vx *= 0.92;
        sp.vy *= 0.92;

        const progress = sp.life / sp.maxLife;
        if (progress >= 1) {
          sparks.splice(i, 1);
          continue;
        }

        const alpha = (1 - progress) * 0.7;
        ctx.fillStyle = `rgba(218, 255, 118, ${alpha})`;
        ctx.beginPath();
        ctx.arc(sp.x, sp.y, sp.size * (1 - progress * 0.4), 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.restore();
    };

    rafId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('pointerup', handlePointerUp);
      document.documentElement.removeEventListener(
        'mouseleave',
        handleMouseLeave
      );
      window.removeEventListener('blur', handleWindowBlur);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 z-[120] pointer-events-none"
    />
  );
}
