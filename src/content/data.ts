/** Demo content for the Credix marketing site. Everything here is mock data. */
import type {
  FaqItem,
  FeatureItem,
  JobItem,
  JournalPost,
  OfficeItem,
  PlanItem,
  PressItem,
  StatItem,
  StepItem,
  TeamMember,
  TestimonialItem,
} from '../types';

export const features: FeatureItem[] = [
  {
    id: 'integrations',
    title: 'Easy Integrations',
    description: 'Connect effortlessly with your favorite apps, no technical expertise needed.',
  },
  {
    id: 'performance',
    title: 'Rapid Performance',
    description: 'Experience lightning-fast speeds ensuring your workflow remains smooth and responsive.',
  },
  {
    id: 'customizable',
    title: 'Customizable',
    description: 'Tailor your workspace to perfectly fit your unique style and workflow preferences.',
  },
  {
    id: 'insights',
    title: 'Smart Insights',
    description: 'Gain clear, actionable data to inform smarter financial decisions and drive better results.',
  },
  {
    id: 'analytics',
    title: 'Global Analytics',
    description: 'Track multi-currency spending, balance forecasting, and automatic categorization worldwide.',
  },
  {
    id: 'automation',
    title: 'Instant Automation',
    description: 'Set smart recurring deposits, rule-based transfers, and expense limits with one touch.',
  },
];

export const plans: PlanItem[] = [
  {
    id: 'personal',
    name: 'Personal',
    tagline: 'Everyday spending, saving and sending.',
    price: 0,
    unit: 'forever',
    features: [
      'Free multi-currency account',
      'Virtual cards with budget limits',
      'Instant transfers in 34 countries',
      'Real-time spending insights',
      'FDIC insured up to $250,000',
    ],
  },
  {
    id: 'business',
    name: 'Business',
    tagline: 'Global treasury for teams that move fast.',
    price: 29,
    unit: 'per month',
    featured: true,
    features: [
      'Everything in Personal',
      'Unlimited team cards & roles',
      'Multi-entity accounting exports',
      'Automated invoicing and payouts',
      'Priority 24/7 support line',
      'Dedicated compliance review',
    ],
  },
  {
    id: 'investor',
    name: 'Investor',
    tagline: 'Wealth vaults and automated portfolios.',
    price: 79,
    unit: 'per month',
    features: [
      'Everything in Business',
      'Automated round-up investing',
      'Fractional index portfolios',
      'Tax-lot optimisation reports',
      'Private wealth advisor access',
    ],
  },
];

export const stats: StatItem[] = [
  { value: 2.4, suffix: 'M', label: 'Accounts opened', detail: 'Across 34 countries since launch.' },
  { value: 48, suffix: 'B', label: 'Processed a year', detail: 'Through our clearing network.' },
  { value: 99.99, suffix: '%', label: 'Platform uptime', detail: 'Measured over the last 12 months.' },
  { value: 0, suffix: 'ms', label: 'Settlement delay', detail: 'Instant transfers, domestic and cross-border.' },
];

export const onboardingSteps: StepItem[] = [
  {
    id: 'signup',
    title: 'Create your profile',
    description:
      'Name, email, and a country of residence. Ninety seconds, no branch visit, no paperwork to print.',
  },
  {
    id: 'verify',
    title: 'Verify once',
    description:
      'Scan an ID and take a selfie. Automated review usually clears in under four minutes, day or night.',
  },
  {
    id: 'fund',
    title: 'Move money in',
    description:
      'Link an existing bank, debit a card, or send a wire. Your account is live before the first coffee.',
  },
  {
    id: 'spend',
    title: 'Start using it',
    description:
      'Virtual card is issued instantly, physical card ships in two days, and Apple Pay activates on the spot.',
  },
];

export const team: TeamMember[] = [
  { id: 't1', name: 'Iris Halvorsen', role: 'Co-founder & CEO', note: 'Previously led consumer banking at a Nordic neobank.' },
  { id: 't2', name: 'Dev Ramanathan', role: 'Co-founder & CTO', note: 'Built real-time settlement systems for cross-border rails.' },
  { id: 't3', name: 'Naomi Okafor', role: 'Head of Risk', note: 'Fifteen years in fraud and financial crime operations.' },
  { id: 't4', name: 'Luca Ferretti', role: 'Design Director', note: 'Obsessed with making money feel legible at a glance.' },
];

export const journal: JournalPost[] = [
  {
    id: 'j1',
    title: 'Why instant settlement changes how people save',
    category: 'Research',
    date: '2026-11-04',
    readTime: '6 min',
    excerpt:
      'When money moves in milliseconds, the mental model of a balance shifts from a snapshot to a stream. We ran a 14-month study on what that does to spending behaviour.',
  },
  {
    id: 'j2',
    title: 'Designing a ledger you can read at a glance',
    category: 'Design',
    date: '2026-10-21',
    readTime: '4 min',
    excerpt:
      'Most banking UIs show you numbers. Very few show you what the numbers mean. Here is how we rebuilt our transaction feed around intent instead of timestamps.',
  },
  {
    id: 'j3',
    title: 'How we hold a 99.99% uptime line',
    category: 'Engineering',
    date: '2026-09-30',
    readTime: '8 min',
    excerpt:
      'Multi-region active-active, chaos drills every Tuesday, and a rule that any deploy that touches the ledger needs two humans. A look at the boring parts that keep it up.',
  },
  {
    id: 'j4',
    title: 'The case against monthly maintenance fees',
    category: 'Opinion',
    date: '2026-09-12',
    readTime: '3 min',
    excerpt:
      'A fee you cannot see is a fee you do not question. We think the industry owes customers a clearer accounting of what an account actually costs to run.',
  },
];

