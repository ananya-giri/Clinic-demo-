import { useEffect, useState } from 'react';
import {
  buildWhatsAppUrl,
  CLINIC_INFO,
  DATE_OPTIONS,
  TIME_SLOTS,
  TREATMENTS,
} from '../data/services';
import { CalendarIcon, CheckIcon, CloseIcon, ToothIcon } from './Icons';

interface BookingModalProps {
  open: boolean;
  onClose: () => void;
}

export function BookingModal({ open, onClose }: BookingModalProps) {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [treatment, setTreatment] = useState<string>(TREATMENTS[0].label);
  const [dateIdx, setDateIdx] = useState(0);
  const [slot, setSlot] = useState<string>(TIME_SLOTS[1]);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  const selectedDate = DATE_OPTIONS[dateIdx];

  const handleClose = () => {
    onClose();
    window.setTimeout(() => {
      setSubmitted(false);
      setStep(1);
    }, 200);
  };

  return (
    <div
      className="fixed inset-0 z-[90] flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
    >
      <div
        className="absolute inset-0 bg-[#0C232C]/55 backdrop-blur-sm"
        onClick={handleClose}
      />
      <div className="animate-fade-up relative z-10 max-h-[90vh] w-full max-w-md overflow-y-auto rounded-3xl bg-white shadow-2xl">
        {/* Header */}
        <div className="flex items-start justify-between border-b border-slate-100 bg-[#F4F9FA] px-6 py-5">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-wider text-[#1D7A8A]">
              Book in 30 Seconds
            </p>
            <h3 id="booking-modal-title" className="mt-0.5 text-xl font-extrabold text-[#0E1F26]">
              Book Appointment
            </h3>
            <p className="text-xs text-slate-500">{CLINIC_INFO.shortName} · {CLINIC_INFO.area}</p>
          </div>
          <button
            type="button"
            onClick={handleClose}
            className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#0E1F26] shadow-sm transition-colors hover:bg-slate-100"
            aria-label="Close booking dialog"
          >
            <CloseIcon className="h-4 w-4" />
          </button>
        </div>

        <div className="p-6">
          {/* Progress */}
          <div className="mb-5 grid grid-cols-3 gap-2">
            {[
              { n: 1 as const, label: '1. Treatment' },
              { n: 2 as const, label: '2. Date & Time' },
              { n: 3 as const, label: '3. Your Details' },
            ].map((s) => (
              <button
                key={s.n}
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setStep(s.n);
                }}
                className="text-left"
              >
                <span
                  className={`block h-1.5 rounded-full transition-colors ${
                    step >= s.n ? 'bg-[#1D7A8A]' : 'bg-slate-200'
                  }`}
                />
                <span
                  className={`mt-1.5 block text-[11px] font-bold ${
                    step === s.n ? 'text-[#0E1F26]' : 'text-slate-400'
                  }`}
                >
                  {s.label}
                </span>
              </button>
            ))}
          </div>

          {submitted ? (
            <div className="rounded-2xl bg-[#EFF7F8] p-6 text-center">
              <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#1D7A8A] text-white">
                <CheckIcon className="h-6 w-6" />
              </span>
              <h4 className="mt-3 text-lg font-extrabold text-[#0E1F26]">Slot Ready to Confirm!</h4>
              <p className="mt-1.5 text-sm text-slate-600">
                <strong>{treatment}</strong> on <strong>{selectedDate.short}</strong> at{' '}
                <strong>{slot}</strong>.
              </p>
              <a
                href={buildWhatsAppUrl(
                  `Hello Dr. Vedanti Dental Clinic, I would like to book ${treatment} on ${selectedDate.short} at ${slot}. Name: ${name}, Phone: ${phone}.`,
                )}
                target="_blank"
                rel="noreferrer"
                className="mt-5 block w-full rounded-full bg-[#1D7A8A] px-6 py-3.5 text-sm font-bold text-white transition-colors hover:bg-[#15606D]"
              >
                Confirm on WhatsApp
              </a>
              <button
                type="button"
                onClick={handleClose}
                className="mt-3 text-xs font-semibold text-slate-500 hover:text-[#0E1F26]"
              >
                Done
              </button>
            </div>
          ) : step === 1 ? (
            <div className="space-y-2.5">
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
                    className={`flex w-full items-center gap-3.5 rounded-2xl border p-3.5 text-left transition-all ${
                      active
                        ? 'border-[#1D7A8A] bg-[#EFF7F8]'
                        : 'border-slate-200 hover:border-[#1D7A8A]/60 hover:bg-slate-50'
                    }`}
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#DFF0F2] text-[#1D7A8A]">
                      <ToothIcon className="h-5 w-5" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-bold text-[#0E1F26]">{item.label}</p>
                      <p className="text-xs text-slate-500">
                        {item.desc} · {item.duration}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          ) : step === 2 ? (
            <div>
              <div className="flex items-center gap-1.5 text-xs font-bold text-slate-500">
                <CalendarIcon className="h-4 w-4 text-[#1D7A8A]" />
                Select Date
              </div>
              <div className="mt-2.5 grid grid-cols-3 gap-2">
                {DATE_OPTIONS.map((d, i) => (
                  <button
                    key={d.id}
                    type="button"
                    onClick={() => setDateIdx(i)}
                    className={`rounded-xl border px-3 py-2.5 text-xs font-bold transition-colors ${
                      dateIdx === i
                        ? 'border-[#1D7A8A] bg-[#1D7A8A] text-white'
                        : 'border-slate-200 text-[#0E1F26] hover:bg-slate-50'
                    }`}
                  >
                    {d.label}
                  </button>
                ))}
              </div>

              <p className="mt-5 text-xs font-bold text-slate-500">Select Time</p>
              <div className="mt-2.5 grid grid-cols-3 gap-2">
                {TIME_SLOTS.map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setSlot(t)}
                    className={`rounded-xl border px-2 py-2.5 text-xs font-semibold transition-colors ${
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
                className="mt-6 w-full rounded-full bg-[#0C232C] py-3.5 text-sm font-bold text-white transition-colors hover:bg-[#163846]"
              >
                Continue to Details
              </button>
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSubmitted(true);
              }}
              className="space-y-3.5"
            >
              <div>
                <label className="text-xs font-bold text-slate-600">Full name</label>
                <input
                  type="text"
                  required
                  placeholder="Enter your full name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm font-medium text-[#0E1F26] outline-none focus:border-[#1D7A8A] focus:ring-2 focus:ring-[#1D7A8A]/15"
                />
              </div>
              <div>
                <label className="text-xs font-bold text-slate-600">Phone number</label>
                <input
                  type="tel"
                  required
                  placeholder="+91 98XXX XXXXX"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm font-medium text-[#0E1F26] outline-none focus:border-[#1D7A8A] focus:ring-2 focus:ring-[#1D7A8A]/15"
                />
              </div>
              <div className="rounded-xl bg-[#EFF7F8] px-4 py-3 text-xs">
                <p className="font-bold text-[#0E1F26]">{treatment}</p>
                <p className="mt-0.5 text-slate-600">
                  {selectedDate.short} at {slot} · Automated WhatsApp confirmation included
                </p>
              </div>
              <button
                type="submit"
                className="w-full rounded-full bg-[#1D7A8A] py-3.5 text-sm font-bold text-white transition-colors hover:bg-[#15606D]"
              >
                Confirm Appointment
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
