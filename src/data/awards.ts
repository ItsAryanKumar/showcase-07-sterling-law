export interface Award {
  year: number;
  title: string;
  organization: string;
  description: string;
  icon: 'trophy' | 'award' | 'star' | 'shield' | 'scale' | 'landmark';
}

export const awards: Award[] = [
  {
    year: 2026,
    title: 'Ranked in The Legal 500',
    organization: 'The Legal 500',
    description: 'Ranked for family law and corporate work for a third consecutive year, with praise for our fixed-fee transparency.',
    icon: 'trophy',
  },
  {
    year: 2025,
    title: 'Excellence Awards Finalist',
    organization: 'Law Society',
    description: 'Finalist for Law Firm of the Year (small firm) at the Law Society Excellence Awards.',
    icon: 'award',
  },
  {
    year: 2024,
    title: 'Lexcel Accredited',
    organization: 'The Law Society',
    description: 'Lexcel quality mark held continuously since 2012 — the Law Society standard for practice management and client care.',
    icon: 'shield',
  },
  {
    year: 2024,
    title: '4.9-Star Client Rating',
    organization: 'Google Reviews',
    description: 'A 4.9-star average from more than 620 verified client reviews — the highest of any firm on Chancery Lane.',
    icon: 'star',
  },
  {
    year: 2023,
    title: 'Best Client Service',
    organization: 'London Legal Awards',
    description: 'Recognised for our named-solicitor model, weekly updates and written fixed-fee quotes on every matter.',
    icon: 'scale',
  },
];

export const recognitions = [
  'The Legal 500',
  'Law Society Excellence Awards',
  'Lexcel Accredited',
  'Chambers UK',
  'Best Lawyers',
];