export const faqs: FaqItem[] = [
  {
    id: 'f1',
    question: 'Is Credix a bank?',
    answer:
      'Credix is a financial technology company, not a bank. Banking services are provided by our partner institutions, and deposits are FDIC insured up to $250,000 through those partners.',
  },
  {
    id: 'f2',
    question: 'What does an account cost?',
    answer:
      'The Personal account is free forever with no monthly maintenance fee. Business and Investor tiers are $29 and $79 per month respectively, and both can be cancelled at any time.',
  },
  {
    id: 'f3',
    question: 'Which countries can I open an account in?',
    answer:
      'Personal accounts are available in 34 countries across North America, Europe, and Asia-Pacific. Business accounts are currently live in 19 of those. The application checks your country of residence on the first screen.',
  },
  {
    id: 'f4',
    question: 'How long does verification take?',
    answer:
      'Most applications clear in under four minutes. If a document needs a second pair of eyes, a human reviews it and you hear back within one business day.',
  },
  {
    id: 'f5',
    question: 'What happens if my card is lost?',
    answer:
      'Freeze it from the app in one tap and your Apple Pay token keeps working until you replace it. A virtual card is reissued instantly, and a physical card ships within two days.',
  },
  {
    id: 'f6',
    question: 'Is my money insured?',
    answer:
      'Deposits are FDIC insured up to $250,000 through our partner banks. Investment products held in Investor vaults are SIPC protected and are not FDIC insured.',
  },
];

export const press: PressItem[] = [
  { id: 'p1', outlet: 'Credix', title: 'Credix raises $140M Series C to expand instant settlement rails', date: '2026-11-18', kind: 'release' },
  { id: 'p2', outlet: 'The Ledger Review', title: 'The neobank that finally made a transaction feed readable', date: '2026-10-09', kind: 'article' },
  { id: 'p3', outlet: 'Credix', title: 'Apple Watch app with contactless checkout ships to all members', date: '2026-09-24', kind: 'release' },
  { id: 'p4', outlet: 'Fintech Dispatch', title: 'Inside Credix’s 99.99% uptime claim', date: '2026-08-30', kind: 'article' },
  { id: 'p5', outlet: 'Credix', title: 'Credix passes 2.4 million accounts across 34 countries', date: '2026-07-15', kind: 'release' },
];

export const jobs: JobItem[] = [
  { id: 'jb1', title: 'Senior Product Designer, Money Movement', team: 'Design', location: 'Remote, EU', type: 'Full-time' },
  { id: 'jb2', title: 'Ledger Engineer', team: 'Engineering', location: 'Berlin, DE', type: 'Full-time' },
  { id: 'jb3', title: 'Financial Crime Analyst', team: 'Risk', location: 'Remote, Global', type: 'Full-time' },
  { id: 'jb4', title: 'Growth Marketing Lead', team: 'Marketing', location: 'New York, US', type: 'Full-time' },
  { id: 'jb5', title: 'Customer Experience Specialist', team: 'Support', location: 'Remote, APAC', type: 'Contract' },
];

export const offices: OfficeItem[] = [
  { id: 'o1', city: 'New York', address: '44 Wooster Street, Floor 6', timezone: 'GMT-5' },
  { id: 'o2', city: 'Berlin', address: 'Torstraße 118, Mitte', timezone: 'GMT+1' },
  { id: 'o3', city: 'Singapore', address: '12 Marina View, Asia Square', timezone: 'GMT+8' },
];

export const contactChannels = [
  { id: 'c1', label: 'General enquiries', value: 'hello@credix.bank', href: 'mailto:hello@credix.bank' },
  { id: 'c2', label: 'Member support', value: 'support@credix.bank', href: 'mailto:support@credix.bank' },
  { id: 'c3', label: 'Press', value: 'press@credix.bank', href: 'mailto:press@credix.bank' },
  { id: 'c4', label: 'Careers', value: 'talent@credix.bank', href: 'mailto:talent@credix.bank' },
];

export const testimonials: TestimonialItem[] = [
  {
    id: 'r1',
    name: 'Helly R.',
    role: 'Product lead, personal account',
    quote:
      'This banking platform has completely changed the way I manage my finances. Fast, secure, and incredibly easy to use.',
  },
  {
    id: 'r2',
    name: 'Mark S.',
    role: 'Founder, business account',
    quote:
      'The real-time insights and budgeting tools are the reason I switched. Saving and tracking expenses finally feels effortless.',
  },
  {
    id: 'r3',
    name: 'M. Milchick',
    role: 'Ops director, business account',
    quote:
      'Seamless payments, no hidden fees, and support that answers at 3am. I stopped looking for a bank I can trust.',
  },
  {
    id: 'r4',
    name: 'Ms. Casey',
    role: 'Independent consultant',
    quote:
      'Security and ease of use rarely arrive together. I run everything from my phone and still sleep at night.',
  },
];

export const partners = [
  'Northwind',
  'Ardent',
  'Meridian',
  'Kepler',
  'Solace',
  'Vantage',
];
