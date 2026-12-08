import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowDownRight, ArrowRight } from 'lucide-react';
import { KineticText } from './KineticText';
import { DisciplineId, SiteCopy } from '../data/aionContent';

interface HeroSectionProps {
  copy: SiteCopy['hero'];
  onStartProject: (discipline?: DisciplineId) => void;
}

export function HeroSection({ copy, onStartProject }: HeroSectionProps) {
  const shouldReduceMotion = useReducedMotion();

  const fadeUp = (delay: number) =>
    shouldReduceMotion
      ? {}
      : {
          initial: { opacity: 0, y: 18 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.45, delay, ease: [0.16, 1, 0.3, 1] as const },
        };

  return (
    <section id="inicio" className="relative z-10 overflow-hidden pt-14 sm:pt-20 pb-8">
      <div className="max-w-[1280px] mx-auto px-6 relative z-10">
        <div className="max-w-4xl">
          <motion.div
            {...fadeUp(0)}
            className="flex items-center gap-2 text-sm text-[#9EA89E] mb-6"
          >
            <span className="font-medium text-[#D5DDD5]">AION</span>
            <span aria-hidden="true">·</span>
            <span>{copy.brandSub}</span>
          </motion.div>

          <motion.h1
            {...fadeUp(0.06)}
            className="font-display font-semibold tracking-tight text-[#F4F6F4] leading-[1.03]"
            style={{ fontSize: 'clamp(3rem, 6.2vw, 5.25rem)' }}
          >
            {copy.headlineLine1}{' '}
            <span className="text-[#C2F53B]">{copy.headlineAccent}</span>
          </motion.h1>

          <motion.p
            {...fadeUp(0.12)}
            className="mt-6 text-base sm:text-lg text-[#9EA89E] leading-relaxed max-w-2xl"
          >
            {copy.description}
          </motion.p>

          {/* Animated signature horizontal luminous rule */}
          <motion.div
            initial={shouldReduceMotion ? false : { scaleX: 0, opacity: 0 }}
            animate={{ scaleX: 1, opacity: 1 }}
            transition={{ duration: 0.65, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="aion-divider h-[1.5px] w-full max-w-md my-8 origin-left"
            aria-hidden="true"
          />

          <motion.div
            {...fadeUp(0.22)}
            className="flex flex-wrap items-center gap-6"
          >
            <button
              type="button"
              onClick={() => onStartProject()}
              className="group inline-flex items-center gap-2.5 px-6 py-3.5 text-sm font-semibold text-[#060706] bg-[#C2F53B] hover:bg-[#D2FA62] rounded-lg transition-all duration-150 whitespace-nowrap"
            >
              <KineticText text={copy.primaryCta} accentClassName="text-[#060706]" />
              <ArrowRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5" />
            </button>

            <a
              href="#solucoes"
              className="group inline-flex items-center gap-2 text-sm font-medium text-[#F4F6F4] transition-colors duration-150 whitespace-nowrap py-2"
            >
              <KineticText text={copy.secondaryCta} accentClassName="text-[#C2F53B]" />
              <ArrowDownRight className="w-4 h-4 text-[#C2F53B] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </a>
          </motion.div>
        </div>

        {/* Full-Width 3-Column Baseline Highlights Strip */}
        <motion.div
          {...fadeUp(0.28)}
          className="mt-14 lg:mt-16 border-y border-[#1F241F]"
        >
          <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-[#1F241F]">
            {copy.highlights.map((item) => (
              <div key={item.value} className="py-5 sm:px-6 first:sm:pl-0 last:sm:pr-0">
                <p className="font-display text-base sm:text-lg font-semibold text-[#F4F6F4] tabular-nums">
                  {item.value}
                </p>
                <p className="mt-1 text-sm text-[#8F998F] leading-snug">{item.detail}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
