import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
  type RefObject,
} from 'react';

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

/* ------------------------------------------------------------------ */
/* Data                                                                */
/* ------------------------------------------------------------------ */

const featureBars = ['Instant Online Booking', '4.9 ★ · 268+ Google Reviews', 'WhatsApp Reminders'];

const services = [
  { name: 'Instant\nBooking', num: '01', active: true },
  { name: 'Google\nProfile', num: '02', active: false },
  { name: 'Social\nContent', num: '03', active: false },
  { name: 'CRM\nPipeline', num: '04', active: false },
  { name: 'WhatsApp\nReminders', num: '05', active: false },
  { name: 'Clinic\nSoftware', num: '06', active: false },
];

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
    // Re-measure once fonts/images settle so the mosaic lines up exactly.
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

function useStaggeredReveal(count: number, threshold = 0.15) {
  const containerRef = useRef<HTMLElement | null>(null);
  const [visible, setVisible] = useState(false);
  void count;

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);

  const getAnimStyle = useCallback(
    (index: number): CSSProperties => ({
      opacity: visible ? 1 : 0,
      transform: visible ? 'translateY(0)' : 'translateY(24px)',
      transition: `opacity 0.6s cubic-bezier(0.16,1,0.3,1) ${index * 120}ms, transform 0.6s cubic-bezier(0.16,1,0.3,1) ${index * 120}ms`,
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
  position,
  imageWidth,
  focalX,
  className,
  children,
  cardRef,
  style,
}: MaskedCardProps) {
  const overflow = imageWidth > position.sw ? imageWidth - position.sw : 0;
  const focalOffset = overflow * focalX;
  return (
    <div
      ref={cardRef}
      className={className}
      style={{
        ...style,
        backgroundImage: `url(${bgImage})`,
        backgroundSize: position.sh ? `auto ${position.sh}px` : 'cover',
        backgroundPosition: `-${position.x + focalOffset}px -${position.y}px`,
        backgroundRepeat: 'no-repeat',
      }}
    >
      {children}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Splash screen                                                       */
/* ------------------------------------------------------------------ */

function SplashScreen({ onComplete }: { onComplete: () => void }) {
  const [count, setCount] = useState(0);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    let step = 0;
    const interval = window.setInterval(() => {
      step += 1;
      setCount(step);
      if (step >= 100) {
        window.clearInterval(interval);
        window.setTimeout(() => setExiting(true), 200);
        window.setTimeout(onComplete, 900);
      }
    }, 20);
    return () => window.clearInterval(interval);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div
      className={`fixed inset-0 z-[100] flex items-end justify-start bg-white transition-opacity duration-700 ${
        exiting ? 'opacity-0' : 'opacity-100'
      }`}
      aria-hidden="true"
    >
      <div className="p-6 text-7xl font-bold leading-none tabular-nums text-black md:p-10 md:text-9xl">
        {count}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Navbar                                                              */
/* ------------------------------------------------------------------ */

const NAV_LINKS = ['Home', 'Services', 'About', 'Gallery', 'Contact'] as const;
const NAV_TARGETS: Record<(typeof NAV_LINKS)[number], string> = {
  Home: 'home',
  Services: 'services',
  About: 'about',
  Gallery: 'services',
  Contact: 'about',
};

function scrollToId(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
}

function Navbar() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  const go = (link: (typeof NAV_LINKS)[number]) => {
    setOpen(false);
    // Let the panel start closing before the page glides.
    window.setTimeout(() => scrollToId(NAV_TARGETS[link]), 60);
  };

  return (
    <>
      <header className="fixed left-0 right-0 top-0 z-50 flex items-center justify-between bg-white/80 px-4 py-2 backdrop-blur-md md:px-6 md:py-3">
        <button
          type="button"
          onClick={() => scrollToId('home')}
          className="text-left"
          aria-label="Dr. Vedanti Dental Clinic home"
        >
          <span className="flex flex-col">
            <span className="text-xl font-extrabold uppercase leading-none tracking-tight md:text-2xl">
              Dr. Vedanti
            </span>
            <span className="-mt-1.5 text-xl font-extrabold uppercase leading-none tracking-tight md:-mt-2 md:text-2xl">
              Dental
            </span>
          </span>
          <span className="mt-1.5 block text-[8px] font-medium leading-none md:mt-2 md:text-[9px]">
            clinic &amp; implant centre · vatva
          </span>
        </button>

        <div className="hidden items-center gap-6 md:flex">
          <span className="text-sm font-semibold text-black">4.9 ★ · 268+ Google Reviews · Vatva</span>
          <button
            type="button"
            onClick={() => scrollToId('services')}
            className="rounded-full border border-black bg-white px-6 py-3 text-sm font-semibold transition-colors duration-200 hover:bg-black hover:text-white"
          >
            Menu
          </button>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="relative flex h-10 w-10 items-center justify-center md:hidden"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
        >
          <span
            className={`absolute h-0.5 w-6 rounded-full bg-black transition-all duration-300 ease-[cubic-bezier(0.76,0,0.24,1)] ${
              open ? 'translate-y-0 rotate-45' : '-translate-y-2'
            }`}
          />
          <span
            className={`absolute h-0.5 w-6 rounded-full bg-black transition-all duration-300 ease-[cubic-bezier(0.76,0,0.24,1)] ${
              open ? 'scale-x-0 opacity-0' : 'scale-x-100 opacity-100'
            }`}
          />
          <span
            className={`absolute h-0.5 w-6 rounded-full bg-black transition-all duration-300 ease-[cubic-bezier(0.76,0,0.24,1)] ${
              open ? 'translate-y-0 -rotate-45' : 'translate-y-2'
            }`}
          />
        </button>
      </header>

      <div
        className={`fixed inset-0 z-40 md:hidden ${open ? 'pointer-events-auto' : 'pointer-events-none'}`}
        aria-hidden={!open}
      >
        <div
          onClick={() => setOpen(false)}
          className={`absolute inset-0 bg-black/20 backdrop-blur-sm transition-opacity duration-500 ${
            open ? 'opacity-100' : 'opacity-0'
          }`}
        />
        <aside
          className={`absolute right-0 top-0 h-full w-[85%] max-w-sm bg-white shadow-2xl transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] ${
            open ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          <nav className="flex h-full flex-col justify-center gap-1 px-8">
            {NAV_LINKS.map((link, i) => (
              <button
                key={link}
                type="button"
                onClick={() => go(link)}
                style={{ transitionDelay: open ? `${100 + i * 60}ms` : '0ms' }}
                className={`text-left text-4xl font-bold text-black transition-all duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] hover:text-neutral-500 ${
                  open ? 'translate-x-0 opacity-100' : 'translate-x-8 opacity-0'
                }`}
              >
                {link}
              </button>
            ))}
            <div
              style={{ transitionDelay: open ? '450ms' : '0ms' }}
              className={`mt-8 border-t border-neutral-200 pt-8 transition-all duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] ${
                open ? 'translate-x-0 opacity-100' : 'translate-x-8 opacity-0'
              }`}
            >
              <p className="mb-4 text-sm font-semibold text-black">4.9 ★ · 268+ Reviews · +91 91733 56101</p>
              <a
                href="https://wa.me/919173356101?text=Hello%20Dr.%20Vedanti%20Dental%20Clinic%2C%20I%20would%20like%20to%20book%20an%20appointment."
                target="_blank"
                rel="noreferrer"
                className="block w-full rounded-full bg-black px-6 py-4 text-center text-sm font-semibold text-white transition-colors duration-200 hover:bg-neutral-800"
              >
                Book Appointment
              </a>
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

export default function App() {
  const [showSplash, setShowSplash] = useState(true);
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

  const arrowIcon = (className: string) => (
    <svg
      width="14"
      height="14"
      viewBox="0 0 14 14"
      fill="none"
      className={`rotate-[-45deg] ${className}`}
      aria-hidden="true"
    >
      <path
        d="M1 7h12m0 0L8 2m5 5L8 12"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );

  return (
    <div className="bg-white">
      {showSplash && <SplashScreen onComplete={() => setShowSplash(false)} />}
      <Navbar />

      {/* ---------------- Section 1 — Hero ---------------- */}
      <section
        id="home"
        ref={setSection1}
        className="flex h-screen w-full flex-col gap-1.5 overflow-hidden px-3 pb-1.5 pt-24 md:gap-2 md:px-5 md:pb-2 md:pt-24"
      >
        {featureBars.map((label, i) => (
          <MaskedCard
            key={label}
            bgImage={HERO_IMAGE}
            position={s1Positions[i]}
            imageWidth={s1ImageWidth}
            focalX={isMobile ? 0.7 : 0.8}
            cardRef={(el) => {
              s1Cards.current[i] = el;
            }}
            style={s1Reveal.getAnimStyle(i)}
            className="relative h-14 w-full shrink-0 overflow-hidden rounded-xl md:h-20 md:rounded-2xl"
          >
            <span className="relative z-10 flex h-full items-center justify-center text-center text-lg font-bold text-black md:text-3xl">
              {label}
            </span>
          </MaskedCard>
        ))}

        <MaskedCard
          bgImage={HERO_IMAGE}
          position={s1Positions[3]}
          imageWidth={s1ImageWidth}
          focalX={isMobile ? 0.7 : 0.8}
          cardRef={(el) => {
            s1Cards.current[3] = el;
          }}
          style={s1Reveal.getAnimStyle(3)}
          className="relative min-h-0 w-full flex-1 overflow-hidden rounded-xl md:rounded-2xl"
        >
          <p className="absolute left-4 top-4 z-10 max-w-[200px] text-xs font-semibold leading-4 text-black md:left-7 md:top-7 md:max-w-[300px] md:text-sm md:leading-5">
            Get Patients · Grow Trust · Manage Seamlessly
            <br />
            Vatva’s trusted clinic, now bookable in 30 seconds
          </p>
          <div className="absolute bottom-5 left-3 z-10 md:bottom-8 md:left-4">
            <span className="mb-1 block text-xs font-semibold text-black md:mb-2 md:text-sm">
              Trusted Dentist in Vatva
            </span>
            <h1 className="text-[clamp(3rem,11vw,11rem)] font-bold leading-[0.79] tracking-tight text-black">
              Dental
              <br />
              Care
            </h1>
          </div>
          <span className="absolute bottom-6 right-4 z-10 text-xs font-semibold text-white md:bottom-10 md:right-8 md:text-sm">
            Book in 30 Seconds
          </span>
        </MaskedCard>
      </section>

      {/* ---------------- Section 2 — Smile Gallery ---------------- */}
      <section
        id="services"
        ref={setSection2}
        className="flex min-h-screen w-full flex-col gap-1.5 overflow-hidden px-3 pb-1.5 pt-1.5 md:h-screen md:gap-2 md:px-5 md:pb-2 md:pt-2"
      >
        <div className="grid min-h-0 flex-1 grid-cols-1 grid-rows-[auto_auto_auto_auto] gap-1.5 md:grid-cols-2 md:grid-rows-[1fr_1fr_0.8fr] md:gap-2">
          <MaskedCard
            bgImage={SECTION2_IMAGE}
            position={s2Positions[0]}
            imageWidth={s2ImageWidth}
            focalX={isMobile ? 0.65 : 0.8}
            cardRef={(el) => {
              s2Cards.current[0] = el;
            }}
            style={s2Reveal.getAnimStyle(0)}
            className="relative min-h-[160px] overflow-hidden rounded-xl md:min-h-0 md:rounded-2xl"
          >
            <h2 className="absolute left-5 top-4 z-10 text-2xl font-bold text-white md:left-7 md:top-6 md:text-3xl md:text-black">
              Smile Gallery
            </h2>
            <p className="absolute bottom-4 left-5 z-10 text-xs font-semibold text-white md:bottom-6 md:left-7 md:text-sm md:text-black">
              Real smiles from Vatva · 4.9 ★ rated
            </p>
          </MaskedCard>

          <MaskedCard
            bgImage={SECTION2_IMAGE}
            position={s2Positions[1]}
            imageWidth={s2ImageWidth}
            focalX={isMobile ? 0.65 : 0.8}
            cardRef={(el) => {
              s2Cards.current[1] = el;
            }}
            style={s2Reveal.getAnimStyle(1)}
            className="relative min-h-[200px] overflow-hidden rounded-xl md:row-span-2 md:min-h-0 md:rounded-2xl"
          >
            <p className="absolute bottom-16 left-5 z-10 text-xs font-semibold leading-4 text-white md:bottom-20 md:left-7 md:text-sm md:leading-5">
              Book from any phone, 24/7 —
              <br />
              your slot is 30 seconds away.
            </p>
            <a
              href="tel:+919173356101"
              className="absolute bottom-4 right-4 z-10 rounded-full bg-white px-5 py-3 text-base font-bold text-black transition-transform hover:scale-105 md:bottom-6 md:right-6 md:px-8 md:py-5 md:text-xl"
            >
              Call Us
            </a>
          </MaskedCard>

          <MaskedCard
            bgImage={SECTION2_IMAGE}
            position={s2Positions[2]}
            imageWidth={s2ImageWidth}
            focalX={isMobile ? 0.65 : 0.8}
            cardRef={(el) => {
              s2Cards.current[2] = el;
            }}
            style={s2Reveal.getAnimStyle(2)}
            className="relative min-h-[160px] overflow-hidden rounded-xl md:min-h-0 md:rounded-2xl"
          >
            <h2 className="absolute left-5 top-4 z-10 text-[clamp(3rem,7vw,6rem)] font-bold leading-[0.9] text-white md:left-7 md:top-6 md:text-black">
              Smile
              <br />
              makeover
            </h2>
          </MaskedCard>

          <MaskedCard
            bgImage={SECTION2_IMAGE}
            position={s2Positions[3]}
            imageWidth={s2ImageWidth}
            focalX={isMobile ? 0.65 : 0.8}
            cardRef={(el) => {
              s2Cards.current[3] = el;
            }}
            style={s2Reveal.getAnimStyle(3)}
            className="relative col-span-1 min-h-[240px] overflow-hidden rounded-xl md:col-span-2 md:min-h-0 md:rounded-2xl"
          >
            <div className="absolute inset-0 z-10 flex flex-wrap gap-1.5 p-2 md:flex-nowrap md:gap-2 md:p-3">
              {services.map((svc) => (
                <div
                  key={svc.name}
                  className={`flex min-w-[calc(33.333%-4px)] flex-1 flex-col justify-between rounded-xl p-3 md:min-w-0 md:rounded-2xl md:p-5 ${
                    svc.active ? 'bg-white/90 backdrop-blur-md' : 'bg-white/20 backdrop-blur-xl'
                  }`}
                >
                  <h3
                    className={`whitespace-pre-line text-base font-bold leading-[1.05] md:text-[1.7rem] ${
                      svc.active ? 'text-black' : 'text-white'
                    }`}
                  >
                    {svc.name}
                  </h3>
                  {svc.num && (
                    <span
                      className={`flex h-8 w-8 items-center justify-center self-end rounded-full border text-xs font-semibold md:h-12 md:w-12 md:text-sm ${
                        svc.active ? 'border-black text-black' : 'border-white text-white'
                      }`}
                    >
                      {svc.num}
                    </span>
                  )}
                </div>
              ))}
            </div>
          </MaskedCard>
        </div>
      </section>

      {/* ---------------- Section 3 — Implant Dentistry ---------------- */}
      <section
        id="about"
        ref={(el) => {
          s3Reveal.containerRef.current = el;
        }}
        className="flex min-h-screen w-full flex-col gap-1.5 overflow-hidden px-3 pb-1.5 pt-1.5 md:h-screen md:gap-2 md:px-5 md:pb-2 md:pt-2"
      >
        <div className="grid min-h-0 flex-1 grid-cols-1 gap-1.5 md:grid-cols-2 md:gap-2">
          <div className="flex flex-col gap-1.5 md:gap-2">
            <div
              style={s3Reveal.getAnimStyle(0)}
              className="flex min-h-[180px] flex-[1.2] flex-col justify-between rounded-xl bg-stone-50 p-5 md:min-h-0 md:rounded-2xl md:p-7"
            >
              <h2 className="text-[clamp(3rem,7vw,6.5rem)] font-bold leading-[0.95] text-black">
                Implant
                <br />
                Dentistry
              </h2>
              <p className="text-xs font-semibold text-black md:text-sm">Implant Centre · Vatva</p>
            </div>

            <div
              style={s3Reveal.getAnimStyle(1)}
              className="flex min-h-[140px] flex-1 gap-1.5 md:min-h-0 md:gap-2"
            >
              <div className="flex-1 overflow-hidden rounded-xl md:rounded-2xl">
                <img
                  src={SECTION3_IMG1}
                  alt="Dental implant procedure"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="flex-1 overflow-hidden rounded-xl md:rounded-2xl">
                <img
                  src={SECTION3_IMG2}
                  alt="Dental restoration"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>

            <div
              style={s3Reveal.getAnimStyle(2)}
              className="flex min-h-[160px] flex-[0.8] items-end justify-between rounded-xl bg-zinc-200 p-5 md:min-h-0 md:rounded-2xl md:p-7"
            >
              <div>
                <p className="mb-2 text-xs font-semibold text-black md:mb-3 md:text-sm">
                  Free Consultation
                </p>
                <h3 className="text-xl font-bold leading-6 text-black md:text-3xl md:leading-8">
                  Book Your
                  <br />
                  Appointment
                  <br />
                  Today
                </h3>
              </div>
              <a
                href="https://wa.me/919173356101?text=Hello%20Dr.%20Vedanti%20Dental%20Clinic%2C%20I%20would%20like%20to%20book%20an%20appointment."
                target="_blank"
                rel="noreferrer"
                className="rounded-full bg-white px-5 py-3 text-base font-bold text-black transition-transform hover:scale-105 md:px-8 md:py-5 md:text-xl"
              >
                Book Online
              </a>
            </div>
          </div>

          <div
            style={s3Reveal.getAnimStyle(3)}
            className="relative min-h-[350px] overflow-hidden rounded-xl md:min-h-0 md:rounded-2xl"
          >
            <img src={SECTION3_BG} alt="Smiling patient" className="h-full w-full object-cover" />
            <div className="absolute bottom-3 left-3 right-3 flex gap-1.5 md:bottom-5 md:left-5 md:right-5 md:gap-2">
              <div className="flex h-36 flex-1 flex-col justify-between rounded-xl bg-white p-3 md:h-52 md:rounded-2xl md:p-5">
                <h4 className="text-lg font-bold leading-5 text-black md:text-2xl md:leading-7">
                  The Process
                  <br />
                  of Installing
                  <br />
                  Implants
                </h4>
                <span className="flex h-9 w-9 items-center justify-center self-end rounded-full border border-black md:h-12 md:w-12">
                  {arrowIcon('')}
                </span>
              </div>
              <div className="flex h-36 flex-1 flex-col justify-between rounded-xl bg-white/20 p-3 backdrop-blur-xl md:h-52 md:rounded-2xl md:p-5">
                <h4 className="text-lg font-bold leading-5 text-white md:text-2xl md:leading-7">
                  WhatsApp
                  <br />
                  Reminders &amp;
                  <br />
                  6-Month Recall
                </h4>
                <span className="flex h-9 w-9 items-center justify-center self-end rounded-full border border-white md:h-12 md:w-12">
                  {arrowIcon('text-white')}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------------- Footer ---------------- */}
      <footer className="px-3 pb-3 pt-1.5 md:px-5 md:pb-5 md:pt-2">
        <div className="flex flex-col items-start justify-between gap-5 rounded-xl bg-black p-6 text-white md:flex-row md:items-center md:rounded-2xl md:p-8">
          <div>
            <p className="text-xl font-extrabold uppercase leading-tight tracking-tight md:text-2xl">
              Dr. Vedanti Dental Clinic
              <br />
              &amp; Implant Centre, Vatva
            </p>
            <p className="mt-2 text-sm font-semibold text-white/70">
              4.9 ★ · 268+ Google Reviews · Get Patients · Grow Trust · Manage Seamlessly
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <a
              href="tel:+919173356101"
              className="rounded-full border border-white/40 px-6 py-3 text-sm font-semibold transition-colors duration-200 hover:bg-white hover:text-black"
            >
              ☎ +91 91733 56101
            </a>
            <a
              href="https://wa.me/919173356101?text=Hello%20Dr.%20Vedanti%20Dental%20Clinic%2C%20I%20would%20like%20to%20book%20an%20appointment."
              target="_blank"
              rel="noreferrer"
              className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-black transition-transform hover:scale-105"
            >
              Book on WhatsApp
            </a>
          </div>
        </div>
        <p className="px-2 pt-3 text-center text-xs font-medium text-neutral-400">
          Demo by Solvrex — instant booking, Google profile, social content, CRM pipeline, WhatsApp
          reminders &amp; clinic software.
        </p>
      </footer>
    </div>
  );
}
