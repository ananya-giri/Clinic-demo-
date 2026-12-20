import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
  type RefObject,
} from 'react';
import { BookingModal } from './components/BookingModal';
import { GrowthServicesSection } from './components/GrowthServicesSection';
import { ArrowUpRightIcon, ToothIcon } from './components/Icons';
import { CLINIC_INFO, DEFAULT_WHATSAPP_URL, GROWTH_SERVICES } from './data/services';

/* ------------------------------------------------------------------ */
/* Image URLs (exact)                                                  */
/* ------------------------------------------------------------------ */

const HERO_IMAGE =
  'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260624_113640_ccf3cf97-d447-425b-a134-d7b09fc743fc.png&w=1280&q=85';

const SECTION2_IMAGE =
  'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260624_114219_414dfe80-f15c-4e25-bf52-b13721f4bd88.png&w=1280&q=85';

const SECTION3_IMG1 =
  'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260624_115253_c19ab167-8dd5-48b4-967d-b9f0d9d6e8fb.png&w=1280&q=85';

const SECTION3_IMG2 =
  'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260624_115237_fc519057-6e87-4abf-999a-9610b8b085b4.png&w=1280&q=85';

const SECTION3_BG =
  'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260624_114355_752ba9e6-0942-4abb-9047-5d9bb16632e9.png&w=1280&q=85';
const BOOK_IMAGE = '/images/book.webp.b64';
const HERO_VIDEO = '/videos/hero.mp4';
const GALLERY_VIDEO = '/videos/gallery.mp4';
const IMPLANT1_VIDEO = '/videos/implant1.mp4';
const IMPLANT2_VIDEO = '/videos/implant2.mp4';
const PATIENT_VIDEO = '/videos/patient.mp4';
const BOOK_VIDEO = '/videos/book.mp4';

/* ------------------------------------------------------------------ */
/* Data                                                                */
/* ------------------------------------------------------------------ */

const featureBars = ['Instant Online Booking', '4.9 ★ · 268+ Google Reviews', 'Automated WhatsApp Reminders'];

/* ------------------------------------------------------------------ */
/* Hooks                                                               */
/* ------------------------------------------------------------------ */

function useIsMobile(): boolean {
  const [isMobile, setIsMobile] = useState<boolean>(
    () => typeof window !== 'undefined' && window.matchMedia('(max-width: 767px)').matches,
  );

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 767px)');
    const onChange = (e: MediaQueryListEvent) => setIsMobile(e.matches);
    setIsMobile(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  return isMobile;
}

interface MaskPosition {
  x: number;
  y: number;
  sw: number;
  sh: number;
}

function useMaskPositions(
  containerRef: RefObject<HTMLElement | null>,
  cardRefs: RefObject<(HTMLElement | null)[]>,
  count: number,
): MaskPosition[] {
  const [positions, setPositions] = useState<MaskPosition[]>(() =>
    Array.from({ length: count }, () => ({ x: 0, y: 0, sw: 0, sh: 0 })),
  );

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const measure = () => {
      const sectionRect = container.getBoundingClientRect();
      const next: MaskPosition[] = [];
      for (let i = 0; i < count; i += 1) {
        const card = cardRefs.current?.[i];
        if (card) {
          const rect = card.getBoundingClientRect();
          next.push({
            x: rect.left - sectionRect.left,
            y: rect.top - sectionRect.top,
            sw: sectionRect.width,
            sh: sectionRect.height,
          });
        } else {
          next.push({ x: 0, y: 0, sw: sectionRect.width, sh: sectionRect.height });
        }
      }
      setPositions((prev) =>
        prev.length === next.length &&
        prev.every(
          (p, i) =>
            Math.abs(p.x - next[i].x) < 0.5 &&
            Math.abs(p.y - next[i].y) < 0.5 &&
            Math.abs(p.sw - next[i].sw) < 0.5 &&
            Math.abs(p.sh - next[i].sh) < 0.5,
        )
          ? prev
          : next,
      );
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(container);
    window.addEventListener('resize', measure);
    const settle = window.setTimeout(measure, 350);
    return () => {
      observer.disconnect();
      window.removeEventListener('resize', measure);
      window.clearTimeout(settle);
    };
  }, [containerRef, cardRefs, count]);

  return positions;
}

function useImageWidth(src: string, containerRef: RefObject<HTMLElement | null>): number {
  const [imageWidth, setImageWidth] = useState(0);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    let naturalWidth = 0;
    let naturalHeight = 0;
    let cancelled = false;

    const compute = () => {
      if (!naturalWidth || !naturalHeight) return;
      const sectionHeight = container.getBoundingClientRect().height;
      setImageWidth(naturalWidth * (sectionHeight / naturalHeight));
    };

    const img = new Image();
    img.onload = () => {
      if (cancelled) return;
      naturalWidth = img.naturalWidth;
      naturalHeight = img.naturalHeight;
      compute();
    };
    img.src = src;

    const observer = new ResizeObserver(compute);
    observer.observe(container);
    return () => {
      cancelled = true;
      observer.disconnect();
    };
  }, [src, containerRef]);

  return imageWidth;
}

function useStaggeredReveal(count: number, threshold = 0) {
  const containerRef = useRef<HTMLElement | null>(null);
  const [visible, setVisible] = useState(false);
  void count;

  useEffect(() => {
    const el = containerRef.current;
    if (!el || !('IntersectionObserver' in window)) {
      setVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold, rootMargin: '0px 0px -5% 0px' },
    );
    observer.observe(el);
    // Mobile-first safety net: content must never stay hidden waiting on an
    // observer. If it has not fired shortly after mount, show everything.
    const failsafe = window.setTimeout(() => setVisible(true), 900);
    return () => {
      observer.disconnect();
      window.clearTimeout(failsafe);
    };
  }, [threshold]);

  const getAnimStyle = useCallback(
    (index: number): CSSProperties => ({
      opacity: visible ? 1 : 0,
      transform: visible ? 'translateY(0)' : 'translateY(22px)',
      transition: `opacity 0.55s cubic-bezier(0.16,1,0.3,1) ${index * 100}ms, transform 0.55s cubic-bezier(0.16,1,0.3,1) ${index * 100}ms`,
    }),
    [visible],
  );

  return { containerRef, getAnimStyle };
}

