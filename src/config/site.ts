export const site = {
  name: 'Sterling Law',
  legalName: 'Sterling Law LLP',
  tagline: 'Clear advice. Strong representation. Since 1999.',
  description:
    'Sterling Law is a London law firm advising families, businesses and individuals on family law, corporate matters, property, employment and wills — plain-English advice, fixed fees where possible, and a free 30-minute consultation.',
  foundedYear: 1999,
  locale: 'en_GB',

  contact: {
    phone: '+44 20 7946 0312',
    phoneHref: 'tel:+442079460312',
    email: 'enquiries@sterlinglaw.co.uk',
    address: {
      street: '12 Chancery Lane',
      city: 'London',
      region: '',
      postalCode: 'WC2A 1PP',
      country: 'UK',
    },
    hours: 'Mon – Fri: 9:00 AM – 6:00 PM',
    emergency: '24-hour line for urgent matters',
  },

  form: {
    action: '#',
    method: 'POST',
  },

  social: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/', icon: 'linkedin' },
    { label: 'Facebook', href: 'https://www.facebook.com/', icon: 'facebook' },
    { label: 'X (Twitter)', href: 'https://x.com/', icon: 'x-brand' },
  ],
} as const;

export interface NavLink {
  label: string;
  href: string;
  icon?: string;
}
export interface NavItem extends NavLink {
  children?: NavLink[];
  practiceAreas?: boolean;
  overviewLabel?: string;
}

export const nav: NavItem[] = [
  { label: 'Home', href: '/' },
  {
    label: 'About',
    href: '/about/',
    overviewLabel: 'About Us',
    children: [
      { label: 'Honors & Awards', href: '/honors-awards/', icon: 'trophy' },
      { label: 'Testimonials', href: '/testimonials/', icon: 'quote' },
    ],
  },
  { label: 'Attorneys', href: '/attorneys/' },
  { label: 'Practice Areas', href: '/practice-areas/', practiceAreas: true, overviewLabel: 'All Practice Areas' },
  { label: 'Pricing', href: '/pricing/' },
  { label: 'FAQ', href: '/faq/' },
  { label: 'Blog', href: '/blog/' },
  { label: 'Contact', href: '/contact/' },
];

export const formattedAddress = (() => {
  const a = site.contact.address;
  return `${a.street}, ${a.city} ${a.postalCode}`;
})();
