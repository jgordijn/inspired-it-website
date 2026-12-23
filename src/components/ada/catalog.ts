import type { BlogPost } from '@/utils/blog';

export const CONCEPTS = [
  { id: 'polder', name: 'Polder', description: 'Een persoonlijke introductie in een Nederlands landschap.' },
  { id: 'signal', name: 'Signaal', description: 'Techniek in beeld met een interactieve golf.' },
  { id: 'gazette', name: 'De krant', description: 'Het laatste artikel als voorpaginaverhaal.' },
  { id: 'poster', name: 'Affiche', description: 'Grote letters en je projecten op de voorgrond.' },
  { id: 'arcade', name: 'Arcade', description: 'Een werkplek in pixels met een verrassingsknop.' },
  { id: 'library', name: 'Boekenkast', description: 'Blader door je artikelen als een verzameling boeken.' },
  { id: 'prism', name: 'Prisma', description: 'Een bureauwebsite voor opdrachtgevers en teams.' },
] as const;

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

export type Concept = typeof CONCEPTS[number]['id'];
export type Section = keyof typeof SECTIONS;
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
