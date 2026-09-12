import { Partner, Project, ServiceItem, ProcessStep, MetricItem, HurdleItem } from '@/types';

export const HERO_METRICS: MetricItem[] = [
  { value: '$14.8M+', label: 'Capital facilitated across rounds' },
  { value: '42', label: 'Ventures built & deployed' },
  { value: '18', label: 'Vetted partner organizations' },
  { value: '94%', label: 'Founder milestone completion' },
];

export const ABOUT_HURDLES: HurdleItem[] = [
  {
    title: 'Early capital access',
    description:
      'Connecting founders directly with angel syndicates and micro-funds that evaluate concepts on merit rather than personal networks.',
  },
  {
    title: 'Technical development',
    description:
      'Pairing non-technical domain experts with established software studios that build secure web, mobile, and AI applications.',
  },
  {
    title: 'Operational guidance',
    description:
      'Providing direct advisory from exited founders and industry veterans who have built companies in your specific vertical.',
  },
  {
    title: 'Go-to-market distribution',
    description:
      'Structuring customer acquisition and launch playbooks into the project roadmap from the first development sprint.',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'funding',
    name: 'Funding & Investment',
    summary:
      'Direct syndication and investor introductions for pre-seed and seed requirements. We assist with round structuring, valuation modeling, and standard SAFE documentation.',
    deliverables: 'Seed capital introductions, SAFE note preparation, cap table modeling.',
    image: '/images/Funding-and-Investment.avif',
    imageAlt: 'Architectural visualization representing funding, capital allocation, and venture syndication',
  },
  {
    id: 'mentorship',
    name: 'Mentorship & Guidance',
    summary:
      'Matchmaking with operators who have built businesses in your sector. Regular advisory sessions covering pricing, regulatory navigation, customer discovery, and key hires.',
    deliverables: 'Bi-weekly operator check-ins, customer introductions, strategic governance.',
    image: '/images/Mentorship-and-Guidance.avif',
    imageAlt: 'Collaborative advisory workshop representing strategic operator guidance and mentorship',
  },
  {
    id: 'development',
    name: 'Website & App Development',
    summary:
      'Dedicated technical studios take product specifications and build production-ready software across modern web, iOS, Android, and cloud backends.',
    deliverables: 'Full-stack software builds, native mobile apps, cloud infrastructure and CI/CD.',
    image: '/images/Website-Development.avif',
    imageAlt: 'Modern software engineering environment representing full-stack web and mobile development',
  },
  {
    id: 'ai-ml',
    name: 'AI / ML & Emerging Tech',
    summary:
      'Technical execution for projects requiring artificial intelligence, foundation model fine-tuning, computer vision, or automated agent pipelines.',
    deliverables: 'Custom RAG workflows, agentic automation, model evaluation and deployment.',
    image: '/images/AI-and-Development.avif',
    imageAlt: 'Conceptual computational neural systems representing artificial intelligence and machine learning pipelines',
  },
  {
    id: 'marketing',
    name: 'Marketing & Growth',
    summary:
      'Customer acquisition planning, positioning, conversion rate testing, and launch playbooks designed to secure your first paying cohorts.',
    deliverables: 'Initial acquisition channels, conversion optimization, founder messaging.',
    image: '/images/Marketing-and-Growth.avif',
    imageAlt: 'Data-driven analytics and market positioning visualization representing marketing and growth strategy',
  },
  {
    id: 'legal',
    name: 'Legal & IP Structuring',
    summary:
      'Ensuring entity formation, founder vesting agreements, and intellectual property assignments are properly handled before capital is committed.',
    deliverables: 'Corporate entity setup, intellectual property defense, founder vesting terms.',
    image: '/images/Legal-and-IP.avif',
    imageAlt: 'Architectural documentation and corporate governance representing legal and intellectual property structuring',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: 1,
    label: 'Step 1',
    title: 'Submission',
    description:
      'Submit your concept briefing confidentially through the contact portal or via WhatsApp inquiry.',
  },
  {
    step: 2,
    label: 'Step 2',
    title: 'Review',
    description:
      'Our team assesses the problem, market demand, and technical feasibility within five business days.',
  },
  {
    step: 3,
    label: 'Step 3',
    title: 'Matching',
    description:
      'We match the idea with an aligned investor syndicate, a development studio, and sector mentors.',
  },
  {
    step: 4,
    label: 'Step 4',
    title: 'Execution',
    description:
      'The technical studio builds the production MVP while capital milestones release against verified sprints.',
  },
  {
    step: 5,
    label: 'Step 5',
    title: 'Growth',
    description:
      'The project launches to market with initial marketing support, early user feedback, and follow-on planning.',
  },
];

export const PARTNERS: Partner[] = [];

export const PROJECTS: Project[] = [];

