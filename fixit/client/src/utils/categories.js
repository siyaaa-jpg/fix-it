import {
  Wrench,
  Zap,
  Sparkles,
  Hammer,
  Paintbrush,
  Snowflake,
  Bug,
  Scissors,
  WashingMachine,
} from 'lucide-react';

// Visual identity for each service category: a Lucide icon plus a tonal
// colour pair used for soft icon chips throughout the app.
export const CATEGORY_META = {
  Plumbing: { icon: Wrench, fg: '#0E7490', bg: '#E0F2FE' },
  Electrical: { icon: Zap, fg: '#B45309', bg: '#FEF3C7' },
  Cleaning: { icon: Sparkles, fg: '#0E9C73', bg: '#DCFCE7' },
  Carpentry: { icon: Hammer, fg: '#92400E', bg: '#FEF0E0' },
  Painting: { icon: Paintbrush, fg: '#6D28D9', bg: '#EDE9FE' },
  'AC Repair': { icon: Snowflake, fg: '#0369A1', bg: '#E0F2FE' },
  'Pest Control': { icon: Bug, fg: '#4D7C0F', bg: '#ECFCCB' },
  'Salon at Home': { icon: Scissors, fg: '#BE185D', bg: '#FCE7F3' },
  'Appliance Repair': { icon: WashingMachine, fg: '#B45309', bg: '#FEF3C7' },
};

const FALLBACK = { icon: Wrench, fg: '#0E9C73', bg: '#DCFCE7' };

export const getCategoryMeta = (name) => CATEGORY_META[name] || FALLBACK;

// Friendly one-line blurb per category (used on the home category grid).
export const CATEGORY_BLURB = {
  Plumbing: 'Leaks, taps, fittings & more',
  Electrical: 'Wiring, switches, fixtures',
  Cleaning: 'Deep cleans & sanitisation',
  Carpentry: 'Furniture, doors, repairs',
  Painting: 'Walls, textures & touch-ups',
  'AC Repair': 'Service, gas & install',
  'Pest Control': 'Safe, warrantied treatment',
  'Salon at Home': 'Salon-grade pampering',
  'Appliance Repair': 'All major brands fixed',
};
