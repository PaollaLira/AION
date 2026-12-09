import { useEffect, useRef, useState, type PointerEvent, type WheelEvent } from 'react';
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
  ChevronLeft,
  ChevronRight,
  ShoppingBag,
  Smartphone,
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
  const dragStartRef = useRef<{ x: number; y: number; active: boolean } | null>(null);
  const didDragSwipeRef = useRef(false);

  const [activeIndex, setActiveIndex] = useState(0);
  const [stageWidth, setStageWidth] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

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
  // Inner buttons stay flat in the card's hit-plane so 100% of every button is reliably clickable.
  const rawTiltX = useMotionValue(0);
  const rawTiltY = useMotionValue(0);
  const rawSpotX = useMotionValue(50);
  const rawSpotY = useMotionValue(18);

  const tiltX = useSpring(rawTiltX, { stiffness: 190, damping: 24, mass: 0.5 });
  const tiltY = useSpring(rawTiltY, { stiffness: 190, damping: 24, mass: 0.5 });
  const smoothSpotX = useSpring(rawSpotX, { stiffness: 180, damping: 24 });
  const smoothSpotY = useSpring(rawSpotY, { stiffness: 180, damping: 24 });

  const sheenBg = useMotionTemplate`radial-gradient(460px circle at ${smoothSpotX}% ${smoothSpotY}%, rgba(194, 245, 59, 0.12), rgba(194, 245, 59, 0.03) 42%, transparent 72%)`;

  const total = copy.disciplines.length;

  const selectIndex = (nextIndex: number) => {
    const normalized = ((nextIndex % total) + total) % total;
    rawTiltX.set(0);
    rawTiltY.set(0);
    setActiveIndex(normalized);
  };

  // Horizontal trackpad / Shift+wheel navigation (vertical scroll stays free)
  const handleStageWheel = (e: WheelEvent<HTMLDivElement>) => {
    const horizontalDelta =
      Math.abs(e.deltaX) > Math.abs(e.deltaY)
        ? e.deltaX
        : e.shiftKey
        ? e.deltaY
        : 0;

    if (Math.abs(horizontalDelta) < 22) return;

    const now = performance.now();
    if (now < wheelCooldownRef.current) return;

    wheelCooldownRef.current = now + 380;
    if (horizontalDelta > 0) {
      selectIndex(activeIndex + 1);
    } else {
      selectIndex(activeIndex - 1);
    }
  };

  // Unified mouse click-and-drag + touch swipe (never blocks button clicks!)
  const handleStagePointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    if ((e.target as HTMLElement)?.closest('button, a')) return;
    didDragSwipeRef.current = false;
    dragStartRef.current = { x: e.clientX, y: e.clientY, active: true };
  };

  const handleStagePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    const start = dragStartRef.current;
    if (!start || !start.active) return;

    const dx = e.clientX - start.x;
    const dy = e.clientY - start.y;

    if (Math.abs(dx) > 10 && Math.abs(dx) > Math.abs(dy) * 1.1) {
      if (!isDragging) setIsDragging(true);
      if (!shouldReduceMotion) {
        const clamped = Math.max(-1, Math.min(1, dx / 130));
        rawTiltY.set(clamped * 11);
      }
    }
  };

  const finishStageDrag = (clientX: number, clientY: number) => {
    const start = dragStartRef.current;
    dragStartRef.current = null;
    setIsDragging(false);
    rawTiltY.set(0);
    if (!start || !start.active) return;

    const dx = clientX - start.x;
    const dy = clientY - start.y;

    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.15) {
      didDragSwipeRef.current = true;
      if (dx < 0) {
        selectIndex(activeIndex + 1);
      } else {
        selectIndex(activeIndex - 1);
      }
    }
  };

  const handleStagePointerUp = (e: PointerEvent<HTMLDivElement>) => {
    finishStageDrag(e.clientX, e.clientY);
  };

  const handleStagePointerCancel = () => {
    dragStartRef.current = null;
    setIsDragging(false);
    rawTiltY.set(0);
  };

  const handleActivePointerMove = (e: PointerEvent<HTMLElement>) => {
    if (shouldReduceMotion || e.pointerType !== 'mouse' || isDragging) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;

    rawTiltY.set((px - 0.5) * 6.5);
    rawTiltX.set((0.5 - py) * 5);
    rawSpotX.set(px * 100);
    rawSpotY.set(py * 100);
  };

  const handleActivePointerLeave = () => {
    if (isDragging) return;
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

  const isMobileStage = stageWidth > 0 && stageWidth < 640;
  const sideShiftPx = isMobileStage
    ? Math.max(52, Math.round((stageWidth || 360) * 0.23))
    : Math.min(295, Math.round((stageWidth || 1040) * 0.27));

  return (
    <section
      id="solucoes"
      className="relative z-10 scroll-mt-16 py-14 lg:py-24 overflow-x-clip"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        {/* Clean Header + Minimal Stepper Arrows (No Top Tab Windows) */}
        <div className="flex items-end justify-between gap-4 mb-7 sm:mb-10">
          <div className="max-w-4xl">
            <p className="text-sm sm:text-base text-[#9EA89E] mb-2">{copy.kicker}</p>
            <h2 className="font-display text-[1.95rem] sm:text-[2.65rem] lg:text-[3.15rem] font-semibold tracking-tight text-[#F4F6F4] leading-[1.12]">
              {copy.heading}
            </h2>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => selectIndex(activeIndex - 1)}
              aria-label={copy.prevLabel}
              className="group w-9 h-9 rounded-lg bg-[#0E110E] border border-[#1F251F] hover:border-[#C2F53B]/55 text-[#9EA89E] hover:text-[#C2F53B] flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4 transition-transform group-hover:-translate-x-0.5" />
            </button>
            <button
              type="button"
              onClick={() => selectIndex(activeIndex + 1)}
              aria-label={copy.nextLabel}
              className="group w-9 h-9 rounded-lg bg-[#0E110E] border border-[#1F251F] hover:border-[#C2F53B]/55 text-[#9EA89E] hover:text-[#C2F53B] flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
            </button>
          </div>
        </div>

        {/* Full-Width Centered 3D Spatial Horizontal Carousel (Mouse Drag + Touch Swipe + Side Card Click) */}
        <div
          ref={stageRef}
          onWheel={handleStageWheel}
          onPointerDown={handleStagePointerDown}
          onPointerMove={handleStagePointerMove}
          onPointerUp={handleStagePointerUp}
          onPointerCancel={handleStagePointerCancel}
          onPointerLeave={handleStagePointerCancel}
          className={`relative min-w-0 py-2 sm:py-5 select-none ${
            isDragging ? 'cursor-grabbing' : 'cursor-grab'
          }`}
        >
          {/* Subtle ambient floor shadow beneath the floating center card */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 -translate-x-1/2 bottom-0 w-[68%] h-10 rounded-full blur-2xl opacity-55"
            style={{
              background:
                'radial-gradient(ellipse at center, rgba(194,245,59,0.2) 0%, rgba(0,0,0,0.92) 58%, transparent 80%)',
            }}
          />

          {/* CSS Grid keeps all 3 cards overlaid with consistent fixed height & clean 2D z-index isolation */}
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
                    shouldReduceMotion
                      ? {
                          x: isActive ? 0 : slot * 40,
                          scale: isActive ? 1 : 0.96,
                          rotateY: 0,
                          opacity: isActive ? 1 : 0,
                        }
                      : {
                          x: slot * sideShiftPx,
                          scale: isActive ? 1 : 0.84,
                          rotateY: slot * (isMobileStage ? -22 : -26),
                          opacity: isActive ? 1 : isMobileStage ? 0.85 : 0.9,
                        }
                  }
                  whileHover={
                    !isActive && !shouldReduceMotion && !isMobileStage
                      ? {
                          opacity: 0.98,
                          scale: 0.865,
                          rotateY: slot * -21,
                        }
                      : undefined
                  }
                  transition={{
                    type: 'spring',
                    stiffness: isMobileStage ? 250 : 235,
                    damping: isMobileStage ? 26 : 27,
                    mass: 0.86,
                  }}
                  onClick={() => {
                    if (didDragSwipeRef.current) return;
                    if (!isActive) {
                      selectIndex(idx);
                    }
                  }}
                  style={{
                    transformPerspective: isMobileStage ? 920 : 1450,
                    width: isMobileStage ? '85%' : 'min(700px, 68%)',
                    zIndex: isActive ? 30 : 10,
                  }}
                  className={`col-start-1 row-start-1 will-change-transform pointer-events-auto ${
                    isActive ? '' : 'cursor-pointer'
                  }`}
                >
                  {/* Interactive 3D tilt wrapper for the active foreground card */}
                  <motion.article
                    onPointerMove={isActive ? handleActivePointerMove : undefined}
                    onPointerLeave={isActive ? handleActivePointerLeave : undefined}
                    style={
                      isActive && !shouldReduceMotion
                        ? {
                            transformPerspective: isMobileStage ? 920 : 1450,
                            rotateX: isMobileStage ? 0 : tiltX,
                            rotateY: tiltY,
                          }
                        : undefined
                    }
                    className={`relative rounded-2xl overflow-hidden border px-5 pt-5 pb-6 sm:px-8 sm:pt-7 sm:pb-8 flex flex-col justify-between gap-4 sm:gap-5 h-[425px] sm:h-[390px] transition-colors duration-300 ${
                      isActive
                        ? 'bg-gradient-to-br from-[#121712] via-[#0B0E0B] to-[#080A08] border-[#2C382A] shadow-[0_28px_72px_rgba(0,0,0,0.8),0_0_0_1px_rgba(194,245,59,0.09)]'
                        : 'bg-gradient-to-br from-[#151C15] via-[#0F140F] to-[#0A0D0A] border-[#354534] shadow-[0_18px_48px_rgba(0,0,0,0.72)]'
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
                          ? 'linear-gradient(90deg, rgba(194,245,59,0.75) 0%, rgba(194,245,59,0.18) 55%, rgba(255,255,255,0.05) 100%)'
                          : 'linear-gradient(90deg, rgba(194,245,59,0.42) 0%, rgba(194,245,59,0.12) 60%, transparent 100%)',
                      }}
                    />

                    {/* Subtle wireframe geometry watermark */}
                    <div className="hidden sm:block absolute top-2 right-2 pointer-events-none z-0">
                      <CardGeometryAccent id={discipline.id} />
                    </div>

                    {/* Card Content */}
                    <div
                      className={`relative z-20 transition-[filter,opacity] duration-300 ${
                        !isActive
                          ? 'pointer-events-none select-none blur-[3px] opacity-70'
                          : 'blur-0 opacity-100'
                      }`}
                    >
                      {/* Meta Row */}
                      <div className="flex items-center justify-between gap-2 mb-2 sm:mb-3">
                        <div className="flex items-center gap-2 text-[#C2F53B] min-w-0">
                          <DisciplineIcon
                            id={discipline.id}
                            className="w-4 h-4 sm:w-5 sm:h-5 shrink-0"
                          />
                          <span className="text-[11px] sm:text-xs font-mono tabular-nums text-[#9EA89E] truncate">
                            {discipline.tagLine}
                          </span>
                        </div>
                        <span className="text-[11px] sm:text-xs font-mono tabular-nums text-[#6C766C] shrink-0">
                          {discipline.number} / 0{total}
                        </span>
                      </div>

                      {/* Title & Summary */}
                      <h3 className="font-display text-[1.15rem] sm:text-[1.72rem] font-semibold text-[#F4F6F4] tracking-tight leading-snug max-w-lg">
                        {discipline.title}
                      </h3>

                      <p className="mt-1.5 sm:mt-2 text-xs sm:text-sm text-[#A6B0A6] leading-snug sm:leading-relaxed max-w-xl sm:min-h-[2.7rem]">
                        {discipline.summary}
                      </p>

                      {/* Clean Hairline Module Explorer */}
                      <div className="mt-3.5 pt-3 sm:mt-5 sm:pt-4 border-t border-[#1D241D]">
                        <div className="flex flex-wrap gap-1.5 sm:gap-2 mb-2.5 sm:mb-3">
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
                                className={`group relative z-20 inline-flex items-center justify-center px-2.5 py-1.5 sm:px-3.5 sm:py-2 text-[11px] sm:text-xs font-medium rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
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

                        <div className="h-[4.75rem] sm:h-[3.6rem] flex items-start">
                          <AnimatePresence mode="wait">
                            <motion.div
                              key={currentModule.id}
                              initial={{ opacity: 0, y: 4 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0, y: -3 }}
                              transition={{ duration: 0.14, ease: [0.16, 1, 0.3, 1] }}
                              className="w-full flex flex-col sm:flex-row sm:items-baseline justify-between gap-1.5 sm:gap-4"
                            >
                              <p className="text-xs sm:text-[0.86rem] text-[#C2CCC2] leading-snug sm:leading-relaxed">
                                {currentModule.description}
                              </p>
                              <span className="text-[11px] sm:text-xs font-mono text-[#C2F53B] whitespace-nowrap shrink-0">
                                {currentModule.highlight}
                              </span>
                            </motion.div>
                          </AnimatePresence>
                        </div>
                      </div>
                    </div>

                    {/* Card Footer */}
                    <div
                      className={`relative z-20 pt-3.5 sm:pt-4 border-t border-[#1D241D] flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4 shrink-0 transition-[filter,opacity] duration-300 ${
                        !isActive
                          ? 'pointer-events-none select-none blur-[3px] opacity-70'
                          : 'blur-0 opacity-100'
                      }`}
                    >
                      <span className="text-[11px] sm:text-xs text-[#7D877D]">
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

        {/* Clean Centered 3-Segment Indicator Below Stage */}
        <div className="mt-5 max-w-[260px] mx-auto grid grid-cols-3 gap-2">
          {copy.disciplines.map((d, segIdx) => {
            const activeSeg = segIdx === activeIndex;
            return (
              <button
                key={d.id}
                type="button"
                onClick={() => selectIndex(segIdx)}
                aria-label={`${d.number}. ${d.title}`}
                className="py-2 group cursor-pointer"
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
    </section>
  );
}
