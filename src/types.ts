export type AccountTier = 'personal' | 'business' | 'investor';

export interface FeatureItem {
  id: string;
  title: string;
  description: string;
}

export interface PlanItem {
  id: string;
  name: string;
  tagline: string;
  price: number;
  unit: string;
  features: string[];
  featured?: boolean;
}

export interface StatItem {
  value: number;
  suffix: string;
  label: string;
  detail: string;
}

export interface StepItem {
  id: string;
  title: string;
  description: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  note: string;
}

export interface JournalPost {
  id: string;
  title: string;
  category: string;
  date: string;
  readTime: string;
  excerpt: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface PressItem {
  id: string;
  outlet: string;
  title: string;
  date: string;
  kind: 'article' | 'release';
}

export interface JobItem {
  id: string;
  title: string;
  team: string;
  location: string;
  type: string;
}

export interface OfficeItem {
  id: string;
  city: string;
  address: string;
  timezone: string;
}

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  quote: string;
}
