export interface YogaProgramme {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  suitableFor: string;
  whatToExpect: string[];
  format: string;
  duration: string;
  image: string;
  imageAlt: string;
}

export const YOGA_PROGRAMMES: YogaProgramme[] = [
  {
    id: 'beginner-yoga',
    title: 'Beginner Yoga',
    subtitle: 'Foundational postures & breath awareness',
    description:
      'A calm, unhurried introduction to foundational asanas, basic alignment, and mindful breathing for those starting their yoga journey.',
    suitableFor: 'First-time practitioners, returning students, and anyone seeking a steady foundation.',
    whatToExpect: [
      'Step-by-step posture guidance with supportive props',
      'Gentle joint mobilisation and breath coordination',
      'Short seated relaxation at the close of practice',
    ],
    format: 'Small Group / Individual Guidance',
    duration: '[Editable: Session Duration]',
    image: '/images/hero-studio.jpg',
    imageAlt: 'Sunlit Mysore yoga studio with organic cotton mats ready for beginner yoga practice',
  },
  {
    id: 'traditional-hatha',
    title: 'Traditional Hatha Yoga',
    subtitle: 'Balanced classical asana & stillness',
    description:
      'Classical Hatha practice emphasising steady postures, deliberate transitions, and inner awareness rooted in traditional Indian yoga principles.',
    suitableFor: 'Students looking for a balanced, mindful physical and mental practice.',
    whatToExpect: [
      'Classical standing, seated, and restorative postures',
      'Focus on posture stability and steady nasal breathing',
      'Guided savasana for nervous system calm',
    ],
    format: 'Group & Individual Sessions',
    duration: '[Editable: Session Duration]',
    image: '/images/yoga-practice.jpg',
    imageAlt: 'Open-air stone yoga pavilion surrounded by greenery for traditional Hatha yoga',
  },
  {
    id: 'pranayama-breathing',
    title: 'Pranayama & Breathing Exercises',
    subtitle: 'Conscious breath regulation & calm',
    description:
      'Structured breathwork practices designed to cultivate respiratory awareness, mental clarity, and everyday stress resilience.',
    suitableFor: 'Working professionals, meditation seekers, and students of all movement levels.',
    whatToExpect: [
      'Diaphragmatic breathing foundations',
      'Gentle classical pranayama techniques (such as Nadi Shodhana and Bhramari)',
      'Quiet seated observation without strain',
    ],
    format: 'Small Group / Individual Sessions',
    duration: '[Editable: Session Duration]',
    image: '/images/pranayama-meditation.jpg',
    imageAlt: 'Minimalist meditation corner with woven cushion and singing bowl for pranayama',
  },
  {
    id: 'meditation-mindfulness',
    title: 'Meditation & Mindfulness',
    subtitle: 'Cultivating stillness & mental clarity',
    description:
      'Guided stillness and awareness sessions that help quiet mental restlessness and encourage a calmer daily rhythm.',
    suitableFor: 'Beginners to meditation as well as regular practitioners seeking a dedicated quiet space.',
    whatToExpect: [
      'Comfortable seated or supported posture options',
      'Breath-anchored and body-scan mindfulness guidance',
      'Unrushed transition back into daily activity',
    ],
    format: 'Group & Individual Sessions',
    duration: '[Editable: Session Duration]',
    image: '/images/courtyard-sanctuary.jpg',
    imageAlt: 'Peaceful courtyard sanctuary with lush ferns and warm morning shadows',
  },
  {
    id: 'flexibility-mobility',
    title: 'Flexibility & Mobility Practice',
    subtitle: 'Mindful range-of-motion & posture support',
    description:
      'Focused, low-impact sequences tailored to ease everyday stiffness from prolonged sitting and encourage comfortable joint mobility.',
    suitableFor: 'Working professionals, desk-based individuals, and active adults.',
    whatToExpect: [
      'Targeted shoulder, neck, hip, and spine mobility work',
      'Controlled stretching paired with slow exhalations',
      'Adaptable intensity based on individual comfort',
    ],
    format: 'Group & Individual Sessions',
    duration: '[Editable: Session Duration]',
    image: '/images/hero-studio.jpg',
    imageAlt: 'Warm teak floor yoga room designed for mindful mobility practice',
  },
  {
    id: 'gentle-yoga',
    title: 'Gentle Yoga',
    subtitle: 'Supportive, unhurried movement',
    description:
      'A nurturing, low-impact practice with extra time for transitions, chair or bolster support, and gentle breathwork.',
    suitableFor: 'Senior citizens, individuals preferring a slower pace, and anyone seeking restorative movement.',
    whatToExpect: [
      'Slow, supervised movements with chair or wall support when helpful',
      'Emphasis on balance, comfort, and ease of breathing',
      'Respectful attention to personal physical boundaries',
    ],
    format: 'Small Group / Individual Supervision',
    duration: '[Editable: Session Duration]',
    image: '/images/yoga-practice.jpg',
    imageAlt: 'Calm garden yoga pavilion suited for gentle, unhurried movement',
  },
  {
    id: 'guided-relaxation',
    title: 'Guided Relaxation Sessions',
    subtitle: 'Deep rest & restorative awareness',
    description:
      'Restorative lying-down sessions combining supported postures with systematic body-awareness relaxation to help release accumulated tension.',
    suitableFor: 'Anyone experiencing busy schedules, fatigue, or seeking deep rest.',
    whatToExpect: [
      'Supported resting postures using bolsters and folded blankets',
      'Structured verbal guidance through progressive relaxation',
      'Quiet, dimly lit environment free from distractions',
    ],
    format: 'Group & Individual Sessions',
    duration: '[Editable: Session Duration]',
    image: '/images/pranayama-meditation.jpg',
    imageAlt: 'Serene meditation and relaxation room with soft morning light',
  },
];
