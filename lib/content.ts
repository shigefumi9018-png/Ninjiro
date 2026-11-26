export const company = {
  name: 'Hoshimi',
  kanji: '星見',
  tagline: 'AI for everyone. Everywhere. For everything. Born in Tokyo.',
  vision:
    'A world where AI is used everywhere — where every person has AI by their side, gets real help from it every day, and where AI can take on any task so people are free to focus on what matters to them.',
  goal:
    'Expand our business to every corner of the world and grow into one of the top-class AI companies on the planet.',
  founded: 2026,
  city: 'Tokyo',
  email: 'hello@hoshimi.ai',
  careersEmail: 'careers@hoshimi.ai',
  phone: '+81 3-6457-2918',
  phoneHref: '+81364572918',
  address: 'Shibuya-ku, Tokyo 150-0002, Japan',
};

/** Hiring manager booking link (Calendly). */
export const hiringCallUrl = 'https://calendly.com/danielkenji53/30min';

export const nav = [
  { id: 'about', label: 'About' },
  { id: 'platform', label: 'Platform' },
  { id: 'work', label: 'Work' },
  { id: 'global', label: 'Global' },
  { id: 'team', label: 'Team' },
  { id: 'careers', label: 'Careers' },
  { id: 'contact', label: 'Contact' },
];

export const stats = [
  { value: 2026, suffix: '', decimals: 0, label: 'Founded in Tokyo, Japan' },
  { value: 90, suffix: '+', label: 'Languages our AI understands' },
  { value: 120, suffix: '+', label: 'Countries on our expansion roadmap' },
  { value: 24, suffix: '/7', label: 'AI that works for you, every hour' },
];

export const pillars = [
  {
    tag: '01 — Vision',
    title: 'AI for every human',
    text: 'Everyone, everywhere, uses AI and gets help from it. No expertise needed, no barriers, no one left behind.',
    color: 'pink',
  },
  {
    tag: '02 — Mission',
    title: 'AI that handles everything',
    text: 'We build AI that can take care of work end to end, from writing and research to running operations, so people get their time back.',
    color: 'violet',
  },
  {
    tag: '03 — Goal',
    title: 'Top-class, worldwide',
    text: 'From Tokyo to every market on Earth: grow into one of the world’s top-class AI companies, trusted by billions.',
    color: 'cyan',
  },
];

export const values = [
  { title: 'Human first', text: 'AI works for people. Every product decision starts with a real human need.' },
  { title: 'Radically accessible', text: 'Affordable, multilingual, and simple enough for anyone to use on day one.' },
  { title: 'Monozukuri craftsmanship', text: 'Japanese attention to detail, quality and safety in every line of code.' },
  { title: 'Think planet-scale', text: 'We design for billions of users across every language, culture and device.' },
];

export const products = [
  {
    name: 'Hoshimi Assist',
    kind: 'Personal AI',
    text: 'A personal assistant in 90+ languages that writes, plans, learns and gets things done for you, on any device.',
    icon: 'spark',
    grad: 'g-pink',
  },
  {
    name: 'Hoshimi Agents',
    kind: 'Autonomous work',
    text: 'Autonomous AI agents that run whole workflows end to end: support, sales ops, finance and back-office.',
    icon: 'agent',
    grad: 'g-violet',
  },
  {
    name: 'Hoshimi Vision',
    kind: 'Computer vision',
    text: 'See and understand the physical world: inspection, medical imaging, retail analytics and smart cities.',
    icon: 'eye',
    grad: 'g-cyan',
  },
  {
    name: 'Hoshimi Voice',
    kind: 'Speech AI',
    text: 'Natural, real-time voice AI for call centers, cars and homes, with human-like conversations in any accent.',
    icon: 'wave',
    grad: 'g-orange',
  },
  {
    name: 'Hoshimi Studio',
    kind: 'Build & fine-tune',
    text: 'Train, fine-tune and deploy custom models on your own data, without code and with enterprise guardrails.',
    icon: 'cube',
    grad: 'g-lime',
  },
  {
    name: 'Hoshimi Edge',
    kind: 'On-device AI',
    text: 'Compact models that run offline on phones, sensors and machines, bringing AI to places without internet.',
    icon: 'chip',
    grad: 'g-sunset',
  },
];

