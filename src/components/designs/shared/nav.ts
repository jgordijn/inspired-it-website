export interface NavItem {
  label: string;
  href: string;
}

export function navItems(base: string): NavItem[] {
  return [
    { label: 'Blog', href: `${base}/blog/` },
    { label: 'Events', href: `${base}/#events` },
    { label: 'Moments', href: `${base}/#moments` },
    { label: 'About', href: `${base}/#about` },
    { label: 'Contact', href: `${base}/#contact` },
  ];
}

export function postHref(base: string, slug: string): string {
  return `${base}/blog/${slug}/`;
}
