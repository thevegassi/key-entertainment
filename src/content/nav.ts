/* Единый список страниц для шапки и футера. */
export type NavItem = { href: string; label?: string; key?: string };

export const SERVICES: NavItem[] = [
  { href: '/distribution', label: 'Distribution' },
  { href: '/legal', label: 'Legal' },
  { href: '/label', label: 'Label' },
  { href: '/pr', label: 'PR & Marketing' },
  { href: '/booking', label: 'Booking' },
];

export const COMPANY: NavItem[] = [
  { href: '/', key: 'nav_about' },
  { href: '/brand', key: 'nav_brand' },
  { href: '/blog', key: 'nav_blog' },
  { href: '/contacts', key: 'nav_contacts' },
];
