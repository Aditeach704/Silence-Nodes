export type PageId =
  | 'home'
  | 'ai'
  | 'vps'
  | 'domains'
  | 'bot'
  | 'web'
  | 'games'
  | 'development'
  | 'locations'
  | 'support'
  | 'terms';

export type ProcessorId = 'epyc-7' | 'epyc-9' | 'ryzen-7' | 'xeon';

export interface ProcessorOption {
  id: ProcessorId;
  name: string;
  shortName: string;
  architecture: string;
  clockSpec: string;
  clockScore: number; // 0-100 visual meter
  storageLabel: string;
  vcpuLabel: string;
  bestFor: string;
  multiplier: number;
}

export interface LocationNode {
  id: string;
  name: string;
  regionCode: string;
  countryCode: string;
  tier: 'featured' | 'extended';
  city: string;
  baseLatencyMs: number;
  routingNote: string;
}

export interface ServiceConfig {
  id: Exclude<PageId, 'home' | 'locations' | 'support' | 'terms'>;
  kicker: string;
  title: string;
  shortLabel: string;
  headlinePrefix: string;
  headlineEmphasis: string;
  description: string;
  startingPriceUsd: string;
  billingNote: string;
  backgroundImage: string;
  backgroundAlt: string;
  outOfStock?: boolean;
  softwareLabel: string;
  softwareOptions: string[];
  allowedProcessors: ProcessorId[];
  processorPriceInr: Partial<Record<ProcessorId, number>>;
  ramOptions: number[];
  footnote: string;
  focusPriority: 'primary' | 'secondary';
}

export const INR_PER_USD = 85;

export function inrToUsd(inr: number): number {
  return inr / INR_PER_USD;
}

export function formatUsd(usd: number): string {
  return `$${usd.toFixed(2)}`;
}

export const PROCESSORS: ProcessorOption[] = [
  {
    id: 'epyc-7',
    name: 'AMD EPYC 7',
    shortName: 'EPYC 7',
    architecture: 'Zen 3 Enterprise',
    clockSpec: 'Up to 3.7 GHz · High Efficiency',
    clockScore: 68,
    storageLabel: 'NVMe SSD (Provisional)',
    vcpuLabel: '2–6 vCPU (Placeholder)',
    bestFor: 'Cost-efficient bots, web apps, staging & entry servers',
    multiplier: 1.0,
  },
  {
    id: 'epyc-9',
    name: 'AMD EPYC 9 Turin',
    shortName: 'EPYC 9 Turin',
    architecture: 'Zen 5 Data-Center',
    clockSpec: 'Up to 4.5 GHz · DDR5 Bandwidth',
    clockScore: 86,
    storageLabel: 'Gen4 Enterprise NVMe (Provisional)',
    vcpuLabel: '4–12 Dedicated vCPU (Placeholder)',
    bestFor: 'AI inference pods, production KVM VPS & high-memory workloads',
    multiplier: 1.35,
  },
  {
    id: 'ryzen-7',
    name: 'AMD Ryzen 7 7700X',
    shortName: 'Ryzen 7 7700X',
    architecture: 'Zen 4 High-Clock',
    clockSpec: 'Up to 5.4 GHz · Peak Single-Thread',
    clockScore: 98,
    storageLabel: 'Gen4 NVMe RAID (Provisional)',
    vcpuLabel: '4–8 High-Clock Cores (Placeholder)',
    bestFor: 'Business-critical compute, low-latency APIs & modded game ticks',
    multiplier: 1.6,
  },
  {
    id: 'xeon',
    name: 'Intel Xeon Platinum',
    shortName: 'Xeon Platinum',
    architecture: 'Enterprise Multi-Core',
    clockSpec: 'Up to 4.0 GHz · AVX-512 Ready',
    clockScore: 78,
    storageLabel: 'Enterprise NVMe (Provisional)',
    vcpuLabel: '4–8 Balanced vCPU (Placeholder)',
    bestFor: 'Steady enterprise containers, web clusters & AI pipelines',
    multiplier: 1.2,
  },
];

