import { useEffect, useRef, useState, type FormEvent } from 'react';
import { motion } from 'motion/react';
import { Check, CheckCircle2, Copy, Loader2, Mail, Send } from 'lucide-react';
import { KineticText } from './KineticText';
import { ContactLightBurst } from './ContactLightBurst';
import { DisciplineId, Locale, SiteCopy } from '../data/aionContent';

const RECIPIENT_EMAIL = 'paollalira@outlook.com';
const EMAIL_SUBJECT = 'AION - novo cliente';

interface ContactSectionProps {
  locale: Locale;
  copy: SiteCopy['contact'];
  disciplines: SiteCopy['capabilities']['disciplines'];
  preselectedDiscipline: DisciplineId | null;
  burstSignal?: number;
}

interface FormState {
  name: string;
  email: string;
  company: string;
  phone: string;
  stageIndex: number;
  timelineIndex: number;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  phone?: string;
  disciplines?: string;
  message?: string;
}

export function ContactSection({
  locale,
  copy,
  disciplines,
  preselectedDiscipline,
  burstSignal = 0,
}: ContactSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const wasInViewRef = useRef(false);
  const lastBurstTimeRef = useRef(0);
  const [burstTrigger, setBurstTrigger] = useState(0);

  const [selectedDisciplines, setSelectedDisciplines] = useState<DisciplineId[]>([
    'apps',
  ]);
  const [form, setForm] = useState<FormState>({
    name: '',
    email: '',
    company: '',
    phone: '',
    stageIndex: 0,
    timelineIndex: 0,
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [sendError, setSendError] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [copiedSummary, setCopiedSummary] = useState(false);

  const fireBurst = (force = false) => {
    const now = performance.now();
    const minGap = force ? 350 : 650;
    if (now - lastBurstTimeRef.current < minGap) return;
    lastBurstTimeRef.current = now;
    setBurstTrigger((n) => n + 1);
  };

  // Trigger the signature AION portal light-burst EVERY time the visitor enters #contato
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const checkEntry = () => {
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 800;

      // Entered the active Contact focus zone
      const entered = rect.top <= vh * 0.62 && rect.bottom >= vh * 0.25;
      // Left the active Contact focus zone (even if the top edge still peeks slightly below)
      const exited = rect.top > vh * 0.82 || rect.bottom < vh * 0.08;

      if (entered && !wasInViewRef.current) {
        wasInViewRef.current = true;
        fireBurst();
      } else if (exited && wasInViewRef.current) {
        wasInViewRef.current = false;
      }
    };

    const handleHashChange = () => {
      if (window.location.hash === '#contato') {
        wasInViewRef.current = true;
        window.setTimeout(() => fireBurst(true), 220);
      }
    };

    checkEntry();
    window.addEventListener('scroll', checkEntry, { passive: true });
    window.addEventListener('resize', checkEntry, { passive: true });
    window.addEventListener('hashchange', handleHashChange);

    return () => {
      window.removeEventListener('scroll', checkEntry);
      window.removeEventListener('resize', checkEntry);
      window.removeEventListener('hashchange', handleHashChange);
    };
  }, []);

  // Also trigger burst whenever jumping straight to Contact via any CTA button
  useEffect(() => {
    if (burstSignal > 0) {
      wasInViewRef.current = true;
      fireBurst(true);
    }
  }, [burstSignal]);

  useEffect(() => {
    if (preselectedDiscipline) {
      setSelectedDisciplines((prev) =>
        prev.includes(preselectedDiscipline) ? prev : [...prev, preselectedDiscipline]
      );
      setSubmitted(false);
      setSendError(false);
    }
  }, [preselectedDiscipline]);

  const toggleDiscipline = (id: DisciplineId) => {
    setSelectedDisciplines((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
    setErrors((prev) => ({ ...prev, disciplines: undefined }));
  };

  const formatPhone = (raw: string) => {
    if (locale === 'en') {
      return raw.slice(0, 20);
    }
    const digits = raw.replace(/\D/g, '').slice(0, 11);
    if (digits.length <= 2) return digits;
    if (digits.length <= 7) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
    return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
  };

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (selectedDisciplines.length === 0) {
      nextErrors.disciplines = copy.errors.disciplines;
    }
    if (form.name.trim().length < 2) {
      nextErrors.name = copy.errors.name;
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(form.email.trim())) {
      nextErrors.email = copy.errors.email;
    }
    const phoneDigits = form.phone.replace(/\D/g, '');
    if (phoneDigits.length > 0 && phoneDigits.length < 10) {
      nextErrors.phone = copy.errors.phone;
    }
    if (form.message.trim().length < 15) {
      nextErrors.message = copy.errors.message;
    }
    return nextErrors;
  };

  const selectedDisciplineNames = disciplines
    .filter((d) => selectedDisciplines.includes(d.id))
    .map((d) => d.title);

  const currentStage = copy.stageOptions[form.stageIndex] ?? copy.stageOptions[0];
  const currentTimeline =
    copy.timelineOptions[form.timelineIndex] ?? copy.timelineOptions[0];

  const buildBriefingText = () => {
    return [
      copy.briefingHeader,
      `${copy.nameLabel.replace(' *', '')}: ${form.name.trim()}`,
      form.company.trim() ? `${copy.companyLabel}: ${form.company.trim()}` : null,
      `${copy.emailLabel.replace(' *', '')}: ${form.email.trim()}`,
      form.phone.trim() ? `${copy.phoneLabel}: ${form.phone.trim()}` : null,
      `${copy.selectedLabel}: ${selectedDisciplineNames.join(', ')}`,
      `${copy.stageLabel}: ${currentStage}`,
      `${copy.timelineLabel}: ${currentTimeline}`,
      `${copy.messageLabel.replace(' *', '')}: ${form.message.trim()}`,
    ]
      .filter(Boolean)
      .join('\n');
  };

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(EMAIL_SUBJECT);
    const body = encodeURIComponent(buildBriefingText());
    return `mailto:${RECIPIENT_EMAIL}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setSendError(false);
    setSubmitting(true);

    const web3FormsKey = (import.meta.env.VITE_WEB3FORMS_KEY as string | undefined)?.trim();

    try {
      if (web3FormsKey) {
        const response = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            access_key: web3FormsKey,
            subject: EMAIL_SUBJECT,
            from_name: `AION Site — ${form.name.trim()}`,
            replyto: form.email.trim(),
            Nome: form.name.trim(),
            Email: form.email.trim(),
            'Empresa / Atividade': form.company.trim() || '-',
            'WhatsApp / Telefone': form.phone.trim() || '-',
            Frentes: selectedDisciplineNames.join(', '),
            Momento: currentStage,
            Prazo: currentTimeline,
            Mensagem: form.message.trim(),
          }),
        });

        const data = await response.json().catch(() => null);
        if (!response.ok || !data?.success) {
          throw new Error('Web3Forms dispatch failed');
        }
      } else {
        const response = await fetch(
          `https://formsubmit.co/ajax/${encodeURIComponent(RECIPIENT_EMAIL)}`,
          {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              Accept: 'application/json',
            },
            body: JSON.stringify({
              _subject: EMAIL_SUBJECT,
              _replyto: form.email.trim(),
              _url:
                typeof window !== 'undefined'
                  ? window.location.href
                  : 'https://aionsoftware.ai.studio',
              _template: 'table',
              _captcha: 'false',
              Nome: form.name.trim(),
              Email: form.email.trim(),
              'Empresa / Atividade': form.company.trim() || '-',
              'WhatsApp / Telefone': form.phone.trim() || '-',
              Frentes: selectedDisciplineNames.join(', '),
              Momento: currentStage,
              Prazo: currentTimeline,
              Mensagem: form.message.trim(),
            }),
          }
        );

        const data = await response.json().catch(() => null);
        const delivered =
          response.ok &&
          Boolean(data && (data.success === true || data.success === 'true'));

        if (!delivered) {
          throw new Error(data?.message || 'Email dispatch failed');
        }
      }

      setSubmitted(true);
    } catch {
      setSendError(true);
    } finally {
      setSubmitting(false);
    }
  };

  const handleCopySummary = async () => {
    try {
      await navigator.clipboard.writeText(buildBriefingText());
      setCopiedSummary(true);
      window.setTimeout(() => setCopiedSummary(false), 2500);
    } catch {
      setCopiedSummary(false);
    }
  };

  const handleReset = () => {
    setForm({
      name: '',
      email: '',
      company: '',
      phone: '',
      stageIndex: 0,
      timelineIndex: 0,
      message: '',
    });
    setErrors({});
    setSendError(false);
    setSubmitted(false);
    setCopiedSummary(false);
  };

  return (
    <section
      ref={sectionRef}
      id="contato"
      className="relative z-10 scroll-mt-16 py-16 lg:py-24 border-t border-[#182018] overflow-hidden"
    >
      {/* Ambient spotlight halo behind the Contact centerpiece */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[440px] z-0"
        style={{
          background:
            'radial-gradient(ellipse 68% 58% at 50% 18%, rgba(194, 245, 59, 0.11) 0%, rgba(194, 245, 59, 0.03) 44%, transparent 74%)',
        }}
      />

      {/* Signature AION Light-Burst Explosion triggered on scroll into Contact */}
      <ContactLightBurst triggerKey={burstTrigger} />

      <div className="relative z-10 max-w-[920px] mx-auto px-5 sm:px-6">
        {/* Centered Spotlight Heading */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
          className="text-center max-w-2xl mx-auto mb-8 sm:mb-10"
        >
          <p className="text-xs sm:text-sm font-mono uppercase tracking-[0.16em] text-[#C2F53B] mb-2.5">
            {copy.kicker}
          </p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.65rem] font-semibold tracking-tight text-[#F4F6F4] leading-[1.12]">
            {copy.heading}
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#A3AEA3] leading-relaxed">
            {copy.description}
          </p>
        </motion.div>

        {/* Elevated Center-Stage Briefing Card */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.45, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
          className="relative"
        >
          <div className="relative rounded-2xl bg-gradient-to-b from-[#111611]/95 via-[#0B0E0B]/95 to-[#080A08]/95 backdrop-blur-md border border-[#283426] p-5 sm:p-9 shadow-[0_0_90px_rgba(194,245,59,0.08),0_32px_90px_rgba(0,0,0,0.82)] overflow-hidden">
            {/* Luminous acid-lime top bevel */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-px"
              style={{
                background:
                  'linear-gradient(90deg, transparent 5%, rgba(194,245,59,0.8) 50%, transparent 95%)',
              }}
            />
              {submitted ? (
                <div className="py-4">
                  <div className="flex items-center gap-3 text-[#C2F53B] mb-4">
                    <CheckCircle2 className="w-6 h-6 shrink-0" />
                    <span className="text-sm font-medium">{copy.successBadge}</span>
                  </div>

                  <h3 className="font-display text-2xl font-semibold text-[#F4F6F4]">
                    {copy.successThanks}, {form.name.trim().split(' ')[0]}.
                  </h3>
                  <p className="mt-3 text-sm sm:text-base text-[#9EA89E] leading-relaxed">
                    {copy.successBodyPrefix}{' '}
                    <span className="text-[#F4F6F4] font-medium">
                      {selectedDisciplineNames.join(', ')}
                    </span>
                    . {copy.successBodyMiddle} {copy.successBodySuffix}
                  </p>

                  <div className="mt-6 pt-6 border-t border-[#1F241F] space-y-2 text-sm text-[#9EA89E]">
                    <p>
                      <span className="text-[#7A847A]">{copy.stageLabel}:</span>{' '}
                      {currentStage} ·{' '}
                      <span className="text-[#7A847A]">{copy.timelineLabel}:</span>{' '}
                      {currentTimeline}
                    </p>
                    <p className="text-[#D5DDD5] leading-relaxed">{form.message}</p>
                  </div>

                  <div className="mt-8 flex flex-wrap items-center gap-4">
                    <button
                      type="button"
                      onClick={handleCopySummary}
                      className="group inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-[#060706] bg-[#C2F53B] hover:bg-[#D2FA62] rounded-lg transition-colors whitespace-nowrap"
                    >
                      {copiedSummary ? (
                        <>
                          <Check className="w-4 h-4" />
                          <span>{copy.copiedSummary}</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-4 h-4" />
                          <KineticText
                            text={copy.copySummary}
                            accentClassName="text-[#060706]"
                          />
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={handleReset}
                      className="group px-4 py-2.5 text-sm font-medium text-[#9EA89E] transition-colors whitespace-nowrap"
                    >
                      <KineticText
                        text={copy.sendAnother}
                        accentClassName="text-[#C2F53B]"
                      />
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  {/* Disciplines multi-select */}
                  <div>
                    <label className="block text-sm font-medium text-[#F4F6F4] mb-3">
                      {copy.disciplinesQuestion}
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                      {disciplines.map((discipline) => {
                        const active = selectedDisciplines.includes(discipline.id);
                        return (
                          <button
                            key={discipline.id}
                            type="button"
                            onClick={() => toggleDiscipline(discipline.id)}
                            aria-pressed={active}
                            className={`group px-3.5 py-3 rounded-xl text-left text-xs sm:text-[13px] font-medium border transition-colors duration-150 flex items-center justify-between gap-2 overflow-hidden ${
                              active
                                ? 'bg-[#141A13] border-[#C2F53B] text-[#F4F6F4]'
                                : 'bg-[#080A08] border-[#1F241F] text-[#9EA89E] hover:border-[#323B32]'
                            }`}
                          >
                            <span className="min-w-0 overflow-hidden">
                              <KineticText
                                text={discipline.title}
                                accentClassName="text-[#C2F53B]"
                              />
                            </span>
                            {active && (
                              <Check className="w-4 h-4 text-[#C2F53B] shrink-0" />
                            )}
                          </button>
                        );
                      })}
                    </div>
                    {errors.disciplines && (
                      <p className="mt-2 text-xs text-red-400" role="alert">
                        {errors.disciplines}
                      </p>
                    )}
                  </div>

                  {/* Stage & Timeline */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <span className="block text-xs font-medium text-[#9EA89E] mb-2.5">
                        {copy.stageLabel}
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {copy.stageOptions.map((option, idx) => {
                          const selected = form.stageIndex === idx;
                          return (
                            <button
                              key={option}
                              type="button"
                              onClick={() => setForm((f) => ({ ...f, stageIndex: idx }))}
                              className={`group px-3 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap ${
                                selected
                                  ? 'bg-[#C2F53B] text-[#060706]'
                                  : 'bg-[#141814] text-[#9EA89E]'
                              }`}
                            >
                              <KineticText
                                text={option}
                                accentClassName={
                                  selected ? 'text-[#060706]' : 'text-[#C2F53B]'
                                }
                              />
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div>
                      <span className="block text-xs font-medium text-[#9EA89E] mb-2.5">
                        {copy.timelineLabel}
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {copy.timelineOptions.map((option, idx) => {
                          const selected = form.timelineIndex === idx;
                          return (
                            <button
                              key={option}
                              type="button"
                              onClick={() =>
                                setForm((f) => ({ ...f, timelineIndex: idx }))
                              }
                              className={`group px-3 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap ${
                                selected
                                  ? 'bg-[#C2F53B] text-[#060706]'
                                  : 'bg-[#141814] text-[#9EA89E]'
                              }`}
                            >
                              <KineticText
                                text={option}
                                accentClassName={
                                  selected ? 'text-[#060706]' : 'text-[#C2F53B]'
                                }
                              />
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>

                  {/* Contact Fields */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-[#1B201B]">
                    <div>
                      <label
                        htmlFor="aion-name"
                        className="block text-xs font-medium text-[#9EA89E] mb-1.5"
                      >
                        {copy.nameLabel}
                      </label>
                      <input
                        id="aion-name"
                        type="text"
                        value={form.name}
                        onChange={(e) => {
                          setForm((f) => ({ ...f, name: e.target.value }));
                          if (errors.name)
                            setErrors((err) => ({ ...err, name: undefined }));
                        }}
                        placeholder={copy.namePlaceholder}
                        className="w-full px-3.5 py-2.5 rounded-lg bg-[#080A08] border border-[#232923] text-sm text-[#F4F6F4] placeholder:text-[#5B645B] focus:border-[#C2F53B] focus:outline-none transition-colors"
                      />
                      {errors.name && (
                        <p className="mt-1.5 text-xs text-red-400" role="alert">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="aion-email"
                        className="block text-xs font-medium text-[#9EA89E] mb-1.5"
                      >
                        {copy.emailLabel}
                      </label>
                      <input
                        id="aion-email"
                        type="email"
                        value={form.email}
                        onChange={(e) => {
                          setForm((f) => ({ ...f, email: e.target.value }));
                          if (errors.email)
                            setErrors((err) => ({ ...err, email: undefined }));
                        }}
                        placeholder={copy.emailPlaceholder}
                        className="w-full px-3.5 py-2.5 rounded-lg bg-[#080A08] border border-[#232923] text-sm text-[#F4F6F4] placeholder:text-[#5B645B] focus:border-[#C2F53B] focus:outline-none transition-colors"
                      />
                      {errors.email && (
                        <p className="mt-1.5 text-xs text-red-400" role="alert">
                          {errors.email}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="aion-company"
                        className="block text-xs font-medium text-[#9EA89E] mb-1.5"
                      >
                        {copy.companyLabel}
                      </label>
                      <input
                        id="aion-company"
                        type="text"
                        value={form.company}
                        onChange={(e) =>
                          setForm((f) => ({ ...f, company: e.target.value }))
                        }
                        placeholder={copy.companyPlaceholder}
                        className="w-full px-3.5 py-2.5 rounded-lg bg-[#080A08] border border-[#232923] text-sm text-[#F4F6F4] placeholder:text-[#5B645B] focus:border-[#C2F53B] focus:outline-none transition-colors"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="aion-phone"
                        className="block text-xs font-medium text-[#9EA89E] mb-1.5"
                      >
                        {copy.phoneLabel}
                      </label>
                      <input
                        id="aion-phone"
                        type="tel"
                        value={form.phone}
                        onChange={(e) => {
                          setForm((f) => ({
                            ...f,
                            phone: formatPhone(e.target.value),
                          }));
                          if (errors.phone)
                            setErrors((err) => ({ ...err, phone: undefined }));
                        }}
                        placeholder={copy.phonePlaceholder}
                        className="w-full px-3.5 py-2.5 rounded-lg bg-[#080A08] border border-[#232923] text-sm text-[#F4F6F4] placeholder:text-[#5B645B] focus:border-[#C2F53B] focus:outline-none transition-colors font-mono tabular-nums"
                      />
                      {errors.phone && (
                        <p className="mt-1.5 text-xs text-red-400" role="alert">
                          {errors.phone}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="aion-message"
                      className="block text-xs font-medium text-[#9EA89E] mb-1.5"
                    >
                      {copy.messageLabel}
                    </label>
                    <textarea
                      id="aion-message"
                      rows={4}
                      value={form.message}
                      onChange={(e) => {
                        setForm((f) => ({ ...f, message: e.target.value }));
                        if (errors.message)
                          setErrors((err) => ({ ...err, message: undefined }));
                      }}
                      placeholder={copy.messagePlaceholder}
                      className="w-full h-28 px-3.5 py-2.5 rounded-lg bg-[#080A08] border border-[#232923] text-sm text-[#F4F6F4] placeholder:text-[#5B645B] focus:border-[#C2F53B] focus:outline-none transition-colors resize-none overflow-y-auto"
                    />
                    {errors.message && (
                      <p className="mt-1.5 text-xs text-red-400" role="alert">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  {sendError && (
                    <div
                      role="alert"
                      className="rounded-xl bg-[#16120E] border border-[#3B2E1E] p-4 space-y-3"
                    >
                      <p className="text-xs text-[#E8D6BE] leading-relaxed">
                        {copy.sendErrorNote}
                      </p>
                      <div className="flex flex-wrap items-center gap-3">
                        <a
                          href={buildMailtoHref()}
                          className="group inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#C2F53B] hover:bg-[#D2FA62] text-[#060706] text-xs font-semibold transition-colors whitespace-nowrap"
                        >
                          <Mail className="w-3.5 h-3.5" />
                          <KineticText
                            text={copy.openEmailFallback}
                            accentClassName="text-[#060706]"
                          />
                        </a>
                        <button
                          type="button"
                          onClick={handleCopySummary}
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#141814] border border-[#232A23] text-xs text-[#D5DDD5] hover:border-[#C2F53B]/50 transition-colors"
                        >
                          <Copy className="w-3.5 h-3.5 text-[#C2F53B]" />
                          <span>
                            {copiedSummary ? copy.copiedSummary : copy.copySummary}
                          </span>
                        </button>
                      </div>
                    </div>
                  )}

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
                    <p className="text-xs text-[#7A847A]">{copy.privacyNote}</p>
                    <button
                      type="submit"
                      disabled={submitting}
                      className="group inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-[#060706] bg-[#C2F53B] hover:bg-[#D2FA62] disabled:opacity-70 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0"
                    >
                      {submitting ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" />
                          <span>{copy.sendingLabel}</span>
                        </>
                      ) : (
                        <>
                          <KineticText
                            text={copy.submitLabel}
                            accentClassName="text-[#060706]"
                          />
                          <Send className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5" />
                        </>
                      )}
                    </button>
                  </div>
                </form>
              )}
          </div>
        </motion.div>

        {/* Clean 3-Step Reassurance Strip Below the Spotlight Form */}
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-5 px-1">
          {copy.nextSteps.map((item) => (
            <div
              key={item.step}
              className="flex items-start gap-2.5 text-xs text-[#9AA69A] leading-snug"
            >
              <span className="font-mono text-[11px] text-[#C2F53B] shrink-0 mt-px">
                {item.step}
              </span>
              <span>{item.text}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
