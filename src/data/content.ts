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
    image: '/images/Funding-and-Investment.jpg',
    imageAlt: 'Executive venture capital boardroom overlooking twilight skyline',
  },
  {
    id: 'mentorship',
    name: 'Mentorship & Guidance',
    summary:
      'Matchmaking with operators who have built businesses in your sector. Regular advisory sessions covering pricing, regulatory navigation, customer discovery, and key hires.',
    deliverables: 'Bi-weekly operator check-ins, customer introductions, strategic governance.',
    image: '/images/Mentorship-and-Guidance.jpg',
    imageAlt: 'Strategic operator advisory session discussing software topology',
  },
  {
    id: 'development',
    name: 'Website & App Development',
    summary:
      'Dedicated technical studios take product specifications and build production-ready software across modern web, iOS, Android, and cloud backends.',
    deliverables: 'Full-stack software builds, native mobile apps, cloud infrastructure and CI/CD.',
    image: '/images/Website-Development.jpg',
    imageAlt: 'Modern engineering studio workstation with code and product design wireframes',
  },
  {
    id: 'ai-ml',
    name: 'AI / ML & Emerging Tech',
    summary:
      'Technical execution for projects requiring artificial intelligence, foundation model fine-tuning, computer vision, or automated agent pipelines.',
    deliverables: 'Custom RAG workflows, agentic automation, model evaluation and deployment.',
    image: '/images/AI-and-Development.svg?v=2',
    imageAlt: 'High-dimensional neural tensor manifold and multi-agent inference pipeline',
  },
  {
    id: 'marketing',
    name: 'Marketing & Growth',
    summary:
      'Customer acquisition planning, positioning, conversion rate testing, and launch playbooks designed to secure your first paying cohorts.',
    deliverables: 'Initial acquisition channels, conversion optimization, founder messaging.',
    image: '/images/Marketing-and-Growth.svg?v=2',
    imageAlt: 'Full-funnel cohort retention, ARR trajectory, and customer acquisition telemetry',
  },
  {
    id: 'legal',
    name: 'Legal & IP Structuring',
    summary:
      'Ensuring entity formation, founder vesting agreements, and intellectual property assignments are properly handled before capital is committed.',
    deliverables: 'Corporate entity setup, intellectual property defense, founder vesting terms.',
    image: '/images/Legal-and-IP.svg?v=2',
    imageAlt: 'Delaware C-Corp venture formation, Post-Money SAFE note structuring, and IP defense ledger',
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

export const PARTNERS: Partner[] = [
  {
    id: 'rivomind',
    name: 'RivoMind',
    logoUrl: '/images/partners/rivomind.jpg',
    category: 'Tech & AI Lab',
    tag: 'Next-Gen Software & AI Studio',
    shortDesc:
      'Premier engineering and technology studio delivering high-performance full-stack architectures, custom AI systems, and venture-grade production applications.',
    fullProfile:
      'RivoMind is our primary technology co-builder and software engineering studio. They specialize in transforming raw product ideas into enterprise-grade web, mobile, and intelligent AI platforms with battle-tested sprint cadences and modern infrastructure.',
    services:
      'Full-stack web & native mobile engineering, AI agent systems & LLM fine-tuning, cloud infrastructure, and rapid venture MVP execution.',
    collaboration:
      'Primary engineering partner for Fund The Idea founders; delivers milestone-driven software sprints aligned with capital allocation.',
    stats: 'Enterprise-grade software delivery · High-velocity engineering squads',
    website: 'https://rivomind.com',
    published: true,
  },
];

export const PROJECTS: Project[] = [
  {
    id: 'omniflow-ai',
    name: 'OmniFlow AI',
    category: 'AI & SaaS',
    status: 'Active & Scaling',
    summary:
      'Autonomous workflow routing platform orchestrating multi-agent LLM systems for enterprise IT operations.',
    problem:
      'Enterprise IT teams struggled with siloed alerting systems and manual incident triage across hybrid cloud infrastructure, creating high mean-time-to-resolution (MTTR) and alert fatigue.',
    solution:
      'We architected an event-driven AI platform using local and hosted LLMs that ingests raw telemetry, deduplicates incident streams, and triggers autonomous remediation workflows.',
    workDelivered:
      'End-to-end architecture, Next.js dashboard, Rust stream ingestion engine, vector store retrieval pipeline, and SOC2 compliant audit logging.',
    techStack: ['Next.js', 'TypeScript', 'Rust', 'PostgreSQL', 'pgvector'],
    liveUrl: 'https://omniflow.ai',
    feedback:
      'Fund The Idea took our raw agent pipeline thesis and paired us with capital and engineers within two weeks. We went from a slide deck to $40k MRR in four months.',
    feedbackAuthor: 'Elena Vance, Co-Founder & CTO',
    metrics: '84% reduction in incident triage latency; $1.2M seed round raised',
    imageUrl: '/images/projects/omniflow.jpg',
    highlightMetric: { value: '+$1.2M', label: 'Seed Round Closed' },
    published: true,
  },
  {
    id: 'pulsesync-health',
    name: 'PulseSync Health',
    category: 'HealthTech',
    status: 'Active & Scaling',
    summary:
      'HIPAA-compliant remote patient monitoring and biometric telemetry aggregation for decentralized clinical trials.',
    problem:
      'Clinical trial sponsors faced 35% dropout rates and delayed data verification caused by disconnected wearable devices and archaic manual reporting logs.',
    solution:
      'Built a real-time secure telemetry bridge that syncs biometric streams from FDA-cleared wearables into validated FHIR-compliant clinical dashboards.',
    workDelivered:
      'HIPAA-compliant cloud architecture, WebRTC real-time sync, React clinical coordinator portal, and automated compliance verification suites.',
    techStack: ['Next.js', 'TypeScript', 'Node.js', 'GraphQL', 'AWS HealthLake'],
    liveUrl: 'https://pulsesync.health',
    feedback:
      'The studio partner built our clinical-grade infrastructure with rigorous compliance out of the box, saving us at least nine months of technical runway.',
    feedbackAuthor: 'Dr. Aris Thorne, Founder & Chief Medical Officer',
    metrics: '32,000+ active patients monitored; 99.4% adherence rate',
    imageUrl: '/images/projects/pulsesync.jpg',
    highlightMetric: { value: '32,000+', label: 'Patients Monitored' },
    published: true,
  },
  {
    id: 'verdegrid-analytics',
    name: 'VerdeGrid Analytics',
    category: 'ClimateTech',
    status: 'Active & Scaling',
    summary:
      'Grid-scale battery optimization and renewable energy forecasting platform for commercial real estate.',
    problem:
      'Commercial property owners were losing millions to peak demand utility surcharges because legacy building automation systems lacked dynamic spot-price responsiveness.',
    solution:
      'Developed an intelligent dispatch algorithm that models regional solar generation, weather predictions, and real-time wholesale energy pricing to automate battery discharge.',
    workDelivered:
      'Timeseries ingestion engine, predictive dispatch neural network integration, multi-facility fleet manager interface, and utility billing reconciliation.',
    techStack: ['Python', 'FastAPI', 'Next.js', 'TimescaleDB', 'Docker'],
    liveUrl: 'https://verdegrid.energy',
    feedback:
      'Fund The Idea connected us with the right energy infrastructure angels who opened doors to commercial pilots on day one.',
    feedbackAuthor: 'Marcus Chen, Founder & CEO',
    metrics: '22% average reduction in peak electrical utility costs; 14 MW managed',
    imageUrl: '/images/projects/verdegrid.jpg',
    highlightMetric: { value: '14 MW', label: 'Battery Capacity' },
    published: true,
  },
  {
    id: 'kitepay-settlement',
    name: 'KitePay Settlement',
    category: 'FinTech',
    status: 'Active & Scaling',
    summary:
      'Programmable cross-border treasury orchestration and automated FX hedging engine for global supply chains.',
    problem:
      'Mid-market importers faced 3-5 day wire clearing delays and up to 4% foreign exchange slippage on international vendor payouts.',
    solution:
      'Engineered a multi-rail treasury orchestration API that automatically routes liquidity through the most cost-efficient banking rails with guaranteed spot FX rates.',
    workDelivered:
      'Core transaction ledger, banking partner webhook relays, multi-tenant corporate treasury dashboard, and automated AML/KYB verification pipelines.',
    techStack: ['Next.js', 'Go', 'PostgreSQL', 'Kafka', 'Redis'],
    liveUrl: 'https://kitepay.io',
    feedback:
      'The speed of execution was unmatched. The development partners understood financial ledger immutability and banking compliance from the first sprint.',
    feedbackAuthor: 'Sofia Rostova, Head of Product',
    metrics: '$38M+ processed monthly; sub-15-minute global settlement',
    imageUrl: '/images/projects/kitepay.svg',
    highlightMetric: { value: '$38M+', label: 'Monthly Liquidity' },
    published: true,
  },
];

