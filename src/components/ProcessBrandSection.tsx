import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Check, ChevronDown } from 'lucide-react';
import { KineticText } from './KineticText';
import { SiteCopy } from '../data/aionContent';

interface ProcessBrandSectionProps {
  copy: SiteCopy['process'];
  onStartProject: () => void;
}

export function ProcessBrandSection({
  copy,
  onStartProject,
}: ProcessBrandSectionProps) {
  const [expandedStep, setExpandedStep] = useState<string>(copy.steps[0].number);

  return (
    <section
      id="processo"
      className="relative z-10 scroll-mt-16 py-14 lg:py-20 border-t border-[#161A16]"
    >
      <div className="max-w-[1280px] mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Column: Clean Studio Manifesto */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <p className="text-sm sm:text-base text-[#9EA89E] mb-2">{copy.kicker}</p>
            <h2 className="font-display text-[1.95rem] sm:text-[2.65rem] lg:text-[3.15rem] font-semibold tracking-tight text-[#F4F6F4] leading-[1.12]">
              {copy.heading}
            </h2>

            <p className="mt-4 text-sm sm:text-base text-[#9EA89E] leading-relaxed">
              {copy.description}
            </p>

            <div className="aion-divider h-[1.5px] w-40 my-6" aria-hidden="true" />

            <button
              type="button"
              onClick={onStartProject}
              className="group inline-flex items-center gap-2 text-sm font-medium text-[#C2F53B] transition-colors whitespace-nowrap"
            >
              <KineticText text={copy.cta} accentClassName="text-[#D2FA62]" />
              <ArrowRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5" />
            </button>
          </motion.div>

          {/* Right Column: Editorial Numbered Engineering Process */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 rounded-2xl bg-[#0D0F0D]/82 backdrop-blur-sm border border-[#1F241F] p-6 sm:p-8"
          >
            <div className="flex items-baseline justify-between gap-4 pb-5 border-b border-[#1F241F]">
              <h3 className="font-display text-xl font-semibold text-[#F4F6F4]">
                {copy.panelTitle}
              </h3>
              <span className="text-xs font-mono tabular-nums text-[#8D978D] whitespace-nowrap shrink-0">
                01 — 04
              </span>
            </div>

            <div className="divide-y divide-[#1F241F]">
              {copy.steps.map((step) => {
                const isOpen = expandedStep === step.number;
                return (
                  <div key={step.number} className="py-5 first:pt-5 last:pb-1">
                    <button
                      type="button"
                      onClick={() => setExpandedStep(isOpen ? '' : step.number)}
                      aria-expanded={isOpen}
                      className="w-full flex items-center justify-between gap-4 text-left group cursor-pointer"
                    >
                      <div className="flex items-baseline gap-3.5 min-w-0">
                        <span
                          className={`font-mono text-sm tabular-nums shrink-0 transition-colors duration-300 ${
                            isOpen ? 'text-[#C2F53B]' : 'text-[#7A847A]'
                          }`}
                        >
                          {step.number}.
                        </span>
                        <span className="font-display text-lg sm:text-xl font-medium text-[#F4F6F4]">
                          <KineticText
                            text={step.title}
                            accentClassName="text-[#C2F53B]"
                          />
                        </span>
                      </div>

                      <div className="flex items-center gap-4 shrink-0">
                        <span className="hidden sm:inline text-xs font-mono tabular-nums text-[#8D978D]">
                          {step.duration}
                        </span>
                        <ChevronDown
                          className={`w-5 h-5 text-[#8D978D] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                            isOpen ? 'rotate-180 text-[#C2F53B]' : ''
                          }`}
                        />
                      </div>
                    </button>

                    {/* Fluid CSS grid-rows accordion for silky 60fps height + opacity expansion */}
                    <div
                      className={`grid transition-[grid-template-rows,opacity] duration-[380ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
                        isOpen
                          ? 'grid-rows-[1fr] opacity-100'
                          : 'grid-rows-[0fr] opacity-0 pointer-events-none'
                      }`}
                    >
                      <div className="overflow-hidden">
                        <div
                          className={`pt-3.5 pl-0 sm:pl-9 pr-2 transition-transform duration-[380ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
                            isOpen ? 'translate-y-0' : '-translate-y-1.5'
                          }`}
                        >
                          <p className="sm:hidden text-xs font-mono tabular-nums text-[#C2F53B] mb-1.5">
                            {step.duration}
                          </p>
                          <p className="text-sm text-[#9EA89E] leading-relaxed">
                            {step.summary}
                          </p>

                          <ul className="mt-4 pt-3.5 border-t border-[#181C18] space-y-1.5 text-sm text-[#D5DDD5]">
                            {step.deliverables.map((item) => (
                              <li key={item} className="flex items-start gap-2.5">
                                <Check className="w-4 h-4 text-[#C2F53B] shrink-0 mt-0.5" />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
