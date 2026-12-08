import React, { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'motion/react';
import {
  ArrowRight,
  ClipboardCheck,
  Check,
  ChevronLeft,
  ChevronRight,
  ShoppingBag,
  Smartphone,
  Sparkles,
} from 'lucide-react';
import { KineticText } from './KineticText';
import { DisciplineId, SiteCopy } from '../data/aionContent';

interface CapabilitiesSectionProps {
  copy: SiteCopy['capabilities'];
  onSelectDisciplineForContact: (discipline: DisciplineId) => void;
}

function DisciplineIcon({
  id,
  className = 'w-5 h-5',
}: {
  id: DisciplineId;
  className?: string;
}) {
  if (id === 'apps') return <Smartphone className={className} strokeWidth={1.75} />;
  if (id === 'vendas') return <ShoppingBag className={className} strokeWidth={1.75} />;
  return <ClipboardCheck className={className} strokeWidth={1.75} />;
}

function CardGeometryAccent({ id }: { id: DisciplineId }) {
  if (id === 'apps') {
    return (
      <svg
        viewBox="0 0 220 220"
        fill="none"
        aria-hidden="true"
        className="w-40 h-40 text-[#C2F53B] opacity-[0.13] pointer-events-none select-none"
      >
        <circle cx="130" cy="90" r="78" stroke="currentColor" strokeWidth="0.9" strokeDasharray="6 8" />
        <circle cx="130" cy="90" r="52" stroke="currentColor" strokeWidth="1" />
        <rect x="108" y="54" width="44" height="72" rx="8" stroke="currentColor" strokeWidth="1.15" />
        <line x1="122" y1="116" x2="138" y2="116" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
      </svg>
    );
  }

  if (id === 'vendas') {
    return (
      <svg
        viewBox="0 0 220 220"
        fill="none"
        aria-hidden="true"
        className="w-40 h-40 text-[#C2F53B] opacity-[0.13] pointer-events-none select-none"
      >
        <circle cx="130" cy="90" r="74" stroke="currentColor" strokeWidth="0.9" />
        <ellipse cx="130" cy="90" rx="34" ry="74" stroke="currentColor" strokeWidth="0.9" />
        <line x1="56" y1="90" x2="204" y2="90" stroke="currentColor" strokeWidth="0.9" />
        <line x1="68" y1="56" x2="192" y2="56" stroke="currentColor" strokeWidth="0.85" strokeDasharray="4 6" />
        <circle cx="164" cy="56" r="3.5" fill="currentColor" />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 220 220"
      fill="none"
      aria-hidden="true"
      className="w-40 h-40 text-[#C2F53B] opacity-[0.13] pointer-events-none select-none"
    >
      <rect x="78" y="38" width="104" height="110" rx="12" stroke="currentColor" strokeWidth="1" />
      <rect x="110" y="28" width="40" height="18" rx="5" stroke="currentColor" strokeWidth="1" />
      <line x1="98" y1="74" x2="162" y2="74" stroke="currentColor" strokeWidth="1" strokeLinecap="round" />
      <line x1="98" y1="96" x2="152" y2="96" stroke="currentColor" strokeWidth="1" strokeLinecap="round" />
      <line x1="98" y1="118" x2="138" y2="118" stroke="currentColor" strokeWidth="1" strokeLinecap="round" />
      <circle cx="158" cy="118" r="5" fill="currentColor" />
    </svg>
  );
}

export function CapabilitiesSection({
  copy,
  onSelectDisciplineForContact,
}: CapabilitiesSectionProps) {
  const shouldReduceMotion = useReducedMotion();
  const stageRef = useRef<HTMLDivElement | null>(null);
  const wheelCooldownRef = useRef(0);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);

  const [activeIndex, setActiveIndex] = useState(0);
  const [stageWidth, setStageWidth] = useState(0);

  const [activeModuleByDiscipline, setActiveModuleByDiscipline] = useState<
    Record<DisciplineId, string>
  >({
    apps: copy.disciplines[0].modules[0].id,
    vendas: copy.disciplines[1].modules[0].id,
    sistemas: copy.disciplines[2].modules[0].id,
  });

  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;

    const measure = () => setStageWidth(el.clientWidth);
    measure();

    const observer =
      typeof ResizeObserver !== 'undefined' ? new ResizeObserver(measure) : null;
    observer?.observe(el);
    window.addEventListener('resize', measure, { passive: true });
    return () => {
      observer?.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, []);

  useEffect(() => {
    setActiveModuleByDiscipline((prev) => ({
      apps: copy.disciplines[0].modules.some((m) => m.id === prev.apps)
        ? prev.apps
        : copy.disciplines[0].modules[0].id,
      vendas: copy.disciplines[1].modules.some((m) => m.id === prev.vendas)
        ? prev.vendas
        : copy.disciplines[1].modules[0].id,
      sistemas: copy.disciplines[2].modules.some((m) => m.id === prev.sistemas)
        ? prev.sistemas
        : copy.disciplines[2].modules[0].id,
    }));
  }, [copy]);

  // Subtle 3D tilt & specular glass sheen on the active foreground card.
  // Importantly, inner buttons stay flat in the card's hit-plane (no translateZ
  // offset or parent drag hijacking) so 100% of every button is reliably clickable.
  const rawTiltX = useMotionValue(0);
  const rawTiltY = useMotionValue(0);
  const rawSpotX = useMotionValue(50);
  const rawSpotY = useMotionValue(18);

  const tiltX = useSpring(rawTiltX, { stiffness: 190, damping: 24, mass: 0.5 });
  const tiltY = useSpring(rawTiltY, { stiffness: 190, damping: 24, mass: 0.5 });
  const smoothSpotX = useSpring(rawSpotX, { stiffness: 180, damping: 24 });
  const smoothSpotY = useSpring(rawSpotY, { stiffness: 180, damping: 24 });

  const sheenBg = useMotionTemplate`radial-gradient(420px circle at ${smoothSpotX}% ${smoothSpotY}%, rgba(194, 245, 59, 0.12), rgba(194, 245, 59, 0.03) 42%, transparent 72%)`;

  const total = copy.disciplines.length;

  const selectIndex = (nextIndex: number) => {
    const normalized = ((nextIndex % total) + total) % total;
    rawTiltX.set(0);
    rawTiltY.set(0);
    setActiveIndex(normalized);
  };

  // Horizontal trackpad / Shift+wheel navigation (vertical scroll stays free)
  const handleStageWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    const horizontalDelta =
      Math.abs(e.deltaX) > Math.abs(e.deltaY)
        ? e.deltaX
        : e.shiftKey
        ? e.deltaY
        : 0;

    if (Math.abs(horizontalDelta) < 24) return;

    const now = performance.now();
    if (now < wheelCooldownRef.current) return;

    wheelCooldownRef.current = now + 420;
    if (horizontalDelta > 0) {
      selectIndex(activeIndex + 1);
    } else {
      selectIndex(activeIndex - 1);
    }
  };

  // Native touch swipe for mobile phones without ever blocking button taps
  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    const t = e.touches[0];
    if (!t) return;
    touchStartRef.current = { x: t.clientX, y: t.clientY };
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    const start = touchStartRef.current;
    touchStartRef.current = null;
    const t = e.changedTouches[0];
    if (!start || !t) return;

    const dx = t.clientX - start.x;
    const dy = t.clientY - start.y;

    // Only trigger swipe when clearly horizontal (> 48px and more horizontal than vertical)
    if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.25) {
      if (dx < 0) {
        selectIndex(activeIndex + 1);
      } else {
        selectIndex(activeIndex - 1);
      }
    }
  };

  const handleActivePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (shouldReduceMotion || e.pointerType !== 'mouse') return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;

    rawTiltY.set((px - 0.5) * 6.5);
    rawTiltX.set((0.5 - py) * 5);
    rawSpotX.set(px * 100);
    rawSpotY.set(py * 100);
  };

  const handleActivePointerLeave = () => {
    rawTiltX.set(0);
    rawTiltY.set(0);
    rawSpotX.set(50);
    rawSpotY.set(18);
  };

  // Circular relative position in [-1, 0, +1]
  const getRelativeSlot = (idx: number) => {
    let diff = idx - activeIndex;
    if (diff > total / 2) diff -= total;
    if (diff < -total / 2) diff += total;
    return diff;
  };

  const stripLeadingNumber = (tag: string) => tag.replace(/^\d+\s*·\s*/, '');
  const isMobileStage = stageWidth > 0 && stageWidth < 560;
  const sideShiftPx = isMobileStage
    ? 0
    : Math.min(126, Math.round((stageWidth || 720) * 0.17));

  return (
    <section id="solucoes" className="relative z-10 scroll-mt-16 py-14 lg:py-24 overflow-x-clip">
      <div className="max-w-[1280px] mx-auto px-6">
        {/* Section Header */}
        <div className="max-w-2xl mb-8 lg:mb-12">
          <p className="text-sm text-[#9EA89E] mb-1.5">{copy.kicker}</p>
          <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight text-[#F4F6F4] leading-tight">
            {copy.heading}
          </h2>
        </div>

        {/* Left Index Menu + Right 3D Spatial Horizontal Carousel */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-7 lg:gap-10 items-center">
          {/* LEFT: Editorial Interactive Side Menu */}
          <aside className="md:col-span-4 flex flex-col">
            <div className="flex items-center justify-between pb-3 border-b border-[#1E241E]">
              <span className="text-xs font-mono uppercase tracking-[0.14em] text-[#7D877D]">
                {copy.indexLabel}
              </span>
              <span className="text-xs font-mono tabular-nums text-[#C2F53B]">
                0{activeIndex + 1} / 0{total}
              </span>
            </div>

            <nav
              aria-label={copy.indexLabel}
              className="flex flex-col"
              onKeyDown={(e) => {
                if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
                  e.preventDefault();
                  selectIndex(activeIndex + 1);
                } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
                  e.preventDefault();
                  selectIndex(activeIndex - 1);
                }
              }}
            >
              {copy.disciplines.map((item, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => selectIndex(idx)}
                    aria-current={isActive ? 'true' : undefined}
                    className={`group relative w-full text-left py-3.5 sm:py-4 pl-4 pr-2 border-b border-[#191E19] transition-colors flex items-center justify-between gap-3 ${
                      isActive ? 'bg-[#0D100D]/70' : 'hover:bg-[#0B0E0B]/55'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="aion-solutions-rail"
                        transition={{ type: 'spring', stiffness: 380, damping: 34 }}
                        className="absolute left-0 top-2.5 bottom-2.5 w-[2px] bg-[#C2F53B]"
                      />
                    )}

                    <div className="min-w-0">
                      <div className="flex items-baseline gap-3">
                        <span
                          className={`text-xs font-mono tabular-nums transition-colors ${
                            isActive
                              ? 'text-[#C2F53B]'
                              : 'text-[#6C766C] group-hover:text-[#9EA89E]'
                          }`}
                        >
                          {item.number}
                        </span>
                        <span
                          className={`font-display text-base lg:text-[1.08rem] font-semibold leading-snug transition-colors ${
                            isActive
                              ? 'text-[#F4F6F4]'
                              : 'text-[#8D978D] group-hover:text-[#D2DBD2]'
                          }`}
                        >
                          <KineticText
                            text={item.title}
                            accentClassName="text-[#C2F53B]"
                          />
                        </span>
                      </div>
                      <p
                        className={`mt-0.5 pl-7 text-xs font-mono transition-colors ${
                          isActive ? 'text-[#9EA89E]' : 'text-[#5C665C]'
                        }`}
                      >
                        {stripLeadingNumber(item.tagLine)}
                      </p>
                    </div>

                    <ArrowRight
                      className={`w-4 h-4 shrink-0 transition-all duration-200 ${
                        isActive
                          ? 'text-[#C2F53B] translate-x-0 opacity-100'
                          : 'text-[#5C665C] -translate-x-1 opacity-0 group-hover:opacity-80 group-hover:translate-x-0'
                      }`}
                    />
                  </button>
                );
              })}
            </nav>

            {/* Horizontal Stepper Controls & Interactive 3-Segment Indicator */}
            <div className="mt-4 sm:mt-5 flex items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => selectIndex(activeIndex - 1)}
                  aria-label={copy.prevLabel}
                  className="group w-9 h-9 rounded-lg bg-[#0E110E] border border-[#1F251F] hover:border-[#C2F53B]/50 text-[#9EA89E] hover:text-[#C2F53B] flex items-center justify-center transition-colors"
                >
                  <ChevronLeft className="w-4 h-4 transition-transform group-hover:-translate-x-0.5" />
                </button>
                <button
                  type="button"
                  onClick={() => selectIndex(activeIndex + 1)}
                  aria-label={copy.nextLabel}
                  className="group w-9 h-9 rounded-lg bg-[#0E110E] border border-[#1F251F] hover:border-[#C2F53B]/50 text-[#9EA89E] hover:text-[#C2F53B] flex items-center justify-center transition-colors"
                >
                  <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                </button>
              </div>

              <div className="flex-1 grid grid-cols-3 gap-1.5">
                {copy.disciplines.map((d, segIdx) => {
                  const activeSeg = segIdx === activeIndex;
                  return (
                    <button
                      key={d.id}
                      type="button"
                      onClick={() => selectIndex(segIdx)}
                      aria-label={`${d.number}. ${d.title}`}
                      className="py-2 group"
                    >
                      <span className="block h-[3px] w-full bg-[#191E19] rounded-full overflow-hidden">
                        <span
                          className={`block h-full rounded-full transition-all duration-300 ${
                            activeSeg
                              ? 'w-full bg-[#C2F53B]'
                              : 'w-0 group-hover:w-full bg-[#C2F53B]/45'
                          }`}
                        />
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </aside>

          {/* RIGHT: Sculptural 3D Spatial Horizontal Carousel (Clean Hit-Testing & Full Mobile Adaptation) */}
          <div
            ref={stageRef}
            onWheel={handleStageWheel}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            className="md:col-span-8 relative min-w-0 py-2 sm:py-4"
          >
            {/* Subtle ambient floor shadow beneath the floating center card */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 -translate-x-1/2 bottom-0 w-[78%] h-10 rounded-full blur-2xl opacity-50"
              style={{
                background:
                  'radial-gradient(ellipse at center, rgba(194,245,59,0.18) 0%, rgba(0,0,0,0.9) 58%, transparent 80%)',
              }}
            />

            {/* CSS Grid keeps all 3 cards overlaid with consistent height & clean 2D z-index isolation */}
            <div className="grid items-center justify-items-center relative">
              {copy.disciplines.map((discipline, idx) => {
                const slot = getRelativeSlot(idx); // -1 (left), 0 (center), +1 (right)
                const isActive = slot === 0;
                const currentModuleId = activeModuleByDiscipline[discipline.id];
                const currentModule =
                  discipline.modules.find((m) => m.id === currentModuleId) ??
                  discipline.modules[0];

                return (
                  <motion.div
                    key={discipline.id}
                    initial={false}
                    animate={
                      shouldReduceMotion || isMobileStage
                        ? {
                            x: isActive ? 0 : slot * 40,
                            scale: isActive ? 1 : 0.96,
                            rotateY: 0,
                            opacity: isActive ? 1 : 0,
                          }
                        : {
                            x: slot * sideShiftPx,
                            scale: isActive ? 1 : 0.85,
                            rotateY: slot * -24,
                            opacity: isActive ? 1 : 0.46,
                          }
                    }
                    whileHover={
                      !isActive && !shouldReduceMotion && !isMobileStage
                        ? {
                            opacity: 0.78,
                            scale: 0.875,
                            rotateY: slot * -18,
                          }
                        : undefined
                    }
                    transition={{
                      type: 'spring',
                      stiffness: 235,
                      damping: 27,
                      mass: 0.88,
                    }}
                    onClick={() => {
                      if (!isActive && !isMobileStage) {
                        selectIndex(idx);
                      }
                    }}
                    style={{
                      transformPerspective: 1400,
                      width: isMobileStage ? '100%' : '85%',
                      zIndex: isActive ? 30 : 10,
                    }}
                    className={`col-start-1 row-start-1 will-change-transform ${
                      isActive
                        ? 'pointer-events-auto'
                        : isMobileStage
                        ? 'pointer-events-none'
                        : 'pointer-events-auto cursor-pointer'
                    }`}
                  >
                    {/* Interactive 3D tilt wrapper for the active foreground card */}
                    <motion.article
                      onPointerMove={isActive ? handleActivePointerMove : undefined}
                      onPointerLeave={isActive ? handleActivePointerLeave : undefined}
                      style={
                        isActive && !shouldReduceMotion && !isMobileStage
                          ? {
                              transformPerspective: 1400,
                              rotateX: tiltX,
                              rotateY: tiltY,
                            }
                          : undefined
                      }
                      className={`relative rounded-2xl overflow-hidden border p-5 sm:p-7 flex flex-col justify-between gap-5 min-h-[430px] sm:min-h-[445px] transition-colors duration-300 ${
                        isActive
                          ? 'bg-gradient-to-br from-[#121712] via-[#0B0E0B] to-[#080A08] border-[#2C382A] shadow-[0_32px_90px_rgba(0,0,0,0.78),0_0_0_1px_rgba(194,245,59,0.08)]'
                          : 'bg-[#090B09]/95 border-[#1C231C] shadow-[0_18px_50px_rgba(0,0,0,0.65)]'
                      }`}
                    >
                      {/* Specular glass light sheen tracking the pointer */}
                      {isActive && !shouldReduceMotion && !isMobileStage && (
                        <motion.div
                          aria-hidden="true"
                          style={{ background: sheenBg }}
                          className="pointer-events-none absolute inset-0 z-0"
                        />
                      )}

                      {/* Crisp metallic lime top bevel */}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-0 top-0 h-px"
                        style={{
                          background: isActive
                            ? 'linear-gradient(90deg, rgba(194,245,59,0.72) 0%, rgba(194,245,59,0.18) 55%, rgba(255,255,255,0.05) 100%)'
                            : 'linear-gradient(90deg, rgba(194,245,59,0.22) 0%, transparent 70%)',
                        }}
                      />

                      {/* Subtle wireframe geometry watermark */}
                      <div className="hidden sm:block absolute top-2 right-2 pointer-events-none z-0">
                        <CardGeometryAccent id={discipline.id} />
                      </div>

                      {/* Card Content */}
                      <div
                        className={`relative z-20 ${
                          !isActive ? 'pointer-events-none select-none' : ''
                        }`}
                      >
                        {/* Meta Row */}
                        <div className="flex items-center justify-between gap-4 mb-3">
                          <div className="flex items-center gap-2.5 text-[#C2F53B]">
                            <DisciplineIcon id={discipline.id} />
                            <span className="text-xs font-mono tabular-nums text-[#9EA89E]">
                              {discipline.tagLine}
                            </span>
                          </div>
                          <span className="text-xs font-mono tabular-nums text-[#6C766C]">
                            {discipline.number} / 0{total}
                          </span>
                        </div>

                        {/* Title & Summary */}
                        <h3 className="font-display text-xl sm:text-[1.68rem] font-semibold text-[#F4F6F4] tracking-tight max-w-lg">
                          {discipline.title}
                        </h3>

                        <p className="mt-2 text-xs sm:text-sm text-[#A6B0A6] leading-relaxed max-w-xl sm:min-h-[2.7rem]">
                          {discipline.summary}
                        </p>

                        {/* Clean Hairline Module Explorer */}
                        <div className="mt-5 pt-4 border-t border-[#1D241D]">
                          <div className="flex flex-wrap gap-2 mb-3">
                            {discipline.modules.map((mod) => {
                              const selected = mod.id === currentModule.id;
                              return (
                                <button
                                  key={mod.id}
                                  type="button"
                                  tabIndex={isActive ? 0 : -1}
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    setActiveModuleByDiscipline((prev) => ({
                                      ...prev,
                                      [discipline.id]: mod.id,
                                    }));
                                  }}
                                  className={`group relative z-20 inline-flex items-center justify-center px-3.5 py-2 text-xs font-medium rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                                    selected
                                      ? 'bg-[#C2F53B] text-[#060706]'
                                      : 'bg-[#151A15] text-[#9EA89E] hover:bg-[#1B221B] hover:text-[#E5ECE5]'
                                  }`}
                                >
                                  <KineticText
                                    text={mod.label}
                                    accentClassName={
                                      selected ? 'text-[#060706]' : 'text-[#C2F53B]'
                                    }
                                  />
                                </button>
                              );
                            })}
                          </div>

                          <div className="min-h-[3.5rem] sm:min-h-[2.75rem] flex items-start">
                            <AnimatePresence mode="wait">
                              <motion.div
                                key={currentModule.id}
                                initial={{ opacity: 0, y: 4 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -3 }}
                                transition={{ duration: 0.14, ease: [0.16, 1, 0.3, 1] }}
                                className="w-full flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 sm:gap-4"
                              >
                                <p className="text-xs sm:text-[0.84rem] text-[#C2CCC2] leading-relaxed">
                                  {currentModule.description}
                                </p>
                                <span className="text-xs font-mono text-[#C2F53B] whitespace-nowrap shrink-0">
                                  {currentModule.highlight}
                                </span>
                              </motion.div>
                            </AnimatePresence>
                          </div>
                        </div>

                        {/* Clean Borderless Deliverables */}
                        <ul className="mt-4 pt-4 border-t border-[#1A201A] grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs text-[#D5DFD5]">
                          {discipline.deliverables.map((item) => (
                            <li key={item} className="flex items-start gap-2">
                              <Check className="w-3.5 h-3.5 text-[#C2F53B] shrink-0 mt-0.5" />
                              <span className="leading-snug">{item}</span>
                            </li>
                          ))}
                        </ul>

                        {/* Subtle 1-line AI Note */}
                        <div className="mt-4 flex items-start gap-2 text-xs text-[#B6C5B2]">
                          <Sparkles className="w-3.5 h-3.5 text-[#C2F53B] shrink-0 mt-0.5" />
                          <p className="leading-snug">{discipline.aiNote}</p>
                        </div>
                      </div>

                      {/* Card Footer */}
                      <div
                        className={`relative z-20 pt-4 border-t border-[#1D241D] flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4 ${
                          !isActive ? 'pointer-events-none select-none' : ''
                        }`}
                      >
                        <span className="text-xs text-[#7D877D]">
                          {discipline.footerNote}
                        </span>
                        <button
                          type="button"
                          tabIndex={isActive ? 0 : -1}
                          onClick={(e) => {
                            e.stopPropagation();
                            onSelectDisciplineForContact(discipline.id);
                          }}
                          className="group relative z-20 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[#C2F53B] hover:bg-[#D2FA62] text-[#060706] text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer w-full sm:w-auto"
                        >
                          <KineticText
                            text={discipline.ctaLabel}
                            accentClassName="text-[#060706]"
                          />
                          <ArrowRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5" />
                        </button>
                      </div>
                    </motion.article>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
