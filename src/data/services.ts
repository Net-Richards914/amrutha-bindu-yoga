export interface ServiceItem {
  id: string;
  category: 'yoga' | 'breath-mind' | 'acupressure' | 'consultation';
  categoryLabel: string;
  title: string;
  summary: string;
  details: string;
  format: string;
  duration: string;
  pricing: string;
  ctaLabel: string;
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'svc-group-yoga',
    category: 'yoga',
    categoryLabel: 'Yoga',
    title: 'Group Yoga Sessions',
    summary: 'Structured small-group classes in a calm, attentive Mysore studio setting.',
    details:
      'Designed to foster consistency and community while keeping class sizes mindful so every participant receives clear posture cues.',
    format: 'In-person group batch',
    duration: '[Editable: Duration]',
    pricing: '[Editable: Fee / Membership]',
    ctaLabel: 'Enquire for Group Yoga',
  },
  {
    id: 'svc-individual-yoga',
    category: 'yoga',
    categoryLabel: 'Yoga',
    title: 'Individual Yoga Guidance',
    summary: 'One-to-one sessions paced around your personal schedule, comfort, and goals.',
    details:
      'Ideal for beginners wanting dedicated attention, seniors preferring tailored pacing, or practitioners refining specific postures.',
    format: 'One-to-one private session',
    duration: '[Editable: Duration]',
    pricing: '[Editable: Session Fee]',
    ctaLabel: 'Enquire for Individual Guidance',
  },
  {
    id: 'svc-pranayama',
    category: 'breath-mind',
    categoryLabel: 'Breath & Mind',
    title: 'Pranayama Sessions',
    summary: 'Guided breathing practices supporting calm focus and respiratory ease.',
    details:
      'Learn foundational diaphragmatic breathing and classical pranayama techniques in a quiet, unhurried atmosphere.',
    format: 'Group or Individual',
    duration: '[Editable: Duration]',
    pricing: '[Editable: Session Fee]',
    ctaLabel: 'Enquire for Pranayama',
  },
  {
    id: 'svc-meditation',
    category: 'breath-mind',
    categoryLabel: 'Breath & Mind',
    title: 'Meditation & Guided Relaxation',
    summary: 'Stillness, mindfulness, and restorative relaxation sessions for mental clarity.',
    details:
      'Supportive seated meditation and guided body-scan relaxation suited to both newcomers and experienced practitioners.',
    format: 'Group or Individual',
    duration: '[Editable: Duration]',
    pricing: '[Editable: Session Fee]',
    ctaLabel: 'Enquire for Meditation',
  },
  {
    id: 'svc-acupressure',
    category: 'acupressure',
    categoryLabel: 'Acupressure',
    title: 'Acupressure Therapy Sessions',
    summary: 'Traditional pressure-point wellness sessions for hands, feet, and whole-body calm.',
    details:
      'Non-invasive manual acupressure techniques traditionally used to ease everyday tension and support relaxation.',
    format: 'One-to-one wellness session',
    duration: '[Editable: Duration]',
    pricing: '[Editable: Session Fee]',
    ctaLabel: 'Book Acupressure Enquiry',
  },
  {
    id: 'svc-consultation',
    category: 'consultation',
    categoryLabel: 'Consultation',
    title: 'Holistic Wellness Consultations',
    summary: 'A personal introductory conversation to help choose the right practice rhythm.',
    details:
      'Meet with our centre to discuss your daily schedule, comfort preferences, and whether yoga, breathwork, or acupressure best fits your routine.',
    format: 'In-person or phone enquiry',
    duration: '[Editable: Duration]',
    pricing: '[Editable: Consultation Fee]',
    ctaLabel: 'Request a Consultation',
  },
];
