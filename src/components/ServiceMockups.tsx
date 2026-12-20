import { useState } from 'react';
import {
  buildWhatsAppUrl,
  CLINIC_INFO,
  DATE_OPTIONS,
  INITIAL_PIPELINE_LEADS,
  PIPELINE_COLUMNS,
  TIME_SLOTS,
  TREATMENTS,
  type PipelineLead,
  type PipelineStage,
} from '../data/services';
import {
  ArrowRightIcon,
  BellIcon,
  CheckIcon,
  HeartIcon,
  MapPinIcon,
  PhoneIcon,
  PlayIcon,
  SearchIcon,
  ShareIcon,
  StarIcon,
  ToothIcon,
  VerifiedBadgeIcon,
} from './Icons';

/* ------------------------------------------------------------------ */
/* Shared Phone Shell                                                  */
/* ------------------------------------------------------------------ */

function PhoneFrame({
  children,
  headerBg = 'bg-white',
  darkStatus = false,
}: {
  children: React.ReactNode;
  headerBg?: string;
  darkStatus?: boolean;
}) {
  return (
    <div className="mx-auto w-full max-w-[330px] rounded-[2.6rem] border-[6px] border-[#0E1F26] bg-white shadow-[0_24px_60px_-15px_rgba(14,31,38,0.28)]">
      <div className={`relative overflow-hidden rounded-[2.15rem] ${headerBg}`}>
        {/* Status bar + Dynamic Island */}
        <div
          className={`flex items-center justify-between px-6 pb-2 pt-3 text-[11px] font-bold ${
            darkStatus ? 'text-white' : 'text-[#0E1F26]'
          }`}
        >
          <span>9:41</span>
          <span className="h-5 w-20 rounded-full bg-[#0E1F26]" aria-hidden="true" />
          <span className="flex items-center gap-1" aria-hidden="true">
            <span className={`h-1.5 w-1.5 rounded-full ${darkStatus ? 'bg-white' : 'bg-[#0E1F26]'}`} />
            <span className={`h-1.5 w-1.5 rounded-full ${darkStatus ? 'bg-white' : 'bg-[#0E1F26]'}`} />
            <span className={`h-2.5 w-1 rounded-sm ${darkStatus ? 'bg-white' : 'bg-[#0E1F26]'}`} />
          </span>
        </div>
        {children}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 01. Instant Booking Phone Mockup (Interactive 3-Step Flow)          */
/* ------------------------------------------------------------------ */

function BookingMockup() {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [treatment, setTreatment] = useState<string>(TREATMENTS[0].label);
  const [dateIdx, setDateIdx] = useState(0);
  const [slot, setSlot] = useState<string>(TIME_SLOTS[1]);
  const [fullName, setFullName] = useState('Amit Patel');
  const [phone, setPhone] = useState('+91 98250 12345');
  const [confirmed, setConfirmed] = useState(false);

  const selectedDate = DATE_OPTIONS[dateIdx];

  const handleConfirm = (e: React.FormEvent) => {
    e.preventDefault();
    setConfirmed(true);
  };

  const reset = () => {
    setConfirmed(false);
    setStep(1);
  };

  return (
    <PhoneFrame>
      <div className="min-h-[430px] px-5 pb-6 pt-2">
        <h4 className="text-xl font-bold tracking-tight text-[#0E1F26]">Book Appointment</h4>

        {/* Progress Bar */}
        <div className="mt-3 grid grid-cols-3 gap-1.5">
          {[
            { n: 1 as const, label: '1. Treatment' },
            { n: 2 as const, label: '2. Date & Time' },
            { n: 3 as const, label: '3. Your Details' },
          ].map((s) => (
            <button
              key={s.n}
              type="button"
              onClick={() => {
                setConfirmed(false);
                setStep(s.n);
              }}
              className="text-left"
            >
              <span
                className={`block h-1 rounded-full transition-colors ${
                  step >= s.n ? 'bg-[#1D7A8A]' : 'bg-slate-200'
                }`}
              />
              <span
                className={`mt-1 block text-[10px] font-semibold ${
                  step === s.n ? 'text-[#0E1F26]' : 'text-slate-400'
                }`}
              >
                {s.label}
              </span>
            </button>
          ))}
        </div>

        {confirmed ? (
          <div className="mt-8 flex flex-col items-center rounded-2xl bg-[#EFF7F8] p-5 text-center">
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#1D7A8A] text-white">
              <CheckIcon className="h-6 w-6" />
            </span>
            <p className="mt-3 text-base font-bold text-[#0E1F26]">Slot Requested!</p>
            <p className="mt-1 text-xs leading-relaxed text-slate-600">
              {treatment} on <span className="font-semibold text-[#0E1F26]">{selectedDate.short}</span> at{' '}
              <span className="font-semibold text-[#0E1F26]">{slot}</span>.
            </p>
            <a
              href={buildWhatsAppUrl(
                `Hello Dr. Vedanti Dental Clinic, I'd like to confirm my ${treatment} slot on ${selectedDate.short} at ${slot}. Name: ${fullName || 'Patient'}, Phone: ${phone || 'Not provided'}.`,
              )}
              target="_blank"
              rel="noreferrer"
              className="mt-4 w-full rounded-xl bg-[#1D7A8A] px-4 py-2.5 text-xs font-bold text-white transition-transform hover:scale-[1.02]"
            >
              Send on WhatsApp
            </a>
            <button
              type="button"
              onClick={reset}
              className="mt-2.5 text-xs font-semibold text-[#1D7A8A] hover:underline"
            >
              Book another treatment
            </button>
          </div>
        ) : step === 1 ? (
          <div className="mt-5">
            <p className="text-xs font-semibold text-slate-500">Choose a treatment</p>
            <div className="mt-2.5 space-y-2.5">
              {TREATMENTS.map((item) => {
                const active = treatment === item.label;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setTreatment(item.label);
                      setStep(2);
                    }}
                    className={`flex w-full items-center gap-3 rounded-xl border px-3 py-3 text-left transition-all ${
                      active
                        ? 'border-[#1D7A8A] bg-[#EFF7F8]'
                        : 'border-slate-200 bg-white hover:border-[#1D7A8A]/60 hover:bg-slate-50'
                    }`}
                  >
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#DFF0F2] text-[#1D7A8A]">
                      <ToothIcon className="h-4 w-4" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-sm font-bold text-[#0E1F26]">{item.label}</span>
                      <span className="block text-[10px] text-slate-500">{item.duration}</span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        ) : step === 2 ? (
          <div className="mt-5">
            <p className="text-xs font-semibold text-slate-500">Pick a date &amp; time</p>
            <div className="mt-2.5 flex gap-1.5">
              {DATE_OPTIONS.map((d, i) => (
                <button
                  key={d.id}
                  type="button"
                  onClick={() => setDateIdx(i)}
                  className={`flex-1 rounded-xl border px-2 py-2 text-[11px] font-bold transition-colors ${
                    dateIdx === i
                      ? 'border-[#1D7A8A] bg-[#1D7A8A] text-white'
                      : 'border-slate-200 text-[#0E1F26] hover:bg-slate-50'
                  }`}
                >
                  {d.label}
                </button>
              ))}
            </div>
            <div className="mt-3 grid grid-cols-2 gap-2">
              {TIME_SLOTS.map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setSlot(t)}
                  className={`rounded-xl border px-3 py-2.5 text-xs font-semibold transition-colors ${
                    slot === t
                      ? 'border-[#1D7A8A] bg-[#EFF7F8] text-[#1D7A8A]'
                      : 'border-slate-200 text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => setStep(3)}
              className="mt-5 w-full rounded-xl bg-[#1D7A8A] py-3 text-xs font-bold text-white transition-colors hover:bg-[#15606D]"
            >
              Continue to Details
            </button>
          </div>
        ) : (
          <form onSubmit={handleConfirm} className="mt-5 space-y-3">
            <p className="text-xs font-semibold text-slate-500">Your details</p>
            <div>
              <label className="text-[11px] font-medium text-slate-500">Full name</label>
              <input
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                required
                className="mt-1 w-full rounded-xl border border-[#1D7A8A]/60 px-3 py-2.5 text-xs font-semibold text-[#0E1F26] outline-none focus:border-[#1D7A8A] focus:ring-2 focus:ring-[#1D7A8A]/15"
              />
            </div>
            <div>
              <label className="text-[11px] font-medium text-slate-500">Phone number</label>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                required
                className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2.5 text-xs font-semibold text-[#0E1F26] outline-none focus:border-[#1D7A8A] focus:ring-2 focus:ring-[#1D7A8A]/15"
              />
            </div>
            <div className="rounded-xl bg-[#E8F1F2] px-3.5 py-2.5">
              <p className="text-xs font-bold text-[#0E1F26]">{treatment}</p>
              <p className="text-[11px] text-slate-600">
                {selectedDate.short} at {slot}
              </p>
            </div>
            <button
              type="submit"
              className="w-full rounded-xl bg-[#1D7A8A] py-3 text-xs font-bold text-white transition-colors hover:bg-[#15606D]"
            >
              Confirm Appointment
            </button>
          </form>
        )}
      </div>
    </PhoneFrame>
  );
}

/* ------------------------------------------------------------------ */
/* 02. Google Business Profile Mockup                                  */
/* ------------------------------------------------------------------ */

function GoogleProfileMockup({ onBook }: { onBook: () => void }) {
  const [clickedAction, setClickedAction] = useState<string>('Book Appointment');

  return (
    <PhoneFrame headerBg="bg-[#EBF2EE]">
      <div className="relative min-h-[430px] overflow-hidden bg-[#EBF2EE]">
        {/* Stylized Map Background */}
        <div
          className="absolute inset-0 opacity-90"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(255,255,255,0.95) 6px, transparent 6px), linear-gradient(to bottom, rgba(255,255,255,0.95) 6px, transparent 6px)',
            backgroundSize: '86px 76px',
            backgroundPosition: '-14px 20px',
          }}
        />
        <div className="absolute right-8 top-28 h-16 w-24 rounded-md bg-[#CFE3D2]/80" />
        <div className="absolute left-6 top-20 h-14 w-20 rounded-md bg-[#CFE3D2]/70" />

        {/* Search Bar */}
        <div className="relative z-10 px-4 pt-2">
          <div className="flex items-center gap-2 rounded-full bg-white px-4 py-2.5 shadow-md">
            <SearchIcon className="h-4 w-4 text-slate-400" />
            <span className="text-xs font-semibold text-[#0E1F26]">Dental clinic in Vatva</span>
          </div>

          {/* Verified Trust Pill */}
          <div className="mx-auto mt-4 w-fit rounded-2xl bg-white px-5 py-2.5 text-center shadow-lg">
            <div className="flex items-center justify-center gap-0.5 text-amber-400">
              {Array.from({ length: 5 }).map((_, i) => (
                <StarIcon key={i} className="h-3.5 w-3.5" />
              ))}
            </div>
            <p className="mt-1 flex items-center justify-center gap-1.5 text-xs font-bold text-[#0E1F26]">
              <span className="flex h-4 w-4 items-center justify-center rounded-full bg-emerald-500 text-white">
                <CheckIcon className="h-2.5 w-2.5" />
              </span>
              268+ Patients Verified
            </p>
          </div>
        </div>

        {/* Bottom Sheet Profile Card */}
        <div className="relative z-10 mt-6 rounded-t-[1.75rem] bg-white px-4 pb-6 pt-3 shadow-[0_-8px_30px_rgba(14,31,38,0.08)]">
          <span className="mx-auto mb-3 block h-1 w-10 rounded-full bg-slate-200" />
          <div className="rounded-2xl border border-slate-200 p-4">
            <h4 className="text-sm font-extrabold leading-snug text-[#0E1F26]">
              Dr. Vedanti Dental Clinic &amp; Implant Centre
            </h4>
            <div className="mt-1.5 flex items-center gap-1.5 text-xs">
              <span className="font-bold text-[#0E1F26]">4.9</span>
              <span className="flex text-amber-400">
                {Array.from({ length: 5 }).map((_, i) => (
                  <StarIcon key={i} className="h-3 w-3" />
                ))}
              </span>
              <span className="text-slate-500">(268)</span>
            </div>
            <p className="mt-0.5 text-[11px] font-medium text-slate-500">Dental clinic · Vatva</p>

            {/* Action Grid */}
            <div className="mt-4 grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setClickedAction('Directions opened in Maps')}
                className="flex items-center justify-center gap-1 rounded-xl border border-[#1D7A8A]/30 px-2 py-2.5 text-[11px] font-bold text-[#1D7A8A] transition-colors hover:bg-[#EFF7F8]"
              >
                <MapPinIcon className="h-3.5 w-3.5" />
                Directions
              </button>
              <a
                href={CLINIC_INFO.phoneHref}
                onClick={() => setClickedAction('Calling +91 91733 56101')}
                className="flex items-center justify-center gap-1 rounded-xl border border-[#1D7A8A]/30 px-2 py-2.5 text-[11px] font-bold text-[#1D7A8A] transition-colors hover:bg-[#EFF7F8]"
              >
                <PhoneIcon className="h-3.5 w-3.5" />
                Call
              </a>
              <button
                type="button"
                onClick={() => setClickedAction('Website linked from Google')}
                className="rounded-xl border-2 border-[#1D7A8A] px-2 py-2.5 text-[11px] font-bold text-[#1D7A8A] transition-colors hover:bg-[#EFF7F8]"
              >
                Website
              </button>
              <button
                type="button"
                onClick={() => {
                  setClickedAction('Booking sheet launched');
                  onBook();
                }}
                className="rounded-xl bg-[#1D7A8A] px-2 py-2.5 text-[11px] font-bold leading-tight text-white transition-colors hover:bg-[#15606D]"
              >
                Book Appointment
              </button>
            </div>
          </div>

          <div className="mt-3 flex items-center justify-between rounded-xl bg-[#EFF7F8] px-3 py-2">
            <span className="text-[11px] font-semibold text-[#0E1F26]">{clickedAction}</span>
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
          </div>
        </div>
      </div>
    </PhoneFrame>
  );
}

/* ------------------------------------------------------------------ */
/* 03. Social Media Content Mockup                                     */
/* ------------------------------------------------------------------ */

function SocialContentMockup({ onBook }: { onBook: () => void }) {
  const [tab, setTab] = useState<'tip' | 'reel' | 'story'>('tip');

  return (
    <PhoneFrame>
      <div className="min-h-[430px] px-4 pb-5 pt-2">
        {/* Account header */}
        <div className="flex items-center justify-between border-b border-slate-100 pb-2.5">
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#1D7A8A] text-white">
              <ToothIcon className="h-4 w-4" />
            </span>
            <div>
              <p className="text-xs font-bold leading-none text-[#0E1F26]">Dr. Vedanti Dental Clinic</p>
              <p className="mt-0.5 text-[10px] text-slate-500">Vatva</p>
            </div>
          </div>
          <span className="rounded-full bg-[#EFF7F8] px-2.5 py-1 text-[10px] font-bold text-[#1D7A8A]">
            Follow
          </span>
        </div>

        {/* Feed format switcher */}
        <div className="mt-3 grid grid-cols-3 gap-1 rounded-xl bg-slate-100 p-1">
          {[
            { id: 'tip' as const, label: 'Dental Tip' },
            { id: 'reel' as const, label: 'Reel' },
            { id: 'story' as const, label: 'Success Story' },
          ].map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              className={`rounded-lg py-1.5 text-[10px] font-bold transition-all ${
                tab === t.id ? 'bg-white text-[#0E1F26] shadow-sm' : 'text-slate-500 hover:text-[#0E1F26]'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* Active Post Card */}
        {tab === 'tip' && (
          <div className="mt-3">
            <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#198294] to-[#0E4C5A] p-5 text-white">
              <span className="text-[10px] font-bold uppercase tracking-widest text-white/80">
                Dental Tip
              </span>
              <h4 className="mt-2 text-2xl font-extrabold leading-tight">
                3 habits for healthier gums
              </h4>
              <ul className="mt-4 space-y-2 text-xs font-semibold">
                {['Brush twice a day', 'Floss every day', 'Visit every 6 months'].map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <CheckIcon className="h-3.5 w-3.5 text-teal-200" />
                    {item}
                  </li>
                ))}
              </ul>
              <ToothIcon className="pointer-events-none absolute -bottom-5 -right-3 h-28 w-28 text-white/10" />
            </div>
            <div className="mt-2.5 flex items-center gap-4 px-1 text-xs font-semibold text-slate-600">
              <span className="flex items-center gap-1">
                <HeartIcon className="h-4 w-4 text-[#0E1F26]" /> 1.2k
              </span>
              <span className="flex items-center gap-1">
                <ShareIcon className="h-4 w-4 text-[#0E1F26]" /> Share
              </span>
              <span className="ml-auto text-[10px] text-slate-400">Enquiries → DM &amp; WA</span>
            </div>
          </div>
        )}

        {tab === 'reel' && (
          <div className="mt-3">
            <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#0F2F3C] to-[#1D6A79] p-5 text-white">
              <span className="inline-block rounded-full bg-white/15 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider">
                Reel
              </span>
              <h4 className="mt-3 text-2xl font-extrabold leading-tight">
                Why choose
                <br />
                Implants?
              </h4>
              <div className="mt-8 flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-[#0F2F3C] shadow-md">
                  <PlayIcon className="h-5 w-5 translate-x-0.5" />
                </span>
                <span className="text-[11px] font-semibold text-white/80">Watch 30s explainer</span>
              </div>
              <div className="mt-5 h-1 overflow-hidden rounded-full bg-white/25">
                <div className="h-full w-2/5 rounded-full bg-white" />
              </div>
              <ToothIcon className="pointer-events-none absolute -bottom-6 -right-4 h-32 w-32 text-white/10" />
            </div>
            <div className="mt-2.5 flex items-center gap-4 px-1 text-xs font-semibold text-slate-600">
              <span className="flex items-center gap-1">
                <HeartIcon className="h-4 w-4 text-[#0E1F26]" /> 3.4k
              </span>
              <span className="flex items-center gap-1">
                <ShareIcon className="h-4 w-4 text-[#0E1F26]" /> Share
              </span>
            </div>
          </div>
        )}

        {tab === 'story' && (
          <div className="mt-3">
            <div className="relative overflow-hidden rounded-2xl bg-gradient-to-b from-[#0E3946] to-[#197485] p-5 text-center text-white">
              <div className="flex items-center justify-center gap-2">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white text-[#1D7A8A]">
                  <ToothIcon className="h-3.5 w-3.5" />
                </span>
                <span className="text-[11px] font-semibold text-white/90">Patient Success Story</span>
              </div>
              <span className="mx-auto mt-6 flex h-12 w-12 items-center justify-center rounded-full bg-white/20">
                <PlayIcon className="h-5 w-5 translate-x-0.5" />
              </span>
              <p className="mt-5 text-xl font-extrabold leading-tight">
                A confident
                <br />
                smile, restored.
              </p>
              <button
                type="button"
                onClick={onBook}
                className="mt-5 w-full rounded-xl bg-white py-2.5 text-xs font-extrabold text-[#0E1F26] transition-transform hover:scale-[1.02]"
              >
                Tap to Book
              </button>
            </div>
          </div>
        )}

        {/* Before / After mini teaser strip */}
        <div className="mt-3 overflow-hidden rounded-xl border border-slate-200">
          <div className="grid grid-cols-2 text-[9px] font-bold uppercase tracking-wider">
            <div className="bg-[#EFE5D5] px-3 py-2 text-amber-900">Before</div>
            <div className="bg-white px-3 py-2 text-[#1D7A8A]">After</div>
          </div>
          <div className="bg-[#1D7A8A] px-3 py-2 text-center text-[11px] font-bold text-white">
            268+ Happy Smiles in Vatva
          </div>
        </div>
      </div>
    </PhoneFrame>
  );
}

/* ------------------------------------------------------------------ */
/* 04. CRM Enquiry Follow-Up Pipeline Mockup (Interactive Kanban!)     */
/* ------------------------------------------------------------------ */

const STAGE_ORDER: PipelineStage[] = ['new', 'contacted', 'booked', 'recall'];

function sourceBadgeStyle(source: PipelineLead['source']): string {
  if (source === 'WhatsApp') return 'bg-emerald-600 text-white';
  if (source === 'Phone call') return 'bg-amber-600 text-white';
  return 'bg-[#1D7A8A] text-white';
}

function CrmPipelineMockup() {
  const [leads, setLeads] = useState<PipelineLead[]>(INITIAL_PIPELINE_LEADS);
  const [toast, setToast] = useState<string>('Amit Patel confirmed · WhatsApp reminder queued');

  const advanceLead = (id: string) => {
    setLeads((prev) =>
      prev.map((lead) => {
        if (lead.id !== id) return lead;
        const nextIdx = (STAGE_ORDER.indexOf(lead.stage) + 1) % STAGE_ORDER.length;
        const nextStage = STAGE_ORDER[nextIdx];
        const stageLabel = PIPELINE_COLUMNS.find((c) => c.id === nextStage)?.label ?? nextStage;
        const suffix =
          nextStage === 'booked'
            ? ' · WhatsApp reminder queued'
            : nextStage === 'recall'
              ? ' · 6-month alert scheduled'
              : '';
        setToast(`${lead.name} moved to ${stageLabel}${suffix}`);
        return { ...lead, stage: nextStage, highlight: nextStage === 'booked' };
      }),
    );
  };

  return (
    <div className="overflow-hidden rounded-2xl border border-[#0E1F26]/15 bg-white shadow-[0_24px_60px_-18px_rgba(14,31,38,0.22)]">
      {/* Top laptop frame bar */}
      <div className="flex flex-col md:flex-row">
        {/* Sidebar */}
        <aside className="flex items-center justify-between bg-[#0C232C] px-4 py-3 text-white md:w-36 md:flex-col md:items-start md:justify-start md:gap-5 md:py-5">
          <div className="flex items-center gap-2">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#1D7A8A] text-white">
              <ToothIcon className="h-4 w-4" />
            </span>
            <span className="text-xs font-bold leading-tight">
              Dr.
              <br />
              Vedanti
            </span>
          </div>
          <nav className="hidden w-full space-y-1 text-xs font-medium md:block">
            {['Dashboard', 'Pipeline', 'Patients', 'Calendar', 'Reports'].map((item) => (
              <div
                key={item}
                className={`rounded-lg px-2.5 py-2 ${
                  item === 'Pipeline' ? 'bg-white/15 font-bold text-white' : 'text-white/60'
                }`}
              >
                {item}
              </div>
            ))}
          </nav>
          <span className="rounded-full bg-white/10 px-2.5 py-1 text-[10px] font-semibold md:hidden">
            Pipeline
          </span>
        </aside>

        {/* Main Kanban Board */}
        <div className="min-w-0 flex-1 bg-slate-50/60 p-4">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-3">
            <h4 className="text-sm font-extrabold text-[#0E1F26] md:text-base">
              Enquiry &amp; Appointment Pipeline
            </h4>
            <span className="text-[10px] font-semibold text-slate-500">
              Click any card to advance stage
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2.5 lg:grid-cols-4">
            {PIPELINE_COLUMNS.map((col) => {
              const items = leads.filter((l) => l.stage === col.id);
              return (
                <div key={col.id} className="min-h-[210px] rounded-xl bg-slate-100/90 p-2">
                  <div className="mb-2 flex items-center justify-between px-1">
                    <span className="flex items-center gap-1.5 text-[10px] font-bold text-[#0E1F26]">
                      <span className={`h-2 w-2 rounded-full ${col.dotClass}`} />
                      <span className="truncate">{col.label}</span>
                    </span>
                    <span className="flex h-4 min-w-[16px] items-center justify-center rounded-full bg-white px-1 text-[10px] font-bold text-slate-600">
                      {items.length}
                    </span>
                  </div>
                  <div className="space-y-2">
                    {items.map((lead) => (
                      <button
                        key={lead.id}
                        type="button"
                        onClick={() => advanceLead(lead.id)}
                        className={`w-full rounded-lg border bg-white p-2.5 text-left shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md ${
                          lead.highlight ? 'border-emerald-500 ring-1 ring-emerald-200' : 'border-slate-200'
                        }`}
                      >
                        <p className="text-[11px] font-bold leading-tight text-[#0E1F26]">
                          {lead.name}
                        </p>
                        <p className="mt-0.5 text-[10px] leading-tight text-slate-500">
                          {lead.treatment}
                        </p>
                        <span
                          className={`mt-2 inline-block rounded-full px-2 py-0.5 text-[9px] font-bold ${sourceBadgeStyle(
                            lead.source,
                          )}`}
                        >
                          {lead.source}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Live confirmation toast */}
          <div className="mt-3 flex items-center gap-2 rounded-xl border border-emerald-200 bg-white px-3.5 py-2.5 shadow-sm">
            <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-600 text-white">
              <CheckIcon className="h-3 w-3" />
            </span>
            <p className="truncate text-[11px] font-semibold text-[#0E1F26]">{toast}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 05. Automated WhatsApp Reminders Mockup (Interactive Replies!)      */
/* ------------------------------------------------------------------ */

function WhatsAppMockup() {
  const [status, setStatus] = useState<'pending' | 'confirmed' | 'rescheduled'>('confirmed');

  return (
    <PhoneFrame headerBg="bg-[#0B6F5F]" darkStatus>
      {/* WhatsApp Header */}
      <div className="flex items-center gap-2.5 bg-[#0B6F5F] px-4 pb-3 pt-1 text-white">
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white text-[#0B6F5F]">
          <ToothIcon className="h-4 w-4" />
        </span>
        <div className="min-w-0">
          <p className="flex items-center gap-1 truncate text-xs font-bold leading-tight">
            <span className="truncate">Dr. Vedanti Dental Clinic</span>
            <VerifiedBadgeIcon className="h-3.5 w-3.5 shrink-0 text-sky-300" />
          </p>
          <p className="text-[10px] text-white/80">Official business account</p>
        </div>
      </div>

      {/* Chat Area */}
      <div className="flex min-h-[380px] flex-col gap-2.5 bg-[#EDE5DA] p-3.5">
        {/* Outgoing Appointment Message */}
        <div className="max-w-[92%] overflow-hidden rounded-2xl rounded-tl-sm bg-white shadow-sm">
          <div className="px-3.5 py-2.5">
            <p className="text-[10px] font-bold text-[#0B6F5F]">Dr. Vedanti Dental Clinic</p>
            <p className="mt-1 text-xs leading-relaxed text-[#0E1F26]">
              Hello Amit, your appointment for{' '}
              <strong className="font-bold">Monday, 21 Dec at 11:00 AM</strong> is confirmed.
            </p>
          </div>
          <div className="divide-y divide-slate-100 border-t border-slate-100 text-center text-xs font-bold text-[#1D7A8A]">
            <button
              type="button"
              onClick={() => setStatus('confirmed')}
              className="block w-full py-2 hover:bg-slate-50"
            >
              ✓ Confirm
            </button>
            <button
              type="button"
              onClick={() => setStatus('rescheduled')}
              className="block w-full py-2 hover:bg-slate-50"
            >
              Reschedule
            </button>
            <a
              href="https://www.google.com/maps/search/?api=1&query=Dr.+Vedanti+Dental+Clinic+Vatva"
              target="_blank"
              rel="noreferrer"
              className="block w-full py-2 hover:bg-slate-50"
            >
              View Directions
            </a>
          </div>
        </div>

        {/* User reply bubble */}
        <div className="ml-auto rounded-2xl rounded-tr-sm bg-[#D7F5C7] px-3.5 py-2 text-xs font-semibold text-[#0E1F26] shadow-sm">
          {status === 'confirmed' ? '✓ Confirm' : 'Request Reschedule'}
        </div>

        {/* Automated Reply */}
        <div className="max-w-[88%] rounded-2xl rounded-tl-sm bg-white px-3.5 py-2.5 text-xs leading-relaxed text-[#0E1F26] shadow-sm">
          {status === 'confirmed'
            ? 'Thank you, Amit! Your slot is locked in. See you on Monday.'
            : 'No problem, Amit! Reply with your preferred time slot and our team will update it right away.'}
        </div>

        {/* 24-Hour Reminder Bubble */}
        <div className="max-w-[92%] rounded-2xl rounded-tl-sm bg-white px-3.5 py-2.5 shadow-sm">
          <p className="text-[10px] font-bold text-[#0B6F5F]">Reminder · 24 hours to go</p>
          <p className="mt-0.5 text-[11px] leading-snug text-[#0E1F26]">
            Tomorrow, 11:00 AM. See you at Dr. Vedanti Dental Clinic, Vatva.
          </p>
          <a
            href="https://www.google.com/maps/search/?api=1&query=Dr.+Vedanti+Dental+Clinic+Vatva"
            target="_blank"
            rel="noreferrer"
            className="mt-2 flex items-center gap-1 rounded-lg bg-[#EFF7F8] px-2.5 py-1.5 text-[10px] font-bold text-[#1D7A8A]"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[#1D7A8A]" />
            View Directions
            <ArrowRightIcon className="h-3 w-3" />
          </a>
        </div>

        {/* Footer Toast */}
        <div className="mt-auto flex items-center gap-2 rounded-xl bg-[#0C232C] px-3.5 py-2 text-white shadow-md">
          <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-500 text-white">
            <CheckIcon className="h-3 w-3" />
          </span>
          <span className="text-[11px] font-bold">
            {status === 'confirmed'
              ? 'Booking status updated instantly'
              : 'Reschedule request logged in CRM'}
          </span>
        </div>
      </div>
    </PhoneFrame>
  );
}

/* ------------------------------------------------------------------ */
/* 06. Clinic Software Consulting Mockup                               */
/* ------------------------------------------------------------------ */

const PLAN_STAGES = [
  { id: 'Consult', note: 'Digital X-ray & 3D implant scan completed.' },
  { id: 'Implant', note: 'Titanium implant placed seamlessly.' },
  { id: 'Crown', note: 'Custom zirconia crown shade matched.' },
  { id: 'Recall', note: '6-month WhatsApp checkup alert active.' },
] as const;

function ClinicSoftwareMockup() {
  const [stageIdx, setStageIdx] = useState(3);

  return (
    <div className="mx-auto w-full max-w-[470px] overflow-hidden rounded-2xl border border-[#0E1F26]/10 bg-white shadow-[0_24px_60px_-18px_rgba(14,31,38,0.24)]">
      {/* Window chrome */}
      <div className="flex items-center gap-3 bg-[#0C232C] px-4 py-3 text-white">
        <div className="flex gap-1.5" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
        </div>
        <p className="truncate text-xs font-bold">Treatment Plan · Amit Patel · Dental Implant</p>
      </div>

      <div className="p-5">
        {/* Progress Stepper */}
        <div className="grid grid-cols-4 gap-2">
          {PLAN_STAGES.map((stage, idx) => (
            <button
              key={stage.id}
              type="button"
              onClick={() => setStageIdx(idx)}
              className="text-center"
            >
              <span
                className={`block h-1.5 rounded-full transition-colors ${
                  idx <= stageIdx ? 'bg-[#1D7A8A]' : 'bg-slate-200'
                }`}
              />
              <span
                className={`mt-1.5 block text-[11px] font-bold transition-colors ${
                  idx === stageIdx ? 'text-[#0E1F26]' : 'text-slate-400'
                }`}
              >
                {stage.id}
              </span>
            </button>
          ))}
        </div>

        <p className="mt-3 rounded-lg bg-[#EFF7F8] px-3 py-2 text-[11px] font-medium text-[#0E1F26]">
          <span className="font-bold text-[#1D7A8A]">{PLAN_STAGES[stageIdx].id}:</span>{' '}
          {PLAN_STAGES[stageIdx].note}
        </p>

        {/* Feature Cards */}
        <div className="mt-4 space-y-3">
          <div className="flex items-center gap-3.5 rounded-xl border border-slate-100 bg-white p-3.5 shadow-sm">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#DFF0F2] text-[#1D7A8A]">
              <ToothIcon className="h-5 w-5" />
            </span>
            <div>
              <h5 className="text-sm font-extrabold text-[#0E1F26]">Digital Patient Records</h5>
              <p className="text-xs text-slate-500">Histories, notes and X-rays in one place</p>
            </div>
          </div>

          <div className="flex items-center gap-3.5 rounded-xl border border-slate-100 bg-white p-3.5 shadow-sm">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#DFF0F2] text-base font-extrabold text-[#1D7A8A]">
              Rx
            </span>
            <div>
              <h5 className="text-sm font-extrabold text-[#0E1F26]">E-Prescriptions</h5>
              <p className="text-xs text-slate-500">Create and share in seconds</p>
            </div>
          </div>

          <div className="flex items-center gap-3.5 rounded-xl border border-slate-100 bg-white p-3.5 shadow-sm">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#DFF0F2] text-[#1D7A8A]">
              <BellIcon className="h-5 w-5" />
            </span>
            <div>
              <h5 className="text-sm font-extrabold text-[#0E1F26]">6-Month Recall Alerts</h5>
              <p className="text-xs text-slate-500">Patients return on time, automatically</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Dispatcher                                                          */
/* ------------------------------------------------------------------ */

export function ServiceMockup({
  serviceId,
  onBook,
}: {
  serviceId: string;
  onBook: () => void;
}) {
  switch (serviceId) {
    case 'instant-booking':
      return <BookingMockup />;
    case 'google-profile':
      return <GoogleProfileMockup onBook={onBook} />;
    case 'social-content':
      return <SocialContentMockup onBook={onBook} />;
    case 'crm-pipeline':
      return <CrmPipelineMockup />;
    case 'whatsapp-reminders':
      return <WhatsAppMockup />;
    case 'clinic-software':
      return <ClinicSoftwareMockup />;
    default:
      return <BookingMockup />;
  }
}