export const LOCATIONS: LocationNode[] = [
  {
    id: 'in',
    name: 'India',
    regionCode: 'AP-SOUTH-1',
    countryCode: 'IN',
    tier: 'featured',
    city: 'Mumbai / Delhi NCR',
    baseLatencyMs: 14,
    routingNote: 'Direct domestic peering across major Indian ISPs',
  },
  {
    id: 'sg',
    name: 'Singapore',
    regionCode: 'AP-SE-1',
    countryCode: 'SG',
    tier: 'featured',
    city: 'Singapore',
    baseLatencyMs: 28,
    routingNote: 'Primary Southeast Asia subsea cable crossroads',
  },
  {
    id: 'jp',
    name: 'Japan',
    regionCode: 'AP-NE-1',
    countryCode: 'JP',
    tier: 'featured',
    city: 'Tokyo',
    baseLatencyMs: 56,
    routingNote: 'Low-jitter trans-Pacific and East Asia transit',
  },
  {
    id: 'kr',
    name: 'South Korea',
    regionCode: 'AP-NE-2',
    countryCode: 'KR',
    tier: 'featured',
    city: 'Seoul',
    baseLatencyMs: 62,
    routingNote: 'High-capacity AI & edge compute routing',
  },
  {
    id: 'hk',
    name: 'Hong Kong',
    regionCode: 'AP-EAST-1',
    countryCode: 'HK',
    tier: 'featured',
    city: 'Hong Kong',
    baseLatencyMs: 44,
    routingNote: 'East Asia regional interconnection hub',
  },
  { id: 'tw', name: 'Taiwan', regionCode: 'AP-TW-1', countryCode: 'TW', tier: 'extended', city: 'Taipei', baseLatencyMs: 52, routingNote: 'East Asia regional PoP' },
  { id: 'id', name: 'Indonesia', regionCode: 'AP-ID-1', countryCode: 'ID', tier: 'extended', city: 'Jakarta', baseLatencyMs: 39, routingNote: 'Archipelago compute & web node' },
  { id: 'my', name: 'Malaysia', regionCode: 'AP-MY-1', countryCode: 'MY', tier: 'extended', city: 'Kuala Lumpur', baseLatencyMs: 31, routingNote: 'Peninsula low-latency peering' },
  { id: 'th', name: 'Thailand', regionCode: 'AP-TH-1', countryCode: 'TH', tier: 'extended', city: 'Bangkok', baseLatencyMs: 37, routingNote: 'Mainland Southeast Asia transit' },
  { id: 'vn', name: 'Vietnam', regionCode: 'AP-VN-1', countryCode: 'VN', tier: 'extended', city: 'Ho Chi Minh City', baseLatencyMs: 41, routingNote: 'Regional coastal fiber node' },
  { id: 'ph', name: 'Philippines', regionCode: 'AP-PH-1', countryCode: 'PH', tier: 'extended', city: 'Manila', baseLatencyMs: 48, routingNote: 'Island community compute hub' },
  { id: 'ae', name: 'UAE', regionCode: 'ME-AE-1', countryCode: 'AE', tier: 'extended', city: 'Dubai', baseLatencyMs: 36, routingNote: 'Middle East primary gateway' },
  { id: 'sa', name: 'Saudi Arabia', regionCode: 'ME-SA-1', countryCode: 'SA', tier: 'extended', city: 'Riyadh', baseLatencyMs: 46, routingNote: 'Gulf regional compute PoP' },
  { id: 'bh', name: 'Bahrain', regionCode: 'ME-BH-1', countryCode: 'BH', tier: 'extended', city: 'Manama', baseLatencyMs: 42, routingNote: 'GCC low-latency node' },
  { id: 'qa', name: 'Qatar', regionCode: 'ME-QA-1', countryCode: 'QA', tier: 'extended', city: 'Doha', baseLatencyMs: 43, routingNote: 'Gulf fiber interconnect' },
  { id: 'tr', name: 'Turkey', regionCode: 'EU-TR-1', countryCode: 'TR', tier: 'extended', city: 'Istanbul', baseLatencyMs: 74, routingNote: 'Eurasia bridge routing' },
  { id: 'pk', name: 'Pakistan', regionCode: 'AP-PK-1', countryCode: 'PK', tier: 'extended', city: 'Karachi', baseLatencyMs: 34, routingNote: 'Subcontinent west coastal link' },
  { id: 'bd', name: 'Bangladesh', regionCode: 'AP-BD-1', countryCode: 'BD', tier: 'extended', city: 'Dhaka', baseLatencyMs: 26, routingNote: 'Bay of Bengal regional node' },
  { id: 'lk', name: 'Sri Lanka', regionCode: 'AP-LK-1', countryCode: 'LK', tier: 'extended', city: 'Colombo', baseLatencyMs: 24, routingNote: 'Indian Ocean subsea junction' },
  { id: 'np', name: 'Nepal', regionCode: 'AP-NP-1', countryCode: 'NP', tier: 'extended', city: 'Kathmandu', baseLatencyMs: 29, routingNote: 'Himalayan regional PoP' },
];

