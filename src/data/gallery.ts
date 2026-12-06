export interface GalleryItem {
  id: string;
  title: string;
  category: 'yoga' | 'meditation' | 'acupressure' | 'interiors' | 'surroundings';
  categoryLabel: string;
  caption: string;
  src: string;
  alt: string;
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-studio-morning',
    title: 'Morning Light in the Main Shala',
    category: 'interiors',
    categoryLabel: 'Centres & Interiors',
    caption: 'Illustrative studio interior — warm teak flooring and natural morning sunlight.',
    src: '/images/hero-studio.jpg',
    alt: 'Main yoga studio interior with teak wood floor, mats, and morning sunlight',
  },
  {
    id: 'gal-pavilion',
    title: 'Open-Air Practice Pavilion',
    category: 'yoga',
    categoryLabel: 'Yoga Sessions',
    caption: 'Illustrative practice space — serene stone pavilion framed by Mysore greenery.',
    src: '/images/yoga-practice.jpg',
    alt: 'Open-air yoga pavilion with organic mat and wooden blocks surrounded by plants',
  },
  {
    id: 'gal-acupressure-tools',
    title: 'Traditional Acupressure Preparation',
    category: 'acupressure',
    categoryLabel: 'Acupressure',
    caption: 'Illustrative acupressure setup — wooden rollers, basalt stones, and warm linen.',
    src: '/images/acupressure-therapy.jpg',
    alt: 'Wooden acupressure tools, smooth stones, and folded beige linen on a teak surface',
  },
  {
    id: 'gal-meditation-corner',
    title: 'Quiet Meditation & Pranayama Corner',
    category: 'meditation',
    categoryLabel: 'Meditation',
    caption: 'Illustrative meditation space — woven cushion, brass singing bowl, and gentle incense.',
    src: '/images/pranayama-meditation.jpg',
    alt: 'Minimalist meditation corner with round woven cushion and brass singing bowl',
  },
  {
    id: 'gal-consultation',
    title: 'Wellness Consultation & Tea Space',
    category: 'interiors',
    categoryLabel: 'Centres & Interiors',
    caption: 'Illustrative consultation room — calm space for introductory wellness conversations.',
    src: '/images/wellness-consultation.jpg',
    alt: 'Holistic wellness consultation table with ceramic herbal tea cups and soft curtains',
  },
  {
    id: 'gal-courtyard',
    title: 'Tranquil Garden Courtyard',
    category: 'surroundings',
    categoryLabel: 'Surroundings',
    caption: 'Illustrative retreat surroundings — terracotta planters, ferns, and shaded stone paths.',
    src: '/images/courtyard-sanctuary.jpg',
    alt: 'South Indian wellness courtyard with terracotta planters and lush green ferns',
  },
];
