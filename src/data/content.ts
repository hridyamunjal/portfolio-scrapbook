// ---------------------------------------------------------------------------
// Every piece of copy on the site lives here. Components only render it.
// Source of truth: the existing portfolio's content model (../Portfolio),
// reshaped for the scrapbook layout (metrics pulled out for receipts/notes).
// ---------------------------------------------------------------------------

export const PROFILE = {
  name: 'Hridya Munjal',
  firstName: 'Hridya',
  role: 'Data Scientist × Quant',
  location: 'Goa, India',
  timezone: 'Asia/Kolkata',
  tzLabel: 'IST +5:30',
  currently: 'PGDM (Big Data Analytics) at Goa Institute of Management',
  heroLead: 'I make messy data',
  heroWords: ['behave.', 'talk.', 'pay off.'],
  blurb:
    "I build things at the point where data, risk, and code meet — pricing models, transaction-risk pipelines, and the occasional retrieval system that shouldn't work as well as it does.",
  bio: [
    "I'm a computer-science engineer (AI & ML, SRM) who wandered into finance through the side door — an IIM Ahmedabad programme in quantitative finance and risk — and never really left.",
    'Most of my best work happens in the gap between a model that is correct and a model that people actually trust: cross-validating two engines to twelve significant figures, or cutting a 10-second response to 3 ms because an event loop was quietly starving.',
    'Off the clock: AFCAT AIR 45, too many hackathons, and an unreasonable fondness for tridiagonal solvers.',
  ],
  email: 'hridyamunjal@gmail.com',
  linkedin: 'https://www.linkedin.com/in/hridyamunjal',
  github: 'https://github.com/hridyamunjal',
  resumeHref: `${import.meta.env.BASE_URL}resume.pdf`,
  siteUrl: 'https://hridyamunjal.github.io/portfolio-scrapbook',
} as const

export const GREETINGS = [
  { lang: 'English', text: 'Hello' },
  { lang: 'Hindi', text: 'नमस्ते' },
  { lang: 'German', text: 'Hallo' },
] as const

export const NAV = [
  { label: 'about', href: '#about', scribble: 'circle' },
  { label: 'work', href: '#work', scribble: 'underline' },
  { label: 'résumé', href: `${import.meta.env.BASE_URL}resume.pdf`, scribble: 'zigzag', external: true },
  { label: 'connect', href: '#connect', scribble: 'box' },
] as const

export type Scribble = (typeof NAV)[number]['scribble']

export const MANIFESTO = [
  { text: 'Check the assumptions before the answer.', paper: 'ruled', font: 'hand' },
  { text: 'A model nobody trusts is a very expensive opinion.', paper: 'graph', font: 'mono' },
  { text: 'Ship it, then measure it.', paper: 'kraft', font: 'serif' },
] as const

export type NotePaper = (typeof MANIFESTO)[number]['paper']

/** Small evidence cards that drift past the manifesto notes. */
export const SNIPPETS = [
  { value: '12 s.f.', label: 'Python ↔ TypeScript PDE engines agree', tone: 'paper' },
  { value: '10s → 3ms', label: 'GeoGPT-RAG response after an event-loop fix', tone: 'ink' },
  { value: '−42%', label: 'median listing query time, IndiaMART', tone: 'mat' },
  { value: '80%', label: 'multimodal accuracy, up from 65%', tone: 'paper' },
  { value: '2.4L / mo', label: 'escrow transactions scored for risk', tone: 'mat' },
  { value: 'AIR 45', label: 'AFCAT merit list, 2025', tone: 'ink' },
  { value: 'O(n)', label: 'Thomas solver replacing O(n³) LU', tone: 'paper' },
  { value: '40%', label: 'support tickets automated by an LLM', tone: 'mat' },
] as const

export type SnippetTone = (typeof SNIPPETS)[number]['tone']

export type VizKind = 'pde' | 'agents' | 'fusion' | 'rag' | 'site'

export type Project = {
  slug: string
  title: string
  tag: string
  period: string
  summary: string
  bullets: string[]
  stack: string[]
  viz: VizKind
  href?: string
}

