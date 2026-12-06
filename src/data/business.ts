export interface BusinessInfo {
  name: string;
  tagline: string;
  city: string;
  state: string;
  country: string;
  phone: string;
  whatsappNumber: string;
  whatsappDisplay: string;
  email: string;
  address: string;
  hours: string;
  mapsQuery: string;
  social: {
    instagram: string;
    facebook: string;
    youtube: string;
  };
  testimonials: Array<{
    id: string;
    author: string;
    context: string;
    quote: string;
  }>;
}

export const BUSINESS_INFO: BusinessInfo = {
  name: 'Amrutha Bindu Yoga Centre',
  tagline: 'Traditional Yoga, Breathwork & Acupressure Wellness',
  city: 'Mysore',
  state: 'Karnataka',
  country: 'India',
  phone: '[INSERT CONTACT NUMBER]',
  whatsappNumber: '',
  whatsappDisplay: '[INSERT WHATSAPP NUMBER]',
  email: '[INSERT BUSINESS EMAIL]',
  address: '[INSERT BUSINESS ADDRESS], Mysore, Karnataka',
  hours: '[INSERT BUSINESS HOURS]',
  mapsQuery: 'Mysore, Karnataka, India',
  social: {
    instagram: '',
    facebook: '',
    youtube: '',
  },
  testimonials: [],
};

export const WELLNESS_DISCLAIMER =
  'Wellness Notice: Yoga, pranayama, meditation, and acupressure sessions at Amrutha Bindu Yoga Centre are traditional holistic practices intended to support relaxation, mindful movement, and general well-being. They are not medical treatments and do not substitute for professional medical diagnosis or care.';