export const process = [
  { step: '01', title: 'Discover', text: 'We map your people, processes and data to find where AI creates the most value.' },
  { step: '02', title: 'Design', text: 'Our team designs AI agents and experiences tailored to your goals and your users.' },
  { step: '03', title: 'Deploy', text: 'Launch in weeks, not years, on secure cloud, on-premise or right at the edge.' },
  { step: '04', title: 'Scale', text: 'Expand across teams and countries as AI keeps learning and improving every day.' },
];

export const work = [
  {
    title: 'MedFlow',
    sector: 'Healthcare',
    result: '63% faster diagnosis',
    text: 'AI triage and imaging support for partner hospitals across Japan and Southeast Asia.',
    img: '/images/work-health.svg',
  },
  {
    title: 'LedgerMind',
    sector: 'Finance',
    result: '$1.2B fraud blocked',
    text: 'Real-time risk agents protecting millions of bank customers.',
    img: '/images/work-finance.svg',
  },
  {
    title: 'TutorVerse',
    sector: 'Education',
    result: '9M students tutored',
    text: 'A free personal AI tutor in 42 languages for students everywhere.',
    img: '/images/work-education.svg',
  },
  {
    title: 'GreenYield',
    sector: 'Agriculture',
    result: '+28% crop yield',
    text: 'Satellite and Edge AI helping smallholder farmers plan every season.',
    img: '/images/work-agri.svg',
  },
  {
    title: 'RouteGenius',
    sector: 'Logistics',
    result: '41% lower fuel costs',
    text: 'Autonomous planning agents for fleets moving millions of parcels a day.',
    img: '/images/work-logistics.svg',
  },
  {
    title: 'CityPulse',
    sector: 'Public sector',
    result: '2.3× faster services',
    text: 'AI citizen assistants running permits, benefits and support for smart cities.',
    img: '/images/work-city.svg',
  },
];

/** Tokyo HQ plus the hubs on our expansion roadmap. */
export const hubs = [
  { name: 'Tokyo', lon: 139.7, lat: 35.7, hq: true },
  { name: 'Seoul', lon: 127, lat: 37.5 },
  { name: 'Shanghai', lon: 121.5, lat: 31.2 },
  { name: 'Singapore', lon: 103.8, lat: 1.35 },
  { name: 'Bangalore', lon: 77.6, lat: 13 },
  { name: 'Dubai', lon: 55.3, lat: 25.2 },
  { name: 'Nairobi', lon: 36.8, lat: -1.3 },
  { name: 'Lagos', lon: 3.4, lat: 6.5 },
  { name: 'Berlin', lon: 13.4, lat: 52.5 },
  { name: 'London', lon: -0.1, lat: 51.5 },
  { name: 'New York', lon: -74, lat: 40.7 },
  { name: 'San Francisco', lon: -122.4, lat: 37.8 },
  { name: 'São Paulo', lon: -46.6, lat: -23.5 },
  { name: 'Sydney', lon: 151.2, lat: -33.9 },
];

export const roadmap = [
  { year: '2026', title: 'Founded in Tokyo', text: 'Hoshimi is born in Shibuya with one mission: AI for every person on Earth.', now: true },
  { year: '2027', title: 'Launch across Japan', text: 'Hoshimi Assist and Agents go live for people and businesses nationwide.' },
  { year: '2028', title: 'Asia-Pacific', text: 'Hubs open in Seoul, Singapore, Bangalore and Sydney.' },
  { year: '2029', title: '50+ countries', text: 'Expansion into Europe, the Middle East, Africa and the Americas.' },
  { year: '2030', title: '1 billion people', text: 'AI in the hands of one billion people, in their own language.' },
  { year: '2032', title: 'Top-class global AI company', text: 'A world leader in AI, with a presence in every country on the planet.' },
];