export const PROJECTS: Project[] = [
  {
    slug: 'pde-option-pricing',
    title: 'PDE Option Pricing Lab',
    tag: 'Quant Finance',
    period: 'IIM Ahmedabad Capstone',
    summary:
      'Three finite-difference schemes for the Black-Scholes PDE, implemented twice — once in Python, once in TypeScript — and cross-checked against each other.',
    bullets: [
      'Implemented 3 finite-difference schemes for the Black-Scholes PDE in both Python and TypeScript',
      'Cross-validated 22/22 parameter-sweep cases across both engines, agreeing to 12 significant figures',
      'Replaced O(n³) LU factorisation with an O(n) Thomas tridiagonal solver, cutting re-solve to 3–8 ms',
      'Wrote 52 pytest and 16 end-to-end cases over 2 viewports, gated by a 5-stage CI pipeline on deploy',
    ],
    stack: ['Python', 'TypeScript', 'NumPy', 'pytest', 'CI/CD'],
    viz: 'pde',
  },
  {
    slug: 'multi-agent-orchestrator',
    title: 'Multi-Agent Orchestrator',
    tag: 'Agentic Systems',
    period: 'Logistics System',
    summary:
      'A 4-agent Pydantic AI orchestrator that automates inventory, quoting, and order fulfilment end to end over a typed tool layer.',
    bullets: [
      'Engineered a 4-agent Pydantic AI orchestrator automating inventory, quoting and order fulfilment',
      'Routed every request through 8 structured tools with typed outputs over a 4-table SQLite ledger',
      'Modelled bulk-discount pricing, scoring every request on live cash balance and inventory position',
      'Canonicalised free-text SKUs via fuzzy matching and triggered threshold-based restock purchases',
    ],
    stack: ['Python', 'Pydantic AI', 'SQLite', 'LLM tool-calling'],
    viz: 'agents',
  },
  {
    slug: 'multimodal-behaviour-id',
    title: 'Multi-Modal Behaviour Identification',
    tag: 'Research · Published',
    period: 'ETESM IEEE Conference, 2025',
    summary:
      'Fused text and image embeddings to identify behaviour classes with no existing labelled dataset — built one, then beat the single-modality baseline by 15 points.',
    bullets: [
      'Fused BERT text and VGG16 image embeddings, lifting accuracy to 80% from 65% text-only baseline',
      'Hand-labelled 100 Flickr30k image-caption pairs into 6 behaviour classes where no dataset existed',
      'Benchmarked early against parallel fusion (80% vs 75%); published at ETESM IEEE Conference, 2025',
    ],
    stack: ['BERT', 'VGG16', 'PyTorch', 'Multimodal fusion'],
    viz: 'fusion',
  },
  {
    slug: 'geogpt-rag',
    title: 'GeoGPT-RAG',
    tag: 'Retrieval Systems',
    period: 'Geospatial Retrieval Assistant',
    summary:
      'A two-stage retrieval pipeline over an 18-endpoint FastAPI service — HNSW recall into a cross-encoder rerank — with the debugging story to match.',
    bullets: [
      'Designed two-stage retrieval: top-128 HNSW recall, cross-encoder rerank to top 3 chunks per query',
      'Built an 18-endpoint FastAPI service over separate embedding and reranking model microservices',
      'Diagnosed event-loop starvation and a vector-collection drop, cutting response from 10s to 3ms',
      'Guarded 4 production fixes with 51 pytest cases spanning config, retrieval and device resolution',
    ],
    stack: ['FastAPI', 'HNSW', 'Cross-encoder rerank', 'pytest'],
    viz: 'rag',
  },
  {
    slug: 'this-site',
    title: 'This Scrapbook',
    tag: 'You are here',
    period: '2026 · v3',
    summary:
      'A hand-made, draggable, scroll-choreographed portfolio — every chart on it is drawn in code from the numbers in the projects themselves.',
    bullets: [
      'Reverse-engineered a scrapbook design system (desk, paper stocks, one red-pen ink) and rebuilt it in React',
      'Scroll-linked manifesto, a draggable cutting mat, a pull-out polaroid, and a checklist that sketches itself',
      'All copy lives in one typed content file; every visual is SVG generated from data, no stock screenshots',
    ],
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Framer Motion'],
    viz: 'site',
    href: 'https://github.com/hridyamunjal/portfolio-scrapbook',
  },
]

export type ReceiptLine = { item: string; value: string }

export type ExperienceItem = {
  company: string
  role: string
  period: string
  team: string
  txn: string
  lines: ReceiptLine[]
  total: ReceiptLine
}

