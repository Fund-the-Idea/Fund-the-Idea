export interface Partner {
  id: string;
  name: string;
  category: 'Venture Capital' | 'Tech & AI Lab' | 'Product Studio' | 'Growth Agency' | 'Legal & Mentorship';
  tag: string;
  shortDesc: string;
  fullProfile: string;
  services: string;
  collaboration: string;
  stats: string;
  website: string;
  published?: boolean;
  logoUrl?: string;
}

export interface Project {
  id: string;
  name: string;
  category: 'AI & SaaS' | 'HealthTech' | 'ClimateTech' | 'FinTech';
  status: string;
  summary: string;
  problem: string;
  solution: string;
  workDelivered: string;
  techStack: string[];
  liveUrl: string;
  feedback: string;
  feedbackAuthor: string;
  metrics: string;
  driveLink?: string | null;
  published?: boolean;
  imageUrl?: string;
  highlightMetric?: { value: string; label: string };
}

export interface ServiceItem {
  id: string;
  name: string;
  summary: string;
  deliverables: string;
  image?: string;
  imageAlt?: string;
}

export interface ProcessStep {
  step: number;
  label: string;
  title: string;
  description: string;
}

export interface MetricItem {
  value: string;
  label: string;
}

export interface HurdleItem {
  title: string;
  description: string;
}

export interface LeadFormData {
  name: string;
  phone: string;
  email: string;
  category: string;
  message: string;
  conceptStage?: string;
  primaryNeed?: string;
  submittedAt?: string;
}

export interface IdeaSubmission {
  id: string;
  name: string;
  email: string;
  phone: string;
  category: string;
  message: string;
  conceptStage?: string;
  primaryNeed?: string;
  status: 'New' | 'Reviewed' | string;
  createdAt: string | Date;
  updatedAt?: string | Date;
}