export const SERVICES: Record<ServiceConfig['id'], ServiceConfig> = {
  ai: {
    id: 'ai',
    kicker: 'Flagship · AI Infrastructure',
    title: 'AI Server Hosting',
    shortLabel: 'AI Server',
    headlinePrefix: 'Dedicated AI compute',
    headlineEmphasis: 'built with SilenceNodes.',
    description:
      'High-bandwidth memory nodes engineered for Ollama, vLLM inference servers, vector databases, ComfyUI pipelines, and autonomous agent backends.',
    startingPriceUsd: 'From $2.94*',
    billingNote: 'Provisional conversion (₹250 / ₹85 = $2.94)',
    backgroundImage: '/src/assets/images/bg_ai_server_1796125062523.jpg',
    backgroundAlt: 'High-density liquid-cooled AI compute racks illuminated in cobalt blue',
    softwareLabel: 'AI Runtime Stack',
    softwareOptions: [
      'Ollama + OpenWebUI',
      'vLLM Inference Server',
      'PyTorch + JupyterLab',
      'ComfyUI Studio',
      'FastAPI + Qdrant Vector',
    ],
    allowedProcessors: ['epyc-9', 'ryzen-7', 'xeon', 'epyc-7'],
    processorPriceInr: {
      'epyc-7': 250,
      xeon: 280,
      'epyc-9': 320,
      'ryzen-7': 350,
    },
    ramOptions: [4, 8, 12, 16, 24, 32],
    footnote:
      '*USD figures convert supplied INR catalogue rates at ₹85 = $1. Final billing cadence and accelerator specs will be confirmed prior to 4 April 2027.',
    focusPriority: 'primary',
  },
  vps: {
    id: 'vps',
    kicker: 'Flagship · Virtual Private Servers',
    title: 'VPS Hosting',
    shortLabel: 'VPS',
    headlinePrefix: 'Your server. Full root.',
    headlineEmphasis: 'powered by SilenceNodes.',
    description:
      'Isolated KVM virtualization powered by AMD EPYC 9 Turin, AMD Ryzen 7 7700X, AMD EPYC 7, or Intel Xeon Platinum across 20 regional PoPs.',
    startingPriceUsd: 'Out of Stock',
    billingNote: 'Pre-launch catalogue waitlist open',
    backgroundImage: '/src/assets/images/bg_vps_server_1796125063817.jpg',
    backgroundAlt: 'Brushed aluminum cloud server blades with sapphire illumination',
    outOfStock: true,
    softwareLabel: 'Operating System',
    softwareOptions: [
      'Ubuntu 24.04 LTS',
      'Debian 12 Bookworm',
      'AlmaLinux 9',
      'Rocky Linux 9',
      'Docker Pre-installed',
    ],
    allowedProcessors: ['epyc-9', 'ryzen-7', 'xeon', 'epyc-7'],
    processorPriceInr: {
      'epyc-7': 110,
      xeon: 140,
      'epyc-9': 180,
      'ryzen-7': 210,
    },
    ramOptions: [4, 8, 16, 24, 32],
    footnote:
      'VPS plans are currently marked out of stock in the pre-launch catalogue. Select your preferred processor and reserve priority launch access ahead of 4 April 2027.',
    focusPriority: 'primary',
  },
  domains: {
    id: 'domains',
    kicker: 'Flagship · Domain Registration',
    title: 'Domains & Anycast DNS',
    shortLabel: 'Domains',
    headlinePrefix: 'Claim your digital identity',
    headlineEmphasis: 'with SilenceNodes.',
    description:
      'Annual domain registration with WHOIS privacy, DNSSEC, and instant Anycast edge DNS routing for web apps, AI endpoints, and game networks.',
    startingPriceUsd: 'From $3.49/yr*',
    billingNote: 'Annual provisional TLD pricing',
    backgroundImage: '/src/assets/images/bg_domains_network_1796125063241.jpg',
    backgroundAlt: 'Optical glass prism network nodes refracting cobalt light beams',
    softwareLabel: 'DNS Routing Preset',
    softwareOptions: [
      'SilenceNodes Anycast DNS',
      'AI API Endpoint Subdomain',
      'Web App CNAME / ALIAS',
      'Minecraft SRV Record Preset',
    ],
    allowedProcessors: ['epyc-9', 'xeon'],
    processorPriceInr: {
      'epyc-9': 425,
      xeon: 425,
    },
    ramOptions: [1],
    footnote:
      'Domain registrations are subject to registry availability and registrar terms. Explore annual TLD rates above.',
    focusPriority: 'primary',
  },
  bot: {
    id: 'bot',
    kicker: 'Flagship · Bot Infrastructure',
    title: 'Bot Hosting',
    shortLabel: 'Bot Hosting',
    headlinePrefix: 'Keep your bots online 24/7',
    headlineEmphasis: 'with SilenceNodes.',
    description:
      'Always-on runtime containers tuned for Discord, Telegram, AI chat agents, and automation pipelines in Node.js, Python, Rust, or Go.',
    startingPriceUsd: 'From $0.18*',
    billingNote: 'Provisional conversion (₹15 / ₹85 = $0.18)',
    backgroundImage: '/src/assets/images/bg_bot_hosting_1796125064195.jpg',
    backgroundAlt: 'Precision micro-compute cluster with cobalt blue optical fiber patch cables',
    softwareLabel: 'Bot Runtime',
    softwareOptions: [
      'Node.js 22 (Discord.js)',
      'Python 3.12 (discord.py / Pycord)',
      'TypeScript (Bun / Deno)',
      'Rust (Serenity)',
      'Go (DiscordGo)',
    ],
    allowedProcessors: ['epyc-7', 'epyc-9', 'ryzen-7', 'xeon'],
    processorPriceInr: {
      'epyc-7': 15,
      xeon: 24,
      'epyc-9': 32,
      'ryzen-7': 40,
    },
    ramOptions: [1, 2, 4, 8, 16, 32],
    footnote:
      '*USD figures convert supplied INR catalogue rates at ₹85 = $1. Billing periods for per-GB hosting rates will be confirmed before launch.',
    focusPriority: 'primary',
  },
  web: {
    id: 'web',
    kicker: 'Web Infrastructure',
    title: 'Web Hosting',
    shortLabel: 'Web',
    headlinePrefix: 'Deploy fast web apps',
    headlineEmphasis: 'with SilenceNodes.',
    description:
      'NVMe web containers for Next.js, Vite, Node.js APIs, PHP/Laravel, and WordPress sites with automatic TLS.',
    startingPriceUsd: 'From $0.59*',
    billingNote: 'Provisional conversion (₹50 / ₹85 = $0.59)',
    backgroundImage: '/src/assets/images/bg_web_hosting_1796125064931.jpg',
    backgroundAlt: 'Glass-walled cloud engineering operations center illuminated in cool blue at twilight',
    softwareLabel: 'Application Stack',
    softwareOptions: [
      'Static / Vite / Next.js',
      'Node.js + Express',
      'PHP 8.3 / Laravel',
      'Managed WordPress',
      'Python Django / Flask',
    ],
    allowedProcessors: ['epyc-7', 'epyc-9', 'ryzen-7', 'xeon'],
    processorPriceInr: {
      'epyc-7': 50,
      xeon: 65,
      'epyc-9': 80,
      'ryzen-7': 95,
    },
    ramOptions: [1, 2, 4, 8, 16, 32],
    footnote:
      '*USD figures convert supplied INR catalogue rates at ₹85 = $1. Final bandwidth quotas will be confirmed prior to 4 April 2027.',
    focusPriority: 'secondary',
  },
  games: {
    id: 'games',
    kicker: 'Game Servers · Processor Direct',
    title: 'Game & Minecraft Hosting',
    shortLabel: 'Games',
    headlinePrefix: 'Select your processor',
    headlineEmphasis: 'and launch fast.',
    description:
      'Choose directly between AMD EPYC 7, AMD EPYC 9 Turin, or AMD Ryzen 7 7700X compute for Minecraft and multiplayer servers up to 32 GB RAM.',
    startingPriceUsd: 'From $0.59*',
    billingNote: 'Direct processor pricing (₹85 = $1)',
    backgroundImage: '/src/assets/images/bg_game_hosting_1796125065685.jpg',
    backgroundAlt: 'Liquid-cooled high-frequency compute nodes glowing in deep cobalt blue',
    softwareLabel: 'Server Software / Game',
    softwareOptions: [
      'Minecraft · Paper / Purpur',
      'Minecraft · Fabric / Forge',
      'Minecraft · Velocity Proxy',
      'Palworld Dedicated',
      'Rust Oxide / Carbon',
      'Counter-Strike 2',
    ],
    allowedProcessors: ['epyc-7', 'epyc-9', 'ryzen-7'],
    processorPriceInr: {
      'epyc-7': 50,
      'epyc-9': 85,
      'ryzen-7': 120,
    },
    ramOptions: [2, 4, 8, 12, 16, 24, 32],
    footnote:
      '*Game compute is selected directly by processor: AMD EPYC 7, AMD EPYC 9 Turin, or AMD Ryzen 7 7700X. USD figures convert INR at ₹85 = $1.',
    focusPriority: 'secondary',
  },
  development: {
    id: 'development',
    kicker: 'Custom Engineering',
    title: 'Development Services',
    shortLabel: 'Development',
    headlinePrefix: 'Turn ideas into products',
    headlineEmphasis: 'with SilenceNodes.',
    description:
      'Bespoke AI automation workflows, Discord bots, full-stack web apps, and custom server tooling built to milestone specs.',
    startingPriceUsd: 'Custom Quote',
    billingNote: 'Scoped by deliverable',
    backgroundImage: '/src/assets/images/bg_web_hosting_1796125064931.jpg',
    backgroundAlt: 'Cloud engineering center at twilight in cool blue architectural lighting',
    softwareLabel: 'Project Discipline',
    softwareOptions: [
      'AI Workflow / Agent Integration',
      'Custom Discord / Telegram Bot',
      'Full-Stack Web Application',
      'VPS & Infrastructure Migration',
      'Minecraft Plugin / Setup',
    ],
    allowedProcessors: ['epyc-9', 'ryzen-7', 'xeon'],
    processorPriceInr: {
      xeon: 1700,
      'epyc-9': 2550,
      'ryzen-7': 4250,
    },
    ramOptions: [1, 2, 4],
    footnote:
      'Development estimates are provisional scopes. Submit a brief through the configurator or Support page for a tailored milestone breakdown.',
    focusPriority: 'secondary',
  },
};

