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
  },
  {
    id: 'mentorship',
    name: 'Mentorship & Guidance',
    summary:
      'Matchmaking with operators who have built businesses in your sector. Regular advisory sessions covering pricing, regulatory navigation, customer discovery, and key hires.',
    deliverables: 'Bi-weekly operator check-ins, customer introductions, strategic governance.',
  },
  {
    id: 'development',
    name: 'Website & App Development',
    summary:
      'Dedicated technical studios take product specifications and build production-ready software across modern web, iOS, Android, and cloud backends.',
    deliverables: 'Full-stack software builds, native mobile apps, cloud infrastructure and CI/CD.',
  },
  {
    id: 'ai-ml',
    name: 'AI / ML & Emerging Tech',
    summary:
      'Technical execution for projects requiring artificial intelligence, foundation model fine-tuning, computer vision, or automated agent pipelines.',
    deliverables: 'Custom RAG workflows, agentic automation, model evaluation and deployment.',
  },
  {
    id: 'marketing',
    name: 'Marketing & Growth',
    summary:
      'Customer acquisition planning, positioning, conversion rate testing, and launch playbooks designed to secure your first paying cohorts.',
    deliverables: 'Initial acquisition channels, conversion optimization, founder messaging.',
  },
  {
    id: 'legal',
    name: 'Legal & IP Structuring',
    summary:
      'Ensuring entity formation, founder vesting agreements, and intellectual property assignments are properly handled before capital is committed.',
    deliverables: 'Corporate entity setup, intellectual property defense, founder vesting terms.',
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
    id: 'apex-horizon',
    name: 'Apex Horizon Capital',
    category: 'Venture Capital',
    tag: 'Early Stage Fund',
    shortDesc:
      'Institutional seed and Series A venture fund investing $100K–$1.5M in software and tech-enabled businesses.',
    fullProfile:
      'Apex Horizon Capital is an operator-led venture fund with $140M under management. They partner with Fund The Idea to provide 14-day diligence reviews for selected cohort projects.',
    services:
      'Direct seed equity, follow-on syndicate syndication, cap table advisory, institutional LP introductions.',
    collaboration:
      'Co-invests in Fund The Idea batch winners with accelerated diligence fast tracks.',
    stats: '$140M AUM · 64 Portfolio Companies · 4 Exits',
    website: 'https://apexhorizon.example.com',
  },
  {
    id: 'synthetix-labs',
    name: 'Synthetix Labs',
    category: 'Tech & AI Lab',
    tag: 'AI Architecture',
    shortDesc:
      'Specialized AI/ML engineering team building autonomous pipelines, fine-tuned models, and production inference systems.',
    fullProfile:
      'Synthetix Labs provides deep technical execution for ideas that require machine learning, computer vision, and predictive workflows.',
    services:
      'Custom retrieval-augmented generation (RAG), multi-agent automation, GPU cluster optimization, model evaluation.',
    collaboration:
      'Provides dedicated principal AI engineers to build proof-of-concept and production architectures.',
    stats: '18 LLM Deployments · 99.9% Uptime · 4 Patents',
    website: 'https://synthetixlabs.example.com',
  },
  {
    id: 'foundry-9',
    name: 'Foundry 9 Architecture',
    category: 'Product Studio',
    tag: 'Full-Stack Engineering',
    shortDesc:
      'Product engineering studio crafting responsive web platforms, native iOS/Android mobile apps, and cloud architectures.',
    fullProfile:
      'Foundry 9 turns raw specifications into production-grade software through structured 6-to-8 week sprint delivery cycles.',
    services:
      'Full-stack software engineering, native mobile apps, cloud infrastructure, SOC2 compliance preparation.',
    collaboration:
      'Embedded engineering squads that build the initial production version of Fund The Idea projects.',
    stats: '85+ Apps Shipped · 4.9 App Store Avg · ISO 27001',
    website: 'https://foundry9.example.com',
  },
  {
    id: 'scalewave',
    name: 'ScaleWave Growth',
    category: 'Growth Agency',
    tag: 'GTM & Performance',
    shortDesc:
      'Growth accelerator focused on customer acquisition, conversion optimization, and founder-led sales pipelines.',
    fullProfile:
      'ScaleWave bridges the gap between having a working software product and acquiring the first 10,000 active users or $50K MRR.',
    services:
      'Performance marketing, conversion rate optimization (CRO), search visibility, onboarding funnels.',
    collaboration:
      'Provides dedicated growth directors and marketing execution for Fund The Idea cohort projects.',
    stats: '$22M Revenue Generated · 1.8M Leads Driven',
    website: 'https://scalewave.example.com',
  },
  {
    id: 'venturecraft',
    name: 'VentureCraft Legal & IP',
    category: 'Legal & Mentorship',
    tag: 'Startup Counsel',
    shortDesc:
      'Boutique startup law firm specializing in founder equity agreements, SAFE notes, IP protection, and incorporation.',
    fullProfile:
      'VentureCraft ensures idea creators build on clear legal foundations from day zero, avoiding costly cap-table errors.',
    services:
      'Entity formation, founder vesting agreements, investor convertible instruments, patent assignments.',
    collaboration: 'Standardized legal templates and counsel for all accepted idea creators.',
    stats: '400+ SAFEs Processed · Delaware Bar Certified',
    website: 'https://venturecraftlegal.example.com',
  },
  {
    id: 'beacon-mentors',
    name: 'Beacon Mentor Collective',
    category: 'Legal & Mentorship',
    tag: 'Executive Advisory',
    shortDesc:
      'Network of 120+ exited founders, VP-level operators, and sector leaders providing ongoing tactical advisory.',
    fullProfile:
      'Beacon Mentors provides direct mentorship from leaders who have scaled companies from pre-seed to acquisition.',
    services:
      'Bi-weekly strategy sessions, warm enterprise customer introductions, crisis guidance, board advisory.',
    collaboration:
      'Matches each selected idea with a dedicated lead advisor aligned to their specific vertical.',
    stats: '120+ Verified Mentors · 1,400+ Mentoring Hours',
    website: 'https://beaconmentors.example.com',
  },
];

