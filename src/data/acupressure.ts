export interface AcupressureCategory {
  id: string;
  title: string;
  description: string;
  focusAreas: string[];
  sessionNotes: string;
}

export const ACUPRESSURE_CATEGORIES: AcupressureCategory[] = [
  {
    id: 'relaxation-acupressure',
    title: 'Relaxation-Focused Acupressure',
    description:
      'Gentle, rhythmic pressure applied to traditional calming points along the head, neck, shoulders, and back to encourage deep relaxation.',
    focusAreas: ['Upper shoulders & neck tension', 'Mental fatigue & restlessness', 'Evening wind-down support'],
    sessionNotes: 'Performed fully clothed or with light linen draping in a quiet room.',
  },
  {
    id: 'traditional-pressure-points',
    title: 'Traditional Pressure-Point Techniques',
    description:
      'Classical meridian-based acupressure drawing on time-honoured wellness traditions to support energy balance and bodily comfort.',
    focusAreas: ['Balanced meridian flow', 'Postural stiffness', 'General physical ease'],
    sessionNotes: 'Pressure is always adjusted to your personal comfort level.',
  },
  {
    id: 'foot-acupressure',
    title: 'Foot Acupressure',
    description:
      'Focused manual and wooden-tool pressure work on the soles, arches, and ankles to soothe tired feet and promote overall calm.',
    focusAreas: ['Tired legs & feet', 'Grounding & relaxation', 'Circulation comfort'],
    sessionNotes: 'Includes warm towel preparation and gentle manual techniques.',
  },
  {
    id: 'hand-acupressure',
    title: 'Hand Acupressure',
    description:
      'Targeted thumb and finger pressure on traditional palm and wrist points, ideal for individuals experiencing desk-related hand stiffness.',
    focusAreas: ['Forearm & wrist tension', 'Gentle self-care guidance', 'Quick restorative relief'],
    sessionNotes: 'Practitioners can also share simple self-pressure points for home routines.',
  },
  {
    id: 'general-wellness-acupressure',
    title: 'General Wellness Sessions',
    description:
      'A holistic session combining whole-body acupressure point work with mindful breathing cues to complement your regular yoga practice.',
    focusAreas: ['Holistic well-being', 'Seasonal self-care', 'Mind-body harmony'],
    sessionNotes: 'Tailored during an initial conversation before the session begins.',
  },
];

export const ACUPRESSURE_PROCESS = [
  {
    step: '01',
    title: 'Initial Wellness Conversation',
    detail:
      'Your practitioner listens to your general comfort goals, daily routine, and any areas where you feel everyday stiffness.',
  },
  {
    step: '02',
    title: 'Comfortable Preparation',
    detail:
      'You rest in a calm, quiet space on a supportive mat or treatment table with natural lighting and breathable linens.',
  },
  {
    step: '03',
    title: 'Gentle Point Application',
    detail:
      'Steady, mindful pressure is applied using thumbs, fingers, or smooth traditional wooden tools, always paced to your breathing.',
  },
  {
    step: '04',
    title: 'Rest & Simple Takeaways',
    detail:
      'Sessions conclude with a few quiet minutes of rest, plus optional everyday posture or breathing tips you can practise at home.',
  },
];