/* ------------------------------------------------------------------ */
/* MaskedCard                                                          */
/* ------------------------------------------------------------------ */

interface MaskedCardProps {
  bgImage: string;
  videoSrc?: string;
  position: MaskPosition;
  imageWidth: number;
  focalX: number;
  className?: string;
  children?: ReactNode;
  cardRef?: (el: HTMLElement | null) => void;
  style?: CSSProperties;
}

function MaskedCard({
  bgImage,
  videoSrc,
  position,
  imageWidth,
  focalX,
  className,
  children,
  cardRef,
  style,
}: MaskedCardProps) {
  const overflow = imageWidth > position.sw ? imageWidth - position.sw : 0;
  void overflow; void focalX; void bgImage; void videoSrc; void imageWidth; void position;
  const [tilt, setTilt] = useState<CSSProperties>({});
  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!window.matchMedia('(pointer:fine)').matches) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const r = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    setTilt({
      transform: `perspective(900px) rotateX(${(0.5 - py) * 5}deg) rotateY(${(px - 0.5) * 6}deg) translateY(-3px)`,
      transition: 'transform 0.15s ease-out',
      ['--mx' as string]: `${px * 100}%`,
      ['--my' as string]: `${py * 100}%`,
    } as CSSProperties);
  };
  return (
    <div
      ref={cardRef}
      onMouseMove={onMove}
      onMouseLeave={() => setTilt({ transition: 'transform 0.5s cubic-bezier(0.16,1,0.3,1)' })}
      className={`tilt-card glass-panel relative z-10 overflow-hidden ${className ?? ''}`}
      style={{
        ...style,
        ...tilt,
        // Glass panel over the single stage video: no per-card image slice,
        // so every layer moves together by construction.
      }}
    >
      {children}
    </div>
  );
}

const b64Cache = new Map<string, Promise<string>>();
function useB64Url(path: string): string | undefined {
  const [url, setUrl] = useState<string | undefined>(undefined);
  useEffect(() => {
    if (!path) return;
    let alive = true;
    if (!b64Cache.has(path)) {
      b64Cache.set(
        path,
        fetch(path)
          .then((r) => r.text())
          .then((b64) => {
            const bin = atob(b64.trim());
            const bytes = new Uint8Array(bin.length);
            for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
            const type = path.includes('.mp4') ? 'video/mp4' : 'image/webp';
            return URL.createObjectURL(new Blob([bytes], { type }));
          }),
      );
    }
    b64Cache.get(path)?.then((u) => {
      if (alive) setUrl(u);
    }).catch(() => undefined);
    return () => {
      alive = false;
    };
  }, [path]);
  return url;
}

function LoopVideo({
  src,
  poster,
  label,
}: {
  src: string;
  poster: string;
  label: string;
}) {
  const decoded = useB64Url(`${src}.b64`);
  const decodedPoster = useB64Url(poster.endsWith('.b64') ? poster : '');
  return (
    <video
      src={decoded}
      poster={poster.endsWith('.b64') ? decodedPoster : poster}
      autoPlay
      muted
      loop
      playsInline
      preload="auto"
      aria-label={label}
      className="h-full w-full object-cover"
    />
  );
}

/* ------------------------------------------------------------------ */
/* Snappy Splash Screen                                                */
/* ------------------------------------------------------------------ */

function StageVideo({ src, poster, className }: { src: string; poster: string; className?: string }) {
  const decoded = useB64Url(`${src}.b64`);
  return (
    <div
      className={className ?? "absolute inset-x-3 bottom-1.5 top-20 overflow-hidden rounded-2xl md:inset-x-5 md:bottom-2 md:top-[76px]"}
      aria-hidden="true"
    >
      <video
        src={decoded}
        poster={poster}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        className="h-full w-full object-cover"
        style={{ objectPosition: '78% center' }}
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-white/75 via-white/30 to-transparent" />
    </div>
  );
}