export const PROJECTS: Project[] = [
  {
    id: 'neuropulse',
    name: 'NeuroPulse AI',
    category: 'AI & SaaS',
    status: 'Completed & Scaled',
    summary:
      'Enterprise knowledge reasoning platform that connects disconnected technical documentation into clear, verified answers.',
    problem:
      'Enterprise engineering teams were losing 18 hours per engineer/month searching across disconnected documentation tools.',
    solution:
      'Fund The Idea connected founder Dr. Aris Thorne with Synthetix Labs for vector search engineering, Apex Horizon for $450K seed funding, and Foundry 9 for the web application.',
    workDelivered:
      'High-throughput ingestion pipeline, enterprise SSO, fine-tuned retrieval pipeline, SOC2 compliance preparation.',
    techStack: ['Python', 'FastAPI', 'Next.js', 'pgvector', 'Docker'],
    liveUrl: 'https://neuropulse.example.com',
    feedback:
      'Fund The Idea did not just give us capital; they handed us a world-class AI engineering team in 48 hours. We went from a whitepaper to a closed enterprise contract in 90 days.',
    feedbackAuthor: 'Dr. Aris Thorne, Founder & CEO',
    metrics: '22 Enterprise Clients · $64K MRR · 78% Search Latency Reduction',
  },
  {
    id: 'auraflow',
    name: 'AuraFlow Health',
    category: 'HealthTech',
    status: 'Completed & Scaled',
    summary:
      'HIPAA-compliant conversational clinical intake platform that automates patient registration and reduces clinic wait times.',
    problem:
      'Community health clinics faced severe administrative bottlenecks and staff burnout during patient registration and triage.',
    solution:
      'Fund The Idea paired the clinical founder with medical advisors from Beacon Mentors, regulatory counsel from VentureCraft, and front-end mobile engineers via Foundry 9.',
    workDelivered:
      'Multilingual conversational intake engine, EHR/FHIR integration, encrypted audio streaming, clinical staff dashboard.',
    techStack: ['React', 'Node.js', 'WebRTC', 'FHIR API', 'PostgreSQL'],
    liveUrl: 'https://auraflowhealth.example.com',
    feedback:
      'As a clinician with an idea, I had no venture contacts and didn’t know how to navigate HIPAA tech compliance. Fund The Idea handled the entire ecosystem for me.',
    feedbackAuthor: 'Dr. Elena Rostova, MD, Co-Founder',
    metrics: '140,000+ Intakes Completed · 14 Partner Clinics · 62% Wait Reduction',
  },
  {
    id: 'verdantgrid',
    name: 'VerdantGrid',
    category: 'ClimateTech',
    status: 'Ongoing / Growth Phase',
    summary:
      'Peer-to-peer microgrid clean energy exchange enabling neighborhood solar & battery storage clusters to balance power loads.',
    problem:
      'Residential solar owners had no efficient way to monetize battery storage surplus, while local energy grids experienced peak-hour brownouts.',
    solution:
      'Fund The Idea connected the founder with green energy venture syndicates, IoT firmware specialists, and regulatory energy advisors.',
    workDelivered:
      'IoT gateway bridge protocol, real-time energy metering dashboard, automated micro-settlement ledger, mobile consumer trading app.',
    techStack: ['TypeScript', 'Go', 'MQTT', 'React Native', 'TimescaleDB'],
    liveUrl: 'https://verdantgrid.example.com',
    feedback:
      'The speed of matching with true climate investors was breathtaking. We closed our pre-seed round in 3 weeks and built our first pilot microgrid.',
    feedbackAuthor: 'Marcus Vance, Founder',
    metrics: '4 Microgrids Live · 3.2 GWh Traded · $180K Annualized Savings',
  },
  {
    id: 'paybridge',
    name: 'PayBridge Global',
    category: 'FinTech',
    status: 'Completed & Scaled',
    summary:
      'Automated cross-border settlement rail reducing traditional wire fees and settlement delays for international trade.',
    problem:
      'Traditional SWIFT wire delays of 4–6 business days and 4.5% foreign exchange markups were severely crippling SMB cross-border international trade.',
    solution:
      'Fund The Idea orchestrated banking integration partners, $800K syndicate seed round, and institutional banking compliance counsel.',
    workDelivered:
      'Automated FX hedging pipeline, multi-currency virtual accounts, automated invoice reconciliation, developer webhook APIs.',
    techStack: ['Rust', 'PostgreSQL', 'Vue.js', 'Docker', 'ISO 20022 API'],
    liveUrl: 'https://paybridgeglobal.example.com',
    feedback:
      'Fund The Idea opened doors to fintech banking partners that normally take years to get meetings with. A total game changer for our treasury startup.',
    feedbackAuthor: 'Tunde Adebayo, Founder',
    metrics: '$12M+ Volume Handled · 14 Currency Corridors · 8-Second Settlement',
  },
];