export const EXPERIENCE: ExperienceItem[] = [
  {
    company: 'IndiaMART InterMESH',
    role: 'Summer Intern',
    period: "Jul '24 – Sep '24",
    team: 'Marketplace Data & Discovery',
    txn: 'IM-2024-0718',
    lines: [
      { item: 'Normalised 18 PostgreSQL tables + indexed filter cols', value: '−42%' },
      { item: 'Search latency incidents diagnosed via query plans', value: '6' },
      { item: 'p95 search latency', value: '2.3→1.1s' },
      { item: 'Search timeouts', value: '0.7%' },
      { item: 'Caching + pagination on listing endpoints', value: '4' },
      { item: 'Sustained peak load', value: '9k rpm' },
    ],
    total: { item: 'Buyers served', value: '200Mn+' },
  },
  {
    company: 'Castler (Escrow Fintech)',
    role: 'Summer ML Intern',
    period: "Jun '23 – Sep '23",
    team: 'Transaction Risk Analytics',
    txn: 'CS-2023-0601',
    lines: [
      { item: 'Escrow txns scored / month (isolation forest)', value: '2.4L' },
      { item: 'Engineered velocity + counterparty features', value: '14' },
      { item: 'Irregular flows surfaced / month', value: '150+' },
      { item: 'Precision on flagged flows', value: '65%' },
      { item: 'Manual compliance review volume', value: '−30%' },
      { item: 'Support tickets automated (Azure LLM)', value: '40%' },
    ],
    total: { item: 'First response time', value: '6h→5m' },
  },
]

export type EducationItem = {
  degree: string
  institution: string
  code: string
  city: string
  period: string
  detail: string
}

/** Ordered as a journey: each entry is a leg of the trip. */
export const EDUCATION: EducationItem[] = [
  {
    degree: 'B.Tech, CSE (AI & ML)',
    institution: 'SRM Institute of Science and Technology',
    code: 'SRM',
    city: 'Kattankulathur',
    period: '2021 – 25',
    detail: '8.43 CGPA',
  },
  {
    degree: 'Adv. Programme in Quant Finance & Risk Mgmt',
    institution: 'Indian Institute of Management Ahmedabad',
    code: 'IIMA',
    city: 'Ahmedabad',
    period: '2025 – 26',
    detail: 'S+ Grade',
  },
  {
    degree: 'PGDM – Big Data Analytics',
    institution: 'Goa Institute of Management',
    code: 'GIM',
    city: 'Goa',
    period: '2026 – 28',
    detail: 'In progress',
  },
]

export const SKILLS: Record<string, string[]> = {
  Programming: ['Python', 'TypeScript', 'Go', 'C', 'C++', 'JavaScript', 'SQL'],
  'Data & ML': ['NumPy', 'SciPy', 'scikit-learn', 'TensorFlow', 'pytest', 'MongoDB', 'PostgreSQL'],
  'Tools & Platforms': ['Git', 'Docker', 'AWS', 'Microsoft Azure', 'Jupyter'],
  'Finance & Analytics': ['Bloomberg Terminal', 'Power BI', 'MS Excel', 'Salesforce'],
  Speaks: ['English', 'Hindi', 'German (conversational)'],
}

export const ACHIEVEMENTS: { title: string; detail: string }[] = [
  { title: 'AIR 45 · AFCAT', detail: 'Indian Air Force merit list; cleared the SSB interview and assessment rounds, 2025' },
  { title: 'Bloomberg certified', detail: 'Market Concepts, Finance Fundamentals and Spreadsheet Analysis, 2026' },
  { title: 'BCG · BNY simulations', detail: 'Data Science and Investment Banking job simulations on Forage, 2026' },
  { title: 'Stanford ML + more', detail: "Andrew Ng's ML Specialisation, Big Data Computing (IIT Kanpur), Building with Claude, IBM AI, MongoDB Python" },
  { title: 'Top 12 of 70+', detail: 'GIMPACT Hackathon shortlist; ISRA and multiple AI hackathons, 2025' },
]

export const LOOKING_FOR = [
  { label: 'Data science & ML roles', sketch: 'axes' },
  { label: 'Quant, risk & markets teams', sketch: 'line' },
  { label: 'Hard problems with real, messy data', sketch: 'flag' },
] as const

export const FOOTER_MARQUEE = [
  'currently in Goa, India',
  'open to data science & quant roles',
  'ask me about tridiagonal solvers',
  'measure twice, ship once',
  'PGDM Big Data Analytics · GIM',
]

export const TERMINAL_EGG = {
  command: `curl -s ${PROFILE.siteUrl}/secret`,
}