export const DOMAIN_TLDS = [
  { tld: '.com', registerUsd: '$11.49', renewUsd: '$12.99', category: 'Commercial' },
  { tld: '.net', registerUsd: '$12.99', renewUsd: '$13.99', category: 'Network' },
  { tld: '.org', registerUsd: '$10.99', renewUsd: '$12.49', category: 'Organization' },
  { tld: '.io', registerUsd: '$36.00', renewUsd: '$39.00', category: 'Tech & SaaS' },
  { tld: '.dev', registerUsd: '$14.50', renewUsd: '$15.50', category: 'Developers' },
  { tld: '.ai', registerUsd: '$69.00', renewUsd: '$74.00', category: 'AI Projects' },
  { tld: '.gg', registerUsd: '$44.00', renewUsd: '$48.00', category: 'Gaming & Esports' },
  { tld: '.xyz', registerUsd: '$3.49', renewUsd: '$11.99', category: 'Modern Web' },
  { tld: '.in', registerUsd: '$7.99', renewUsd: '$8.99', category: 'India Regional' },
];

export const TERMS_SECTIONS = [
  {
    id: 'payments',
    title: '01. Payments & Renewals',
    body: 'Payments are due before activation unless otherwise agreed in writing. Customers are responsible for renewing active services before the billing expiry date to prevent automated suspension or resource reclamation.',
  },
  {
    id: 'acceptable-use',
    title: '02. Acceptable Use Policy',
    body: 'Scamming, phishing, malware distribution, unsolicited spam, DDoS attacks, unauthorized access attempts, and illegal activity are strictly prohibited across all SilenceNodes compute, web, and network endpoints.',
  },
  {
    id: 'responsibilities',
    title: '03. Customer Responsibilities',
    body: 'Customers are solely responsible for hosted files, server configurations, custom bots, third-party plugins, API credentials, and compliance with relevant game publisher EULAs and platform rules.',
  },
  {
    id: 'data-security',
    title: '04. Data & Security',
    body: 'Always maintain independent off-site backups and protect your account credentials. While SilenceNodes implements redundant hardware practices, continuous uninterrupted uptime or recovery of customer data is not guaranteed.',
  },
  {
    id: 'suspension',
    title: '05. Service Suspension',
    body: 'Services may be suspended or terminated without prior notice in cases of active abuse, security risks to shared infrastructure, policy violations, or overdue unpaid invoices.',
  },
  {
    id: 'domains-liability',
    title: '06. Domains, Liability & Updates',
    body: 'Domain registrations are subject to registry availability and ICANN/registrar rules. Liability is limited to the maximum extent permitted by applicable law. Policies may be updated with notice on the official website.',
  },
  {
    id: 'refunds',
    title: '07. Refunds',
    body: 'Refund requests are reviewed case-by-case according to the applicable policy, service provisioning conditions, and governing law. Contact official SilenceNodes support for billing inquiries.',
  },
];