function SplashScreen({ onComplete }: { onComplete: () => void }) {
  const [count, setCount] = useState(0);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    let step = 0;
    const interval = window.setInterval(() => {
      step += 4;
      if (step >= 100) {
        setCount(100);
        window.clearInterval(interval);
        window.setTimeout(() => setExiting(true), 120);
        window.setTimeout(onComplete, 580);
      } else {
        setCount(step);
      }
    }, 18);
    return () => window.clearInterval(interval);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div
      className={`fixed inset-0 z-[100] flex items-end justify-between bg-white transition-opacity duration-500 ${
        exiting ? 'pointer-events-none opacity-0' : 'opacity-100'
      }`}
      aria-hidden="true"
    >
      <div className="p-6 text-7xl font-bold leading-none tabular-nums text-[#0E1F26] md:p-10 md:text-9xl">
        {count}
      </div>
      <div className="p-6 text-right md:p-10">
        <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[#1D7A8A] text-white">
          <ToothIcon className="h-6 w-6" />
        </span>
        <p className="mt-2 text-xs font-bold uppercase tracking-wider text-slate-500">
          {CLINIC_INFO.shortName}
        </p>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Navbar                                                              */
/* ------------------------------------------------------------------ */

type Page = 'home' | 'treatments' | 'implants' | 'book';

const NAV_LINKS: { label: string; page: Page }[] = [
  { label: 'Home', page: 'home' },
  { label: 'Treatments', page: 'treatments' },
  { label: 'Implants', page: 'implants' },
  { label: 'Book', page: 'book' },
];

function scrollToId(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
}

function Navbar({
  page,
  navigate,
  onOpenBooking,
}: {
  page: Page;
  navigate: (p: Page) => void;
  onOpenBooking: () => void;
}) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  const go = (p: Page) => {
    setOpen(false);
    navigate(p);
  };

  return (
    <>
      <header className="fixed left-0 right-0 top-0 z-50 flex items-center justify-between border-b border-black/5 bg-white/85 px-4 py-2.5 backdrop-blur-md md:px-6 md:py-3">
        <button
          type="button"
          onClick={() => navigate('home')}
          className="flex items-center gap-2.5 text-left"
          aria-label="Dr. Vedanti Dental Clinic home"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#1D7A8A] text-white md:h-10 md:w-10">
            <ToothIcon className="h-5 w-5" />
          </span>
          <span className="flex flex-col">
            <span className="text-base font-extrabold uppercase leading-none tracking-tight text-[#0E1F26] md:text-lg">
              Dr. Vedanti Dental
            </span>
            <span className="mt-1 block text-[9px] font-semibold uppercase tracking-wider text-slate-500">
              clinic &amp; implant centre · vatva
            </span>
          </span>
        </button>

        <nav className="hidden items-center gap-6 lg:flex" aria-label="Primary navigation">
          {NAV_LINKS.map((link) => (
            <button
              key={link.label}
              type="button"
              onClick={() => navigate(link.page)}
              className={`text-sm font-semibold transition-colors hover:text-[#0E1F26] ${
                page === link.page
                  ? 'text-[#0E1F26] underline decoration-[#1D7A8A] decoration-2 underline-offset-4'
                  : 'text-slate-600'
              }`}
            >
              {link.label}
            </button>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <span className="hidden rounded-full bg-[#EFF7F8] px-3.5 py-2 text-xs font-bold text-[#0E1F26] xl:inline-flex">
            {CLINIC_INFO.rating} ★ · {CLINIC_INFO.reviewCount} Reviews
          </span>
          <button
            type="button"
            onClick={onOpenBooking}
            className="rounded-full bg-[#0C232C] px-5 py-2.5 text-sm font-bold text-white transition-all hover:scale-[1.02] hover:bg-[#1D7A8A]"
          >
            Book Appointment
          </button>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="relative z-[70] flex h-10 w-10 items-center justify-center lg:hidden"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
        >
          <span
            className={`absolute h-0.5 w-6 rounded-full bg-[#0E1F26] transition-all duration-300 ease-[cubic-bezier(0.76,0,0.24,1)] ${
              open ? 'translate-y-0 rotate-45' : '-translate-y-2'
            }`}
          />
          <span
            className={`absolute h-0.5 w-6 rounded-full bg-[#0E1F26] transition-all duration-300 ease-[cubic-bezier(0.76,0,0.24,1)] ${
              open ? 'scale-x-0 opacity-0' : 'scale-x-100 opacity-100'
            }`}
          />
          <span
            className={`absolute h-0.5 w-6 rounded-full bg-[#0E1F26] transition-all duration-300 ease-[cubic-bezier(0.76,0,0.24,1)] ${
              open ? 'translate-y-0 -rotate-45' : 'translate-y-2'
            }`}
          />
        </button>
      </header>

      <div
        className={`fixed inset-0 z-[60] lg:hidden ${open ? 'pointer-events-auto' : 'pointer-events-none'}`}
        aria-hidden={!open}
      >
        <div
          onClick={() => setOpen(false)}
          className={`absolute inset-0 bg-black/25 backdrop-blur-sm transition-opacity duration-500 ${
            open ? 'opacity-100' : 'opacity-0'
          }`}
        />
        <aside
          className={`absolute right-0 top-0 h-full w-[85%] max-w-sm bg-white shadow-2xl transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] ${
            open ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          <nav className="flex h-full flex-col justify-start gap-2 overflow-y-auto px-8 pb-10 pt-24">
            {NAV_LINKS.map((link, i) => (
              <button
                key={link.label}
                type="button"
                onClick={() => go(link.page)}
                style={{
                  transitionDelay: open ? `${80 + i * 50}ms` : '0ms',
                  color: page === link.page ? '#1D7A8A' : '#0E1F26',
                  opacity: open ? 1 : 0,
                  transform: open ? 'translateX(0)' : 'translateX(2rem)',
                }}
                className="text-left text-3xl font-extrabold transition-all duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] hover:text-[#1D7A8A]"
              >
                {link.label}
              </button>
            ))}
            <div
              style={{
                transitionDelay: open ? '380ms' : '0ms',
                opacity: open ? 1 : 0,
                transform: open ? 'translateX(0)' : 'translateX(2rem)',
              }}
              className="mt-8 border-t border-slate-200 pt-8 transition-all duration-500 ease-[cubic-bezier(0.76,0,0.24,1)]"
            >
              <p className="mb-4 text-sm font-semibold text-[#0E1F26]">
                {CLINIC_INFO.rating} ★ · {CLINIC_INFO.reviewCount} Reviews · {CLINIC_INFO.phoneDisplay}
              </p>
              <button
                type="button"
                onClick={() => {
                  setOpen(false);
                  onOpenBooking();
                }}
                className="block w-full rounded-full bg-[#0C232C] px-6 py-4 text-center text-sm font-bold text-white transition-colors hover:bg-[#1D7A8A]"
              >
                Book Appointment
              </button>
            </div>
          </nav>
        </aside>
      </div>
    </>
  );
}

/* ------------------------------------------------------------------ */
/* App                                                                 */
/* ------------------------------------------------------------------ */

function Site({
  page,
  navigate,
  showSplash,
  setShowSplash,
}: {
  page: Page;
  navigate: (p: Page) => void;
  showSplash: boolean;
  setShowSplash: (v: boolean) => void;
}) {
  const [activeServiceIdx, setActiveServiceIdx] = useState(0);
  const [bookingOpen, setBookingOpen] = useState(false);
  const isMobile = useIsMobile();

  const section1Ref = useRef<HTMLElement | null>(null);
  const section2Ref = useRef<HTMLElement | null>(null);
  const s1Cards = useRef<(HTMLElement | null)[]>([]);
  const s2Cards = useRef<(HTMLElement | null)[]>([]);

  const s1Reveal = useStaggeredReveal(4);
  const s2Reveal = useStaggeredReveal(4);
  const s3Reveal = useStaggeredReveal(4);

  const s1Positions = useMaskPositions(section1Ref, s1Cards, 4);
  const s2Positions = useMaskPositions(section2Ref, s2Cards, 4);
  const s1ImageWidth = useImageWidth(HERO_IMAGE, section1Ref);
  const s2ImageWidth = useImageWidth(SECTION2_IMAGE, section2Ref);

  const setSection1 = useCallback(
    (el: HTMLElement | null) => {
      section1Ref.current = el;
      s1Reveal.containerRef.current = el;
    },
    [s1Reveal.containerRef],
  );
  const setSection2 = useCallback(
    (el: HTMLElement | null) => {
      section2Ref.current = el;
      s2Reveal.containerRef.current = el;
    },
    [s2Reveal.containerRef],
  );

  useEffect(() => {
    const els = document.querySelectorAll('.reveal:not(.in)');
    if (!('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('in'));
      return;
    }
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('in');
            io.unobserve(e.target);
          }
        }),
      { threshold: 0, rootMargin: '0px 0px -5% 0px' },
    );
    els.forEach((el) => io.observe(el));
    const failsafe = window.setTimeout(
      () => document.querySelectorAll('.reveal').forEach((el) => el.classList.add('in')),
      1200,
    );
    return () => {
      io.disconnect();
      window.clearTimeout(failsafe);
    };
  }, [page]);

  const jumpToService = useCallback((idx: number) => {
    setActiveServiceIdx(idx);
    window.setTimeout(() => scrollToId('growth-services'), 40);
  }, []);

  return (
    <div className="page-enter bg-white">
      {showSplash && <SplashScreen onComplete={() => setShowSplash(false)} />}
      <Navbar page={page} navigate={navigate} onOpenBooking={() => setBookingOpen(true)} />
      <BookingModal open={bookingOpen} onClose={() => setBookingOpen(false)} />

      {/* ---------------- Page 1 — Home ---------------- */}
      {page === 'home' && (
      <section
        id="home"
        ref={setSection1}
        className="relative flex min-h-[100svh] w-full flex-col gap-1.5 overflow-hidden px-3 pb-1.5 pt-20 md:h-screen md:min-h-[640px] md:gap-2 md:px-5 md:pb-2 md:pt-[76px]"
      >
        <StageVideo src={HERO_VIDEO} poster={HERO_IMAGE} />
        {featureBars.map((label, i) => (
          <MaskedCard
            key={label}
            bgImage={HERO_IMAGE}
            videoSrc={HERO_VIDEO}
            position={s1Positions[i]}
            imageWidth={s1ImageWidth}
            focalX={isMobile ? 0.7 : 0.8}
            cardRef={(el) => {
              s1Cards.current[i] = el;
            }}
            style={s1Reveal.getAnimStyle(i)}
            className="relative h-12 w-full shrink-0 overflow-hidden rounded-xl md:h-[72px] md:rounded-2xl"
          >
            <div
              className="pointer-events-none absolute inset-0 bg-gradient-to-r from-white/55 via-white/35 to-white/15 md:from-white/35 md:via-transparent md:to-transparent"
              aria-hidden="true"
            />
            <span className="relative z-10 flex h-full items-center justify-center px-3 text-center text-sm font-bold text-[#0E1F26] sm:text-base md:text-3xl">
              {label}
            </span>
          </MaskedCard>
        ))}

        <MaskedCard
          bgImage={HERO_IMAGE}
            videoSrc={HERO_VIDEO}
          position={s1Positions[3]}
          imageWidth={s1ImageWidth}
          focalX={isMobile ? 0.7 : 0.8}
          cardRef={(el) => {
            s1Cards.current[3] = el;
          }}
          style={s1Reveal.getAnimStyle(3)}
          className="relative flex min-h-[380px] w-full flex-1 flex-col justify-between overflow-hidden rounded-xl p-4 md:min-h-0 md:rounded-2xl md:p-7"
        >
          <div
            className="pointer-events-none absolute inset-0 bg-gradient-to-r from-white/65 via-white/25 to-transparent md:from-white/40 md:via-transparent"
            aria-hidden="true"
          />
          <span className="floaty absolute right-4 top-4 z-10 rounded-full bg-white/85 px-4 py-2 text-xs font-bold text-[#0E1F26] shadow-lg backdrop-blur md:right-7 md:top-7 md:text-sm">
            ★ {CLINIC_INFO.rating} · {CLINIC_INFO.reviewCount} reviews
          </span>
          <span className="sparkle absolute right-[22%] top-[30%] z-10 text-2xl text-white drop-shadow" aria-hidden="true">✦</span>
          <span className="sparkle absolute right-[10%] top-[52%] z-10 text-lg text-white drop-shadow" style={{ animationDelay: '0.9s' }} aria-hidden="true">✦</span>
          <p className="relative z-10 max-w-[260px] text-xs font-semibold leading-4 text-[#0E1F26] md:max-w-[340px] md:text-sm md:leading-5">
            {CLINIC_INFO.tagline}
            <br />
            Vatva’s trusted clinic, now bookable in 30 seconds
          </p>

          <div className="relative z-10 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="mb-1 block text-xs font-bold text-[#0E1F26] md:mb-2 md:text-sm">
                Trusted Dentist in Vatva · 4.9 ★
              </span>
              <h1 className="text-[clamp(2.85rem,11vw,10.5rem)] font-bold leading-[0.82] tracking-tight text-[#0E1F26]">
                <AnimatedWord word="Dental" delay={0.15} />
                <br />
                <span className="text-shine">
                  <AnimatedWord word="Care" delay={0.55} />
                </span>
              </h1>
            </div>
            <div className="flex flex-col items-start gap-2 sm:items-end">
              <button
                type="button"
                onClick={() => setBookingOpen(true)}
                className="rounded-full bg-[#0C232C] px-5 py-3 text-xs font-extrabold text-white shadow-lg transition-transform hover:scale-105 hover:bg-[#1D7A8A] md:bg-white md:px-7 md:py-3.5 md:text-sm md:text-[#0E1F26] md:hover:bg-white"
              >
                Book in 30 Seconds
              </button>
              <button
                type="button"
                onClick={() => scrollToId('growth-services')}
                className="rounded-full bg-white/90 px-4 py-1.5 text-xs font-bold text-[#0E1F26] shadow-sm backdrop-blur-md transition-colors hover:bg-white md:bg-[#0C232C]/80 md:text-white md:hover:bg-[#0C232C]"
              >
                Explore all 6 services ↓
              </button>
            </div>
          </div>
        </MaskedCard>
      </section>

      )}
      {page === 'home' && (
        <>
          <Marquee />
          <NextPage label="See treatments & 6 services" onClick={() => navigate('treatments')} />
        </>
      )}

      {/* ---------------- Page 2 — Treatments ---------------- */}
      {page === 'treatments' && (
      <>
      <PageHead eyebrow="Treatments · Smile Gallery" title="Smile makeover, built around you." />
      {/* ---------------- Section 2 — Smile Gallery & 6 Services Bar ---------------- */}
      <section
        id="services"
        ref={setSection2}
        className="relative flex w-full flex-col gap-1.5 overflow-hidden px-3 pb-1.5 pt-1.5 md:h-screen md:min-h-[680px] md:gap-2 md:px-5 md:pb-2 md:pt-2"
      >
        <StageVideo
          src={GALLERY_VIDEO}
          poster={SECTION2_IMAGE}
          className="absolute inset-x-3 bottom-1.5 top-1.5 overflow-hidden rounded-2xl md:inset-x-5 md:bottom-2 md:top-2"
        />
        <div className="relative z-10 grid min-h-0 flex-1 grid-cols-1 grid-rows-[auto_auto_auto_auto] gap-1.5 md:grid-cols-2 md:grid-rows-[1fr_1fr_0.85fr] md:gap-2">
          <MaskedCard
            bgImage={SECTION2_IMAGE}
            videoSrc={GALLERY_VIDEO}
            position={s2Positions[0]}
            imageWidth={s2ImageWidth}
            focalX={isMobile ? 0.65 : 0.8}
            cardRef={(el) => {
              s2Cards.current[0] = el;
            }}
            style={s2Reveal.getAnimStyle(0)}
            className="relative flex min-h-[168px] flex-col justify-between overflow-hidden rounded-xl p-4 md:min-h-0 md:rounded-2xl md:p-7"
          >
            <div
              className="pointer-events-none absolute inset-0 bg-gradient-to-r from-white/85 via-white/50 to-transparent md:from-white/55 md:via-transparent"
              aria-hidden="true"
            />
            <h2 className="relative z-10 text-2xl font-extrabold tracking-tight text-[#0E1F26] md:text-3xl">
              Smile Gallery
            </h2>
            <p className="relative z-10 text-xs font-bold text-[#0E1F26] md:text-sm">
              Real smiles from Vatva · 4.9 ★ · 268+ Google reviews
            </p>
          </MaskedCard>

          <MaskedCard
            bgImage={SECTION2_IMAGE}
            videoSrc={GALLERY_VIDEO}
            position={s2Positions[1]}
            imageWidth={s2ImageWidth}
            focalX={isMobile ? 0.65 : 0.8}
            cardRef={(el) => {
              s2Cards.current[1] = el;
            }}
            style={s2Reveal.getAnimStyle(1)}
            className="relative flex min-h-[210px] items-end justify-between gap-3 overflow-hidden rounded-xl p-4 md:row-span-2 md:min-h-0 md:rounded-2xl md:p-7"
          >
            <div
              className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-white/85 via-white/45 to-transparent md:from-black/45 md:via-black/15 md:to-transparent"
              aria-hidden="true"
            />
            <p className="relative z-10 max-w-[210px] rounded-xl bg-white/85 px-3.5 py-2.5 text-xs font-bold leading-4 text-[#0E1F26] shadow-sm backdrop-blur-md md:max-w-[260px] md:bg-white/90 md:text-sm md:leading-5">
              Book from any phone, 24/7 —
              <br />
              your slot is 30 seconds away.
            </p>
            <a
              href={CLINIC_INFO.phoneHref}
              className="relative z-10 shrink-0 rounded-full bg-[#0C232C] px-5 py-3 text-sm font-bold text-white shadow-lg transition-transform hover:scale-105 hover:bg-[#1D7A8A] md:bg-white md:px-8 md:py-5 md:text-xl md:text-[#0E1F26] md:hover:bg-white"
            >
              Call Us
            </a>
          </MaskedCard>

          <MaskedCard
            bgImage={SECTION2_IMAGE}
            videoSrc={GALLERY_VIDEO}
            position={s2Positions[2]}
            imageWidth={s2ImageWidth}
            focalX={isMobile ? 0.65 : 0.8}
            cardRef={(el) => {
              s2Cards.current[2] = el;
            }}
            style={s2Reveal.getAnimStyle(2)}
            className="relative flex min-h-[168px] items-center overflow-hidden rounded-xl p-4 md:min-h-0 md:items-start md:rounded-2xl md:p-7"
          >
            <div
              className="pointer-events-none absolute inset-0 bg-gradient-to-r from-white/85 via-white/50 to-transparent md:from-white/55 md:via-transparent"
              aria-hidden="true"
            />
            <h2 className="relative z-10 text-[clamp(2.75rem,11vw,5.5rem)] font-extrabold leading-[0.9] tracking-tight text-[#0E1F26]">
              Smile
              <br />
              makeover
            </h2>
          </MaskedCard>

          {/* Interactive 6-Service Mosaic Strip */}
          <MaskedCard
            bgImage={SECTION2_IMAGE}
            videoSrc={GALLERY_VIDEO}
            position={s2Positions[3]}
            imageWidth={s2ImageWidth}
            focalX={isMobile ? 0.65 : 0.8}
            cardRef={(el) => {
              s2Cards.current[3] = el;
            }}
            style={s2Reveal.getAnimStyle(3)}
            className="relative col-span-1 overflow-hidden rounded-xl md:col-span-2 md:min-h-0 md:rounded-2xl"
          >
            <div className="relative z-10 grid h-full grid-cols-2 gap-2 p-2 md:flex md:flex-nowrap md:gap-2 md:p-3">
              {GROWTH_SERVICES.map((svc, idx) => {
                const isActive = idx === activeServiceIdx;
                return (
                  <button
                    key={svc.id}
                    type="button"
                    onClick={() => jumpToService(idx)}
                    className={`group flex min-h-[104px] flex-1 flex-col justify-between rounded-xl p-3 text-left transition-all duration-300 md:min-h-0 md:min-w-0 md:rounded-2xl md:p-5 ${
                      isActive
                        ? 'bg-white/95 text-[#0E1F26] shadow-lg backdrop-blur-md'
                        : 'bg-[#0C232C]/80 text-white backdrop-blur-xl hover:bg-white/95 hover:text-[#0E1F26]'
                    }`}
                  >
                    <div>
                      <h3 className="whitespace-pre-line text-sm font-bold leading-[1.1] sm:text-base md:text-[1.45rem] lg:text-[1.65rem]">
                        {svc.mosaicTitle}
                      </h3>
                      <p
                        className={`mt-1 text-[11px] font-semibold leading-snug ${
                          isActive
                            ? 'text-[#1D7A8A]'
                            : 'text-teal-200 group-hover:text-[#1D7A8A]'
                        }`}
                      >
                        {svc.metricValue}
                      </p>
                    </div>
                    <span
                      className={`mt-2 flex h-7 w-7 items-center justify-center self-end rounded-full border text-[11px] font-bold transition-colors md:h-11 md:w-11 md:text-sm ${
                        isActive
                          ? 'border-[#0E1F26] text-[#0E1F26]'
                          : 'border-white/80 text-white group-hover:border-[#0E1F26] group-hover:text-[#0E1F26]'
                      }`}
                    >
                      {svc.num}
                    </span>
                  </button>
                );
              })}
            </div>
          </MaskedCard>
        </div>
      </section>

      {/* ---------------- Section 2.5 — Full Interactive 6 Services Showcase ---------------- */}
      <GrowthServicesSection
        activeIndex={activeServiceIdx}
        onSelectIndex={setActiveServiceIdx}
        onOpenBooking={() => setBookingOpen(true)}
      />

      <NextPage label="Explore implant dentistry" onClick={() => navigate('implants')} />
      </>
      )}

      {/* ---------------- Page 3 — Implants ---------------- */}
      {page === 'implants' && (
      <>
      <PageHead eyebrow="Implant Centre · Vatva" title="Implant dentistry, done gently." />
      {/* ---------------- Section 3 — Implant Dentistry ---------------- */}
      <section
        id="about"
        ref={(el) => {
          s3Reveal.containerRef.current = el;
        }}
        className="flex min-h-screen w-full flex-col gap-1.5 overflow-hidden px-3 pb-1.5 pt-1.5 md:h-screen md:min-h-[680px] md:gap-2 md:px-5 md:pb-2 md:pt-2"
      >
        <div className="grid min-h-0 flex-1 grid-cols-1 gap-1.5 md:grid-cols-2 md:gap-2">
          <div className="flex flex-col gap-1.5 md:gap-2">
            <div
              style={s3Reveal.getAnimStyle(0)}
              className="flex min-h-[180px] flex-[1.2] flex-col justify-between rounded-xl bg-stone-50 p-5 md:min-h-0 md:rounded-2xl md:p-7"
            >
              <h2 className="text-[clamp(2.8rem,6.5vw,6rem)] font-bold leading-[0.95] text-[#0E1F26]">
                Implant
                <br />
                Dentistry
              </h2>
              <p className="text-xs font-semibold text-[#1D7A8A] md:text-sm">
                Digital X-rays, Treatment Plans &amp; Recall Alerts · Vatva
              </p>
            </div>

            <div
              style={s3Reveal.getAnimStyle(1)}
              className="flex min-h-[140px] flex-1 gap-1.5 md:min-h-0 md:gap-2"
            >
              <div className="flex-1 overflow-hidden rounded-xl md:rounded-2xl">
                <LoopVideo src={IMPLANT1_VIDEO} poster={SECTION3_IMG1} label="Dental implant procedure" />
              </div>
              <div className="flex-1 overflow-hidden rounded-xl md:rounded-2xl">
                <LoopVideo src={IMPLANT2_VIDEO} poster={SECTION3_IMG2} label="Dental restoration" />
              </div>
            </div>

            <div
              style={s3Reveal.getAnimStyle(2)}
              className="flex min-h-[160px] flex-[0.8] items-end justify-between rounded-xl bg-[#E6EFF0] p-5 md:min-h-0 md:rounded-2xl md:p-7"
            >
              <div>
                <p className="mb-2 text-xs font-bold uppercase tracking-wider text-[#1D7A8A] md:mb-3 md:text-xs">
                  Free Consultation
                </p>
                <h3 className="text-xl font-bold leading-6 text-[#0E1F26] md:text-3xl md:leading-8">
                  Book Your
                  <br />
                  Appointment
                  <br />
                  Today
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setBookingOpen(true)}
                className="rounded-full bg-[#0C232C] px-5 py-3 text-sm font-bold text-white shadow-md transition-transform hover:scale-105 hover:bg-[#1D7A8A] md:px-8 md:py-4 md:text-lg"
              >
                Book Online
              </button>
            </div>
          </div>

          <div
            style={s3Reveal.getAnimStyle(3)}
            className="relative min-h-[350px] overflow-hidden rounded-xl md:min-h-0 md:rounded-2xl"
          >
            <LoopVideo src={PATIENT_VIDEO} poster={SECTION3_BG} label="Smiling patient" />
            <div className="absolute bottom-3 left-3 right-3 flex gap-1.5 md:bottom-5 md:left-5 md:right-5 md:gap-2">
              <button
                type="button"
                onClick={() => jumpToService(5)}
                className="group flex h-36 flex-1 flex-col justify-between rounded-xl bg-white p-3 text-left transition-transform hover:-translate-y-0.5 md:h-52 md:rounded-2xl md:p-5"
              >
                <h4 className="text-lg font-bold leading-5 text-[#0E1F26] md:text-2xl md:leading-7">
                  Consult → Implant
                  <br />
                  → Crown →
                  <br />
                  6-Mo Recall
                </h4>
                <span className="flex h-9 w-9 items-center justify-center self-end rounded-full border border-[#0E1F26] text-[#0E1F26] transition-colors group-hover:bg-[#0E1F26] group-hover:text-white md:h-12 md:w-12">
                  <ArrowUpRightIcon className="h-4 w-4" />
                </span>
              </button>
              <button
                type="button"
                onClick={() => jumpToService(4)}
                className="group flex h-36 flex-1 flex-col justify-between rounded-xl bg-[#0C232C]/80 p-3 text-left backdrop-blur-xl transition-transform hover:-translate-y-0.5 md:h-52 md:rounded-2xl md:p-5"
              >
                <h4 className="text-lg font-bold leading-5 text-white md:text-2xl md:leading-7">
                  WhatsApp
                  <br />
                  Reminders &amp;
                  <br />
                  One-Tap Directions
                </h4>
                <span className="flex h-9 w-9 items-center justify-center self-end rounded-full border border-white text-white transition-colors group-hover:bg-white group-hover:text-[#0C232C] md:h-12 md:w-12">
                  <ArrowUpRightIcon className="h-4 w-4" />
                </span>
              </button>
            </div>
          </div>
        </div>
      </section>

      <NextPage label="Book your appointment" onClick={() => navigate('book')} />
      </>
      )}

      {/* ---------------- Page 4 — Book ---------------- */}
      {page === 'book' && <BookPage onOpenBooking={() => setBookingOpen(true)} />}

      {/* ---------------- Footer / Contact ---------------- */}
      <footer id="contact" className="reveal px-3 pb-4 pt-1.5 md:px-5 md:pb-6 md:pt-2">
        <div className="rounded-xl bg-[#0C232C] p-6 text-white md:rounded-2xl md:p-10">
          <div className="flex flex-col items-start justify-between gap-6 border-b border-white/10 pb-8 md:flex-row md:items-center">
            <div>
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#1D7A8A] text-white">
                  <ToothIcon className="h-6 w-6" />
                </span>
                <p className="text-xl font-extrabold uppercase leading-tight tracking-tight md:text-2xl">
                  Dr. Vedanti Dental Clinic
                  <br />
                  &amp; Implant Centre
                </p>
              </div>
              <p className="mt-3 text-sm font-semibold text-teal-300">{CLINIC_INFO.tagline}</p>
              <p className="mt-1 text-xs font-medium text-white/65">
                <Counter to={4.9} decimals={1} /> ★ · <Counter to={268} suffix="+" /> Google Reviews · {CLINIC_INFO.location}
              </p>
            </div>
            <div className="flex flex-wrap gap-2.5">
              <a
                href={CLINIC_INFO.phoneHref}
                className="rounded-full border border-white/30 px-6 py-3 text-sm font-bold transition-colors hover:bg-white hover:text-[#0C232C]"
              >
                {CLINIC_INFO.phoneDisplay}
              </a>
              <span className="rounded-full border border-white/20 bg-white/10 px-5 py-3 text-sm font-bold text-white">
                {CLINIC_INFO.area}
              </span>
              <a
                href={DEFAULT_WHATSAPP_URL}
                target="_blank"
                rel="noreferrer"
                className="rounded-full bg-[#1D7A8A] px-6 py-3 text-sm font-bold text-white transition-transform hover:scale-105 hover:bg-[#2393A6]"
              >
                Book on WhatsApp
              </a>
            </div>
          </div>

          {/* Direct quick-links to all 6 services */}
          <div className="mt-6 flex flex-wrap gap-2">
            {GROWTH_SERVICES.map((svc, idx) => (
              <button
                key={svc.id}
                type="button"
                onClick={() => jumpToService(idx)}
                className="rounded-full bg-white/10 px-3.5 py-1.5 text-xs font-semibold text-white/85 transition-colors hover:bg-[#1D7A8A] hover:text-white"
              >
                {svc.num}. {svc.shortTitle}
              </button>
            ))}
          </div>
        </div>

        <p className="px-2 pt-4 text-center text-xs font-medium text-slate-500">
          {CLINIC_INFO.partnerTagline} · Built by{' '}
          <a
            href={CLINIC_INFO.partnerUrl}
            target="_blank"
            rel="noreferrer"
            className="font-bold text-[#0E1F26] underline-offset-2 hover:underline"
          >
            {CLINIC_INFO.partnerName} (solvrex.in)
          </a>
        </p>
      </footer>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Page furniture + Book page + hash router                            */
/* ------------------------------------------------------------------ */

function PageHead({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <header className="reveal px-5 pb-2 pt-28 text-center md:pt-32">
      <p className="text-xs font-bold uppercase tracking-[0.22em] text-slate-500">{eyebrow}</p>
      <h1 className="mx-auto mt-3 max-w-3xl text-[clamp(2.2rem,6vw,4rem)] font-bold leading-[0.95] tracking-tight text-[#0E1F26]">
        {title}
      </h1>
    </header>
  );
}

function NextPage({ label, onClick }: { label: string; onClick: () => void }) {
  return (
    <div className="reveal px-3 pb-1.5 pt-1.5 md:px-5 md:pb-2 md:pt-2">
      <button
        type="button"
        onClick={onClick}
        className="shine glow-pulse group flex w-full items-center justify-between rounded-xl bg-[#0C232C] px-6 py-6 text-left text-white transition-all hover:bg-[#1D7A8A] md:rounded-2xl md:px-8"
      >
        <span className="text-xl font-bold md:text-3xl">{label}</span>
        <span className="flex h-11 w-11 flex-none items-center justify-center rounded-full border border-white text-lg transition-transform group-hover:translate-x-1 md:h-14 md:w-14">
          →
        </span>
      </button>
    </div>
  );
}

function BookPage({ onOpenBooking }: { onOpenBooking: () => void }) {
  return (
    <>
      <PageHead eyebrow="Book · Vatva" title="Your slot is 30 seconds away." />
      <div className="px-3 pt-4 md:px-5">
        <div className="h-44 overflow-hidden rounded-xl md:h-64 md:rounded-2xl">
          <LoopVideo src={BOOK_VIDEO} poster={BOOK_IMAGE} label="Dr. Vedanti Dental Clinic reception" />
        </div>
      </div>
      <section className="px-3 pb-2 pt-4 md:px-5">
        <div className="grid gap-1.5 md:grid-cols-2 md:gap-2">
          <div className="rounded-xl bg-stone-50 p-6 md:rounded-2xl md:p-8">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-slate-500">
              Dr. Vedanti Dental Clinic &amp; Implant Centre
            </p>
            <p className="mt-3 text-2xl font-bold leading-tight text-[#0E1F26] md:text-3xl">
              {CLINIC_INFO.rating} ★ · {CLINIC_INFO.reviewCount} Google Reviews
            </p>
            <p className="mt-2 text-sm font-semibold text-slate-600">
              Trusted Dentist in Vatva · Get Patients · Grow Trust · Manage Seamlessly
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              <a
                href={CLINIC_INFO.phoneHref}
                className="rounded-full border border-black px-6 py-3 text-sm font-semibold transition-colors hover:bg-black hover:text-white"
              >
                ☎ {CLINIC_INFO.phoneDisplay}
              </a>
              <a
                href={DEFAULT_WHATSAPP_URL}
                target="_blank"
                rel="noreferrer"
                className="rounded-full bg-[#0C232C] px-6 py-3 text-sm font-semibold text-white transition-all hover:bg-[#1D7A8A]"
              >
                Book on WhatsApp
              </a>
            </div>
          </div>
          <div className="rounded-xl bg-zinc-200 p-6 md:rounded-2xl md:p-8">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-slate-500">
              What happens next
            </p>
            <ol className="mt-4 space-y-3 text-sm font-semibold leading-relaxed text-[#0E1F26]">
              <li>1 · Pick a treatment, day and time — under 30 seconds, 24/7.</li>
              <li>2 · WhatsApp confirmation lands instantly, with a 24-hour reminder.</li>
              <li>3 · Visit the clinic — your enquiry is already tracked, nothing lost.</li>
              <li>4 · Automatic 6-month recall keeps your smile on schedule.</li>
            </ol>
            <button
              type="button"
              onClick={onOpenBooking}
              className="mt-6 w-full rounded-full bg-[#0C232C] px-6 py-4 text-base font-bold text-white transition-all hover:scale-[1.01] hover:bg-[#1D7A8A]"
            >
              Book Appointment
            </button>
            <p className="mt-3 text-center text-xs font-medium text-slate-500">
              Free consultation · instant booking
            </p>
          </div>
        </div>
      </section>
    </>
  );
}

function pageFromHash(): Page {
  const h = window.location.hash.replace('#/', '').replace('#', '');
  return h === 'treatments' || h === 'implants' || h === 'book' ? h : 'home';
}

export default function App() {
  const [page, setPage] = useState<Page>(() =>
    typeof window === 'undefined' ? 'home' : pageFromHash(),
  );
  const [showSplash, setShowSplash] = useState(true);

  useEffect(() => {
    const onHash = () => {
      setPage(pageFromHash());
      window.scrollTo({ top: 0 });
    };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  const navigate = useCallback((p: Page) => {
    const target = p === 'home' ? '#/' : `#/${p}`;
    if (window.location.hash === target) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      window.location.hash = target;
    }
  }, []);

  return (
    <Site
      key={page}
      page={page}
      navigate={navigate}
      showSplash={showSplash}
      setShowSplash={setShowSplash}
    />
  );
}

/* ------------------------------------------------------------------ */
/* Animated text, marquee, counters                                    */
/* ------------------------------------------------------------------ */

function AnimatedWord({ word, delay = 0 }: { word: string; delay?: number }) {
  return (
    <span aria-label={word}>
      {word.split('').map((ch, i) => (
        <span
          key={i}
          aria-hidden="true"
          className="letter"
          style={{ animationDelay: `${delay + i * 0.055}s` }}
        >
          {ch}
        </span>
      ))}
    </span>
  );
}

function Marquee() {
  const items = [
    'Dental Implants',
    'Smile Makeover',
    'Teeth Whitening',
    'Braces Consult',
    'Root Canal',
    'Clear Aligners',
    'Checkup & Cleaning',
    '4.9 ★ · 268+ Google Reviews',
  ];
  const row = [...items, ...items];
  return (
    <div className="marquee px-1 py-4" aria-hidden="true">
      <div className="marquee-track">
        {[0, 1].map((half) => (
          <span key={half} className="inline-flex items-center">
            {row.map((item, i) => (
              <span
                key={`${half}-${i}`}
                className="mx-5 inline-flex items-center gap-10 text-lg font-bold uppercase tracking-tight text-[#0E1F26]/70 md:text-2xl"
              >
                {item}
                <span className="text-[#1D7A8A]">✦</span>
              </span>
            ))}
          </span>
        ))}
      </div>
    </div>
  );
}

function Counter({ to, decimals = 0, suffix = '' }: { to: number; decimals?: number; suffix?: string }) {
  const [val, setVal] = useState(0);
  const ref = useRef<HTMLSpanElement | null>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setVal(to);
      return;
    }
    let raf = 0;
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        io.disconnect();
        const start = performance.now();
        const tick = (now: number) => {
          const q = Math.min(1, (now - start) / 1400);
          setVal(to * (1 - Math.pow(1 - q, 3)));
          if (q < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [to]);
  return (
    <span ref={ref}>
      {val.toFixed(decimals)}
      {suffix}
    </span>
  );
}
