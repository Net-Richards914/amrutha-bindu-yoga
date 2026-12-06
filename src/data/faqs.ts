export interface FAQItem {
  id: string;
  category: 'general' | 'yoga' | 'acupressure' | 'booking';
  question: string;
  answer: string;
}

export const FAQS: FAQItem[] = [
  {
    id: 'faq-beginners',
    category: 'yoga',
    question: 'Do I need prior yoga experience or flexibility to join?',
    answer:
      'Not at all. Our Beginner Yoga and Gentle Yoga sessions are designed for newcomers. Postures are introduced gradually with props and modifications so you can move comfortably at your own pace.',
  },
  {
    id: 'faq-acupressure-what',
    category: 'acupressure',
    question: 'What happens during an acupressure therapy session?',
    answer:
      'A session begins with a brief wellness conversation to understand your comfort level and areas of tension. The practitioner then applies gentle, sustained finger or thumb pressure along traditional acupressure points on the hands, feet, back, or shoulders while you rest comfortably.',
  },
  {
    id: 'faq-medical',
    category: 'general',
    question: 'Are your yoga and acupressure sessions a substitute for medical care?',
    answer:
      'No. Our programmes and acupressure sessions are traditional wellness practices aimed at supporting relaxation, posture awareness, and general well-being. They do not diagnose, treat, or cure medical conditions. Please consult a qualified physician for any medical concerns.',
  },
  {
    id: 'faq-seniors',
    category: 'yoga',
    question: 'Are sessions suitable for senior citizens or working professionals?',
    answer:
      'Yes. We offer Gentle Yoga, Guided Relaxation, and Flexibility & Mobility sessions that can be adapted for seniors seeking supervised, low-impact movement as well as professionals looking to unwind from desk-related stiffness.',
  },
  {
    id: 'faq-bring',
    category: 'general',
    question: 'What should I wear and bring for my first visit?',
    answer:
      'Wear breathable, comfortable clothing that allows easy movement. You are welcome to bring your own yoga mat and a small towel, or enquire with us beforehand regarding mat availability at the centre.',
  },
  {
    id: 'faq-booking',
    category: 'booking',
    question: 'How does the online appointment enquiry form work?',
    answer:
      'The appointment form on this website saves a local demonstration summary in your browser so you can review your details. To confirm a session with the centre, please send your enquiry via the configured WhatsApp or direct contact channel.',
  },
];
