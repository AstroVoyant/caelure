import type { LinkTheme, NameDecoration, AvatarDecoration, FontFamily } from '@/types/database';

export type AtelierMood = 'obsidian' | 'ivory' | 'champagne';

export interface Atelier {
  id: string;
  dbId?: string;
  name: string;
  house: string;
  mood: AtelierMood;
  tagline: string;
  description: string;
  theme: LinkTheme;
  name_decoration: NameDecoration;
  avatar_decoration: AvatarDecoration;
  font_family: FontFamily;
  cursor: string;
  page_effect: string;
  swatch: string; // tailwind classes for preview
  accent: string;
  tier: 'free' | 'premium' | 'premium_plus';
  capacity?: number;
  assigned_count?: number;
}

export const ATELIERS: Atelier[] = [
  {
    id: 'maison-noir',
    name: 'Maison Noir',
    house: 'Élanor Caelure',
    mood: 'obsidian',
    tagline: 'Sculpted in shadow.',
    description: 'Architectural black with platinum restraint. For those who speak softly.',
    theme: 'obsidian',
    name_decoration: 'frost',
    avatar_decoration: 'ring',
    font_family: 'elegant',
    cursor: 'default',
    page_effect: 'none',
    swatch: 'bg-[#0b0b0c] border-[#3a3631]/60',
    accent: '#dcd2c4',
    tier: 'premium',
  },
  {
    id: 'atelier-ivoire',
    name: 'Atelier Ivoire',
    house: 'Élanor Caelure',
    mood: 'ivory',
    tagline: 'Editorial, unhurried.',
    description: 'Cream paper, ink-set serifs, generous margins. A quiet manifesto.',
    theme: 'ivory',
    name_decoration: 'none',
    avatar_decoration: 'none',
    font_family: 'serif',
    cursor: 'default',
    page_effect: 'none',
    swatch: 'bg-[#f5f3ee] border-[#0d0d0d]/15',
    accent: '#0d0d0d',
    tier: 'premium',
  },
  {
    id: 'salon-champagne',
    name: 'Salon Champagne',
    house: 'Élanor Caelure',
    mood: 'champagne',
    tagline: 'Warm gold, low light.',
    description: 'A private suite — burnished gold against deep walnut. Quiet luxury at dusk.',
    theme: 'champagne',
    name_decoration: 'sparkle',
    avatar_decoration: 'glow',
    font_family: 'elegant',
    cursor: 'default',
    page_effect: 'none',
    swatch: 'bg-gradient-to-br from-[#161310] to-[#0d0b09] border-[#d4b787]/30',
    accent: '#d4b787',
    tier: 'premium_plus',
  },
  {
    id: 'cabinet-platine',
    name: 'Cabinet Platine',
    house: 'Élanor Caelure',
    mood: 'obsidian',
    tagline: 'Mirror finish.',
    description: 'Deep onyx with a single platinum gesture. Engineered minimalism.',
    theme: 'obsidian',
    name_decoration: 'outline',
    avatar_decoration: 'ring',
    font_family: 'minimal',
    cursor: 'default',
    page_effect: 'none',
    swatch: 'bg-[#080808] border-[#2a2a2a]',
    accent: '#e6e1d8',
    tier: 'premium',
  },
  {
    id: 'galerie-papier',
    name: 'Galerie Papier',
    house: 'Élanor Caelure',
    mood: 'ivory',
    tagline: 'White-cube discipline.',
    description: 'Museum white, hairline rules, restrained typography. The page as gallery wall.',
    theme: 'ivory',
    name_decoration: 'letter-space',
    avatar_decoration: 'none',
    font_family: 'minimal',
    cursor: 'default',
    page_effect: 'none',
    swatch: 'bg-[#fafaf7] border-[#0d0d0d]/10',
    accent: '#1a1a1a',
    tier: 'premium',
  },
  {
    id: 'suite-doree',
    name: 'Suite Dorée',
    house: 'Élanor Caelure',
    mood: 'champagne',
    tagline: 'After-hours, members only.',
    description: 'Hand-leafed gold on near-black. The signature suite of the house.',
    theme: 'champagne',
    name_decoration: 'crown',
    avatar_decoration: 'crown',
    font_family: 'elegant',
    cursor: 'default',
    page_effect: 'none',
    swatch: 'bg-gradient-to-br from-[#1a1612] via-[#0f0d0a] to-[#000] border-[#d4b787]/40',
    accent: '#e8c891',
    tier: 'premium_plus',
  },
];

export const ATELIER_MOODS: { id: AtelierMood | 'all'; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'obsidian', label: 'Obsidian' },
  { id: 'ivory', label: 'Ivory' },
  { id: 'champagne', label: 'Champagne' },
];
