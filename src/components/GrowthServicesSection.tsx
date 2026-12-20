import { useRef } from 'react';
import { CLINIC_INFO, GROWTH_SERVICES, type ServiceFeature } from '../data/services';
import { ArrowRightIcon, CheckIcon } from './Icons';
import { ServiceMockup } from './ServiceMockups';

interface GrowthServicesSectionProps {
  activeIndex: number;
  onSelectIndex: (index: number) => void;
  onOpenBooking: () => void;
}

export function GrowthServicesSection({
  activeIndex,
  onSelectIndex,
  onOpenBooking,
}: GrowthServicesSectionProps) {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const active: ServiceFeature = GROWTH_SERVICES[activeIndex] ?? GROWTH_SERVICES[0];

  const handleSelectAndScroll = (idx: number) => {
    onSelectIndex(idx);
    stageRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  };

  const isWideMockup = active.id === 'crm-pipeline';

  return (
    <section
      id="growth-services"
      className="px-3 py-1.5 md:px-5 md:py-2"
      aria-labelledby="growth-heading"
    >
      <div
        className="relative overflow-hidden rounded-xl border border-slate-200/80 px-4 py-10 md:rounded-2xl md:px-10 md:py-14 lg:px-14"
        style={{
          background:
            'radial-gradient(circle at 84% 12%, rgba(244, 224, 198, 0.55) 0%, rgba(244, 224, 198, 0) 38%), radial-gradient(circle at 10% 88%, rgba(190, 214, 222, 0.6) 0%, rgba(190, 214, 222, 0) 42%), radial-gradient(circle at 52% 96%, rgba(255, 255, 255, 0.9) 0%, rgba(255, 255, 255, 0) 45%), linear-gradient(135deg, #E8F1F2 0%, #DFEBEE 55%, #E4F0F0 100%)',
        }}
      >
        {/* Top Header + Numbered Stepper */}
        <div className="relative z-10 flex flex-col justify-between gap-6 border-b border-[#0E1F26]/10 pb-6 md:pb-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#0C232C] px-4 py-1.5 text-[11px] font-bold tracking-wide text-white">
              <span className="h-1.5 w-1.5 rounded-full bg-teal-300" />
              {CLINIC_INFO.partnerTagline}
            </span>
            <h2
              id="growth-heading"
              className="mt-4 text-[clamp(2.2rem,5vw,4rem)] font-bold leading-[0.98] tracking-tight text-[#0E1F26]"
            >
              6 Complete Services
              <br />
              for Dental Growth
            </h2>
            <p className="mt-3 text-sm font-semibold text-[#1D7A8A] md:text-base">
              {CLINIC_INFO.tagline}
            </p>
          </div>

          {/* Video-style 1–6 Pill Switcher */}
          <div className="flex flex-col items-start gap-2.5 lg:items-end">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
              Select a service to preview live
            </span>
            <div className="flex items-center gap-2" role="tablist" aria-label="Growth services">
              {GROWTH_SERVICES.map((svc, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={svc.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={`${idx + 1}. ${svc.shortTitle}`}
                    onClick={() => onSelectIndex(idx)}
                    className={`flex h-10 w-10 items-center justify-center rounded-full text-sm font-extrabold transition-all duration-300 md:h-11 md:w-11 ${
                      isActive
                        ? 'scale-110 bg-[#1D7A8A] text-white shadow-[0_8px_20px_-4px_rgba(29,122,138,0.55)]'
                        : 'bg-white/80 text-[#0E1F26] shadow-sm hover:bg-white'
                    }`}
                  >
                    {idx + 1}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Featured Interactive Spotlight Stage */}
        <div
          ref={stageRef}
          className={`relative z-10 mt-10 grid items-center gap-10 scroll-mt-24 ${
            isWideMockup ? 'lg:grid-cols-[0.88fr_1.32fr]' : 'lg:grid-cols-[1.05fr_0.95fr]'
          }`}
          key={active.id}
        >
          {/* Left Copy Column */}
          <div className="animate-fade-up relative">
            <span className="inline-block rounded-full bg-[#0C232C] px-4 py-2 text-xs font-bold text-white shadow-sm md:text-sm">
              {active.badge}
            </span>

            {/* Huge decorative watermark number like the video */}
            <div className="relative mt-4">
              <span
                className="pointer-events-none select-none text-[clamp(4.5rem,9vw,7.5rem)] font-extrabold leading-none tracking-tight text-white/75"
                aria-hidden="true"
              >
                {active.num}
              </span>
              <h3 className="-mt-10 text-[clamp(2rem,4.2vw,3.5rem)] font-extrabold leading-[1.02] tracking-tight text-[#0E1F26] md:-mt-12">
                {active.headline}
              </h3>
            </div>

            <p className="mt-4 max-w-lg text-sm leading-relaxed text-slate-700 md:text-[15px]">
              {active.summary}
            </p>

            {/* Video Checkmark Pills */}
            <ul className="mt-6 flex flex-col items-start gap-2.5">
              {active.bullets.map((bullet) => (
                <li
                  key={bullet}
                  className="inline-flex items-center gap-3 rounded-full bg-white px-4 py-2.5 text-xs font-bold text-[#0E1F26] shadow-[0_6px_18px_-8px_rgba(14,31,38,0.18)] md:text-sm"
                >
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#1D7A8A] text-white">
                    <CheckIcon className="h-3 w-3" />
                  </span>
                  {bullet}
                </li>
              ))}
            </ul>

            {/* Left-accented bottom value callout card (exact video style) */}
            <div className="mt-6 flex max-w-md items-center justify-between gap-4 rounded-2xl border-l-4 border-[#1D7A8A] bg-white px-5 py-4 shadow-[0_12px_30px_-14px_rgba(14,31,38,0.2)]">
              <p className="text-sm font-bold leading-snug text-[#0E1F26] md:text-[15px]">
                {active.callout}
              </p>
              <div className="shrink-0 text-right">
                <span className="block text-[10px] font-semibold uppercase tracking-wide text-slate-400">
                  {active.metricLabel}
                </span>
                <span className="text-xs font-extrabold text-[#1D7A8A]">{active.metricValue}</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onOpenBooking}
                className="inline-flex items-center gap-2 rounded-full bg-[#0C232C] px-6 py-3 text-sm font-bold text-white transition-all hover:scale-[1.02] hover:bg-[#163846]"
              >
                Book a Free Demo
                <ArrowRightIcon className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => onSelectIndex((activeIndex + 1) % GROWTH_SERVICES.length)}
                className="inline-flex items-center gap-2 rounded-full border border-[#0E1F26]/20 bg-white/80 px-5 py-3 text-sm font-bold text-[#0E1F26] transition-colors hover:bg-white"
              >
                Next: {GROWTH_SERVICES[(activeIndex + 1) % GROWTH_SERVICES.length].num}{' '}
                {GROWTH_SERVICES[(activeIndex + 1) % GROWTH_SERVICES.length].shortTitle}
              </button>
            </div>
          </div>

          {/* Right Live Interactive Mockup */}
          <div className="animate-fade-up flex items-center justify-center lg:justify-end">
            <div className="w-full">
              <ServiceMockup serviceId={active.id} onBook={onOpenBooking} />
            </div>
          </div>
        </div>

        {/* All 6 Services Overview Bento Grid (Always visible so every service is detailed on-page) */}
        <div className="relative z-10 mt-14 border-t border-[#0E1F26]/10 pt-10">
          <div className="mb-6 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-[#1D7A8A]">
                All 6 Services Included
              </p>
              <h3 className="mt-1 text-2xl font-bold tracking-tight text-[#0E1F26] md:text-3xl">
                Everything from first search to 6-month recall
              </h3>
            </div>
            <p className="text-xs font-semibold text-slate-600">
              Tap any card to interact with its live preview above
            </p>
          </div>

          <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3 lg:gap-4">
            {GROWTH_SERVICES.map((svc, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={svc.id}
                  type="button"
                  onClick={() => handleSelectAndScroll(idx)}
                  className={`group flex flex-col rounded-2xl border p-5 text-left transition-all duration-300 md:p-6 ${
                    isSelected
                      ? 'border-[#1D7A8A] bg-[#0C232C] text-white shadow-[0_20px_45px_-20px_rgba(12,35,44,0.6)]'
                      : 'border-white/80 bg-white/85 text-[#0E1F26] shadow-[0_10px_28px_-16px_rgba(14,31,38,0.18)] backdrop-blur-md hover:-translate-y-1 hover:border-[#1D7A8A]/40 hover:bg-white'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <span
                      className={`inline-flex h-10 w-10 items-center justify-center rounded-full text-sm font-extrabold transition-colors ${
                        isSelected
                          ? 'bg-[#1D7A8A] text-white'
                          : 'bg-[#E3F0F2] text-[#1D7A8A] group-hover:bg-[#1D7A8A] group-hover:text-white'
                      }`}
                    >
                      {svc.num}
                    </span>
                    <span
                      className={`rounded-full px-2.5 py-1 text-[10px] font-bold ${
                        isSelected ? 'bg-white/15 text-teal-200' : 'bg-slate-100 text-slate-600'
                      }`}
                    >
                      {svc.metricValue}
                    </span>
                  </div>

                  <h4 className="mt-4 text-lg font-extrabold leading-snug tracking-tight">
                    {svc.shortTitle}
                  </h4>
                  <p
                    className={`mt-1.5 text-xs leading-relaxed ${
                      isSelected ? 'text-white/75' : 'text-slate-600'
                    }`}
                  >
                    {svc.callout}
                  </p>

                  <ul className="mt-4 space-y-1.5">
                    {svc.bullets.map((b) => (
                      <li
                        key={b}
                        className={`flex items-start gap-2 text-xs font-semibold ${
                          isSelected ? 'text-white/90' : 'text-[#0E1F26]'
                        }`}
                      >
                        <CheckIcon
                          className={`mt-0.5 h-3.5 w-3.5 shrink-0 ${
                            isSelected ? 'text-teal-300' : 'text-[#1D7A8A]'
                          }`}
                        />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>

                  <span
                    className={`mt-auto inline-flex items-center gap-1.5 pt-5 text-xs font-bold ${
                      isSelected ? 'text-teal-300' : 'text-[#1D7A8A]'
                    }`}
                  >
                    {isSelected ? 'Viewing live preview' : svc.ctaLabel}
                    <ArrowRightIcon className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
