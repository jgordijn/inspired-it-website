import type { BlogPost } from '@/utils/blog';

export const ORIGINALS = [
  { id: 'polder', name: 'Polder', description: 'Een persoonlijke introductie in een Nederlands landschap.' },
  { id: 'signal', name: 'Signaal', description: 'Techniek in beeld met een interactieve golf.' },
  { id: 'gazette', name: 'De krant', description: 'Het laatste artikel als voorpaginaverhaal.' },
  { id: 'poster', name: 'Affiche', description: 'Grote letters en je projecten op de voorgrond.' },
  { id: 'arcade', name: 'Arcade', description: 'Een werkplek in pixels met een verrassingsknop.' },
  { id: 'library', name: 'Boekenkast', description: 'Blader door je artikelen als een verzameling boeken.' },
  { id: 'prism', name: 'Prisma', description: 'Een bureauwebsite voor opdrachtgevers en teams.' },
] as const;

export const EDITIONS = [
  { id: 'signature', name: 'Signatuur', style: 'type', description: 'Je standpunt over bewijs bij AI-code.' },
  { id: 'practice', name: 'Praktijk', style: 'type', description: 'Jouw workshops en begeleiding van teams.' },
  { id: 'ladder', name: 'Ladder', style: 'print', description: 'Je AI Coding Ladder als beeldmerk.' },
  { id: 'route', name: 'Leesroute', style: 'print', description: 'Blader door twee van je kernartikelen.' },
  { id: 'portrait', name: 'Portret', style: 'ink', description: 'Je rol als ontwikkelaar, auteur en spreker.' },
  { id: 'column', name: 'Column', style: 'ink', description: 'Je visie op AI in een selectie uit je blog.' },
] as const;

export const CONCEPTS = [...ORIGINALS, ...EDITIONS];
export type Edition = typeof EDITIONS[number]['id'];
export type Original = typeof ORIGINALS[number]['id'];

export function isEdition(id: Concept): id is Edition {
  return EDITIONS.some(item => item.id === id);
}

export function conceptCode(id: Concept): string {
  return isEdition(id)
    ? 'B' + (EDITIONS.findIndex(item => item.id === id) + 1)
    : 'A' + (ORIGINALS.findIndex(item => item.id === id) + 1);
}

export const SECTIONS = {
  blog: 'Blog',
  moments: 'Moments',
  events: 'Events',
  about: 'About',
  contact: 'Contact',
};

export const LINKEDIN = 'https://www.linkedin.com/in/jeroengordijn/';
export const GITHUB = 'https://github.com/jgordijn';
export const PROFILE = '/images/profile_pic_front.png';
export const GALLERY = '/compare/';
export const LADDER_SLUG = 'the-ai-coding-ladder';
export const LADDER_UPDATE = 'level-7-the-product-owner';
export const PROOF_SLUG = 'closing-the-loop';

export type Concept = typeof CONCEPTS[number]['id'];
export type Section = keyof typeof SECTIONS;

export function sectionLabel(id: Concept, section: Section): string {
  if (isEdition(id)) {
    if (section === 'events') return 'Talks & workshops';
    if (section === 'moments') return 'Notes';
    if (section === 'about') return 'About Jeroen';
  }
  return SECTIONS[section];
}

export type Story = Pick<BlogPost, 'slug' | 'title' | 'description' | 'date' | 'tags' | 'readingTime'>;
export interface HomeProps {
  posts: Story[];
}

export function link(id: Concept, section = ''): string {
  return `/concepts/${id}/${section ? section + '/' : ''}`;
}

export function article(id: Concept, post: Story): string {
  return link(id, 'blog/' + post.slug);
}

export function dateLabel(date: string, full = false): string {
  return new Date(date).toLocaleDateString('en-GB', {
    day: 'numeric', month: full ? 'long' : 'short', year: 'numeric', timeZone: 'UTC',
  });
}

export function numberLabel(index: number): string {
  return String(index + 1).padStart(2, '0');
}
