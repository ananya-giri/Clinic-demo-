export interface ServiceFeature {
  id: string;
  num: string;
  shortTitle: string;
  mosaicTitle: string;
  badge: string;
  headline: string;
  summary: string;
  bullets: string[];
  callout: string;
  metricLabel: string;
  metricValue: string;
  ctaLabel: string;
}

export const CLINIC_INFO = {
  name: 'Dr. Vedanti Dental Clinic & Implant Centre',
  shortName: 'Dr. Vedanti Dental',
  location: 'Vatva, Ahmedabad',
  area: 'Vatva',
  rating: '4.9',
  reviewCount: '268+',
  reviewExact: '268',
  phoneDisplay: '+91 91733 56101',
  phoneHref: 'tel:+919173356101',
  whatsappNumber: '919173356101',
  tagline: 'Get Patients · Grow Trust · Manage Seamlessly',
  partnerTagline: 'Your Complete Digital Growth Partner',
  partnerName: 'Solvrex',
  partnerUrl: 'https://solvrex.in',
};

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${CLINIC_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const DEFAULT_WHATSAPP_URL = buildWhatsAppUrl(
  'Hello Dr. Vedanti Dental Clinic, I would like to book an appointment.',
);

export const TREATMENTS = [
  { id: 'implants', label: 'Dental Implants', duration: '45 min consult', desc: 'Permanent tooth replacement' },
  { id: 'rct', label: 'Root Canal', duration: '30 min consult', desc: 'Painless single-sitting RCT' },
  { id: 'smile', label: 'Smile Makeover', duration: '40 min consult', desc: 'Veneers, whitening & design' },
  { id: 'checkup', label: 'Checkup & Cleaning', duration: '20 min visit', desc: 'Routine exam & scaling' },
] as const;

export const TIME_SLOTS = ['10:00 AM', '11:00 AM', '12:30 PM', '04:00 PM', '05:30 PM', '07:00 PM'] as const;

export const DATE_OPTIONS = [
  { id: 'mon', label: 'Mon, 21 Dec', short: 'Monday, 21 Dec' },
  { id: 'tue', label: 'Tue, 22 Dec', short: 'Tuesday, 22 Dec' },
  { id: 'wed', label: 'Wed, 23 Dec', short: 'Wednesday, 23 Dec' },
] as const;

export const GROWTH_SERVICES: ServiceFeature[] = [
  {
    id: 'instant-booking',
    num: '01',
    shortTitle: 'Mobile Website & Booking',
    mosaicTitle: 'Instant\nBooking',
    badge: '1. Mobile-First Website & Instant Booking',
    headline: 'Your custom mobile website',
    summary:
      'A fast, thumb-friendly clinic website with a 3-step booking flow—Treatment, Date & Time, and Patient Details—built to convert visitors into confirmed visits.',
    bullets: [
      'Explore implant services instantly',
      'Request a slot in under 30 seconds',
      'Works from any phone, 24/7',
    ],
    callout: 'Patients can explore treatments & request slots 24/7 in Vatva',
    metricLabel: 'Avg. Booking Time',
    metricValue: '< 30 sec',
    ctaLabel: 'Try Live Booking',
  },
  {
    id: 'google-profile',
    num: '02',
    shortTitle: 'Google Business Profile',
    mosaicTitle: 'Google\nProfile',
    badge: '2. Google Business Profile Optimization',
    headline: 'Google Business Profile upkeep',
    summary:
      'Hands-on Google Maps and Business Profile upkeep so patients searching "Dental clinic in Vatva" see your 4.9★ trust immediately and tap straight to Website or Book.',
    bullets: [
      'Website + Book buttons added',
      '268+ reviews become appointments',
      'Stay at the top of local search',
    ],
    callout: 'Converting 268 Google reviews into booked patients',
    metricLabel: 'Verified Rating',
    metricValue: '4.9 ★ (268)',
    ctaLabel: 'See Profile Setup',
  },
  {
    id: 'social-content',
    num: '03',
    shortTitle: 'Social Media Content',
    mosaicTitle: 'Social\nContent',
    badge: '3. High-Engagement Social Media Content',
    headline: 'Social media content services',
    summary:
      'Scroll-stopping dental tips, educational reels, before-and-after transformations, and patient success stories that build local authority and route enquiries straight to DM & WhatsApp.',
    bullets: [
      'Educational reels & tips',
      'Patient success stories',
      'Enquiries straight to DM & WhatsApp',
    ],
    callout: 'Educate, build trust, and drive appointment inquiries',
    metricLabel: 'Avg. Reel Reach',
    metricValue: '3.4k+ views',
    ctaLabel: 'Explore Content Feed',
  },
  {
    id: 'crm-pipeline',
    num: '04',
    shortTitle: 'Enquiry Follow-Up CRM',
    mosaicTitle: 'CRM\nPipeline',
    badge: '4. Enquiry Follow-Up Pipeline (CRM)',
    headline: 'Enquiry follow-up pipeline',
    summary:
      'A dedicated Kanban pipeline linking WhatsApp, phone calls, and website enquiries—moving every patient seamlessly from New Enquiry to Contacted, Booked & Confirmed, and 6-Month Recall.',
    bullets: [
      'Unified leads from WhatsApp, calls & website',
      'Visual stages from inquiry to confirmed visit',
      'Automatic WhatsApp reminder triggers on confirmation',
    ],
    callout: 'Never lose a lead: Track every patient from inquiry to clinic visit',
    metricLabel: 'Pipeline Stages',
    metricValue: '4 Stages',
    ctaLabel: 'Try CRM Pipeline',
  },
  {
    id: 'whatsapp-reminders',
    num: '05',
    shortTitle: 'WhatsApp Reminders',
    mosaicTitle: 'WhatsApp\nReminders',
    badge: '5. Automated WhatsApp Reminders',
    headline: 'Automated WhatsApp reminders',
    summary:
      'Official Business Account messaging that sends instant booking confirmations with one-tap Confirm, Reschedule, and View Directions buttons—plus automatic 24-hour reminders.',
    bullets: [
      'Instant booking confirmation',
      '24-hour reminder',
      'Directions in one tap',
    ],
    callout: 'Reduce no-shows with instant automated WhatsApp confirmations',
    metricLabel: 'Reminder Cadence',
    metricValue: 'Instant + 24h',
    ctaLabel: 'Preview Chat Flow',
  },
  {
    id: 'clinic-software',
    num: '06',
    shortTitle: 'Clinic Software Consulting',
    mosaicTitle: 'Clinic\nSoftware',
    badge: '6. Clinic Software Consulting & Patient Retention',
    headline: 'Clinic software consulting',
    summary:
      'Streamlined clinic digitization from consultation to recall—unifying treatment plans (Consult → Implant → Crown → Recall), digital patient records, e-prescriptions, and 6-month recall alerts.',
    bullets: [
      'Digital patient records',
      'E-prescriptions',
      'Automated recall alerts',
    ],
    callout: 'Digital records, e-prescriptions and 6-month recall alerts',
    metricLabel: 'Patient Lifecycle',
    metricValue: '6-Mo Recall',
    ctaLabel: 'View Clinic System',
  },
];

export type PipelineStage = 'new' | 'contacted' | 'booked' | 'recall';

export interface PipelineLead {
  id: string;
  name: string;
  treatment: string;
  source: 'WhatsApp' | 'Phone call' | 'Website';
  stage: PipelineStage;
  highlight?: boolean;
}

export const INITIAL_PIPELINE_LEADS: PipelineLead[] = [
  { id: 'priya', name: 'Priya S.', treatment: 'Teeth Whitening', source: 'WhatsApp', stage: 'new' },
  { id: 'rohan', name: 'Rohan M.', treatment: 'Checkup', source: 'Phone call', stage: 'new' },
  { id: 'neha', name: 'Neha K.', treatment: 'Braces consult', source: 'WhatsApp', stage: 'contacted' },
  { id: 'sunita', name: 'Sunita R.', treatment: 'Root Canal', source: 'Phone call', stage: 'booked' },
  {
    id: 'amit',
    name: 'Amit Patel (Implant)',
    treatment: 'Dental implant consult',
    source: 'Website',
    stage: 'booked',
    highlight: true,
  },
  {
    id: 'kiran',
    name: 'Kiran D.',
    treatment: 'Cleaning · recall due',
    source: 'Website',
    stage: 'recall',
  },
];

export const PIPELINE_COLUMNS: {
  id: PipelineStage;
  label: string;
  dotClass: string;
}[] = [
  { id: 'new', label: 'New Enquiries', dotClass: 'bg-sky-500' },
  { id: 'contacted', label: 'Contacted', dotClass: 'bg-amber-400' },
  { id: 'booked', label: 'Booked & Confirmed', dotClass: 'bg-emerald-500' },
  { id: 'recall', label: 'Recall (6-Month)', dotClass: 'bg-violet-500' },
];