export const team = [
  { name: 'Haruto Takahashi', role: 'Co-founder & CEO', bio: 'Former AI research lead. Believes AI should be as universal as electricity.', grad: 'g-pink' },
  { name: 'Yuki Nakamura', role: 'Co-founder & CTO', bio: 'Built planet-scale infrastructure serving billions of requests a day.', grad: 'g-violet' },
  { name: 'Dr. Mei Tanaka', role: 'Chief Scientist', bio: 'Pioneer in multilingual foundation models and efficient learning.', grad: 'g-cyan' },
  { name: 'Ren Kobayashi', role: 'Chief Product Officer', bio: 'Turns cutting-edge research into products people love daily.', grad: 'g-orange' },
  { name: 'Sakura Watanabe', role: 'Head of Design', bio: 'Crafts AI experiences that feel simple, human and delightful.', grad: 'g-lime' },
  { name: 'Kenji Yamamoto', role: 'VP, Global Expansion', bio: 'Has launched products across Asia, Europe and the Americas.', grad: 'g-sunset' },
  { name: 'Aoi Suzuki', role: 'Head of AI Safety', bio: 'Leads our responsible AI, alignment and trust programs.', grad: 'g-violet' },
  { name: 'Daichi Ito', role: 'Head of Partnerships', bio: 'Connects Hoshimi with governments, enterprises and global partners.', grad: 'g-pink' },
  {
    name: 'Akira Sato',
    role: 'Hiring Manager',
    bio: 'Your first point of contact. Book a 30-minute call to talk about roles, culture and growth at Hoshimi.',
    grad: 'g-cyan',
    hiring: true,
  },
];

export const testimonials = [
  {
    quote: 'Hoshimi agents now resolve most of our customer requests instantly, in dozens of languages. Our team finally works on what matters.',
    name: 'Priya Raman',
    role: 'COO, NovaRetail Group',
  },
  {
    quote: 'We went from pilot to rollout in eleven weeks. It is the most capable AI partner we have ever worked with.',
    name: 'Thomas Becker',
    role: 'Chief Digital Officer, Helix Bank',
  },
  {
    quote: 'Every student in our district now has a personal tutor. The results, and the smiles, speak for themselves.',
    name: 'Amara Nwosu',
    role: 'Director, BrightPath Schools',
  },
];

export const perks = [
  'Hybrid in Tokyo or remote worldwide',
  'Top-of-market salary & stock options',
  'Unlimited AI compute for side projects',
  'Visa & relocation support to Japan',
  '¥600k yearly learning budget',
  'Full health, family & wellness cover',
];

export const roles = [
  { title: 'Founding ML Research Scientist', team: 'Research', place: 'Tokyo / Remote' },
  { title: 'Founding Software Engineer, Agents', team: 'Engineering', place: 'Tokyo / Remote' },
  { title: 'Product Designer, AI Experiences', team: 'Design', place: 'Tokyo' },
  { title: 'Global Expansion Lead', team: 'Business', place: 'Tokyo · Singapore' },
  { title: 'AI Safety Engineer', team: 'Trust & Safety', place: 'Tokyo / Remote' },
];

export const faqs = [
  {
    q: 'Who can use Hoshimi?',
    a: 'Everyone. Hoshimi Assist will have a free plan for individuals, and our platform scales from startups to governments. It works in 90+ languages and on any device.',
  },
  {
    q: 'Can AI really handle my whole workflow?',
    a: 'In many cases, yes. Hoshimi Agents can plan, act across your tools and report back. You stay in control with approvals, guardrails and full audit logs.',
  },
  {
    q: 'How do you keep my data safe?',
    a: 'Your data is encrypted, never used to train shared models without consent, and can be hosted in-region. Security and privacy are built in from day one.',
  },
  {
    q: 'Do you operate in my country?',
    a: 'We start in Japan and are expanding across Asia and the world quickly. Contact us and our team will help you get early access.',
  },
  {
    q: 'How can I join the team?',
    a: 'Book a 30-minute call directly with our hiring manager, Akira Sato, using the “Book a call” button. No cover letter needed.',
  },
];

export const offices = [{ city: 'Tokyo', note: 'Global HQ', addr: company.address }];
