export interface Testimonial {
  quote: string;
  name: string;
  context: string;
  rating: 1 | 2 | 3 | 4 | 5;
  practiceArea?: string;
  featured?: boolean;
}

export const testimonials: Testimonial[] = [
  {
    "quote": "James Sterling handled my divorce with a calm I didn't think possible. He told me what was realistic on day one, and the final settlement was within £500 of what he predicted.",
    "name": "Claire Henderson",
    "context": "Family client · Review, February 2026",
    "rating": 5,
    "practiceArea": "family-law",
    "featured": true
  },
  {
    "quote": "They've done our shareholder agreement, two funding rounds and an acquisition. Commercial, fast, and they flag risks without drowning you in caveats.",
    "name": "Marcus Webb",
    "context": "CEO, Northbridge Software · Client since 2021",
    "rating": 5,
    "practiceArea": "corporate-commercial",
    "featured": true
  },
  {
    "quote": "Our house purchase hit three separate problems and Priya sorted all of them without us ever having to chase. We exchanged on time. That never happens.",
    "name": "Anita & Rob Kapoor",
    "context": "Conveyancing clients · Review, January 2026",
    "rating": 5,
    "practiceArea": "property-conveyancing",
    "featured": true
  },
  {
    "quote": "After being made redundant unfairly I was offered £4,000. Sterling Law settled my claim for £31,000 on a no-win-no-fee basis. I paid nothing up front.",
    "name": "David Mensah",
    "context": "Employment client · Review, November 2025",
    "rating": 5,
    "practiceArea": "employment-law",
    "featured": false
  },
  {
    "quote": "Mum's probate was completed in five months with every step explained in plain English. At a difficult time, that kindness mattered as much as the competence.",
    "name": "Helen Foster",
    "context": "Probate client · Review, March 2026",
    "rating": 5,
    "practiceArea": "wills-probate",
    "featured": false
  },
  {
    "quote": "I've used three firms over 20 years in business. Sterling Law is the first where the bill matched the quote to the pound.",
    "name": "George Aldous",
    "context": "Property developer · Client since 2018",
    "rating": 5,
    "practiceArea": "dispute-resolution",
    "featured": false
  }
];
