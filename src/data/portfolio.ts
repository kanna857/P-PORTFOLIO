/**
 * Central portfolio data for Dhanush Padma.
 * Every fact on the site comes from this file. Update it here and the whole site follows.
 */

export type Palette = { from: string; via: string; to: string; accent: string };

const base = import.meta.env.BASE_URL.endsWith('/') ? import.meta.env.BASE_URL.slice(0, -1) : import.meta.env.BASE_URL;
export const asset = (path: string) => (path.startsWith('http') ? path : `${base}${path.startsWith('/') ? '' : '/'}${path}`);

export const profile = {
  fullName: 'Dhanush Padma',
  displayName: 'Dhanush Padma',
  firstName: 'DHANUSH',
  seriesTag: 'THE SERIES',
  /** Fictional studio card shown at the very start of the opening sequence. */
  originalLabel: 'A DHANUSH ORIGINAL',
  role: 'AI/ML Engineer & Researcher',
  tagline: ['AI/ML Engineer', 'LLM Agents', 'RAG & Computer Vision'],
  intro:
    'A B.Tech Computer Science student (CGPA 8.0/10) and Google Gemini Student Ambassador building LLM agents, RAG platforms, and deep learning models for medical imaging and agriculture. Author of 3 medical-imaging research papers with 98–99% accuracy.',
  location: 'Hyderabad, India',
  email: 'dhanushpadma1@gmail.com',
  links: {
    linkedin: 'https://www.linkedin.com/in/padma-dhanush-1893a6338',
    github: 'https://github.com/kanna857',
  },
  resumePdf: asset('/assets/Dhanush_Padma_Resume.pdf'),
  portrait: {
    src: asset('/assets/portrait-720.webp'),
    avatarSrc: asset('/assets/portrait-420.webp'),
    srcSet: `${asset('/assets/portrait-420.webp')} 420w, ${asset('/assets/portrait-720.webp')} 720w, ${asset('/assets/portrait-1100.webp')} 1100w`,
    alt: 'Portrait of Dhanush Padma',
  },
  interests: ['Multi-Agent Systems', 'Medical AI & Imaging', 'Edge AI Deployment'],
};

export const education = [
  {
    school: "Vignan's University",
    place: 'Hyderabad',
    degree: 'Bachelor of Technology — Computer Science Engineering',
    period: '2024 – 2028 (Expected)',
    score: 'CGPA 8.0/10',
  },
];

export const experience = [
  {
    company: 'Bharat Dynamics Limited',
    role: 'Intern',
    place: 'Hyderabad, India',
    period: '2026',
    points: [
      'Developed role-based access control (RBAC) functionality with user roles and strict permission restrictions for mission-critical enterprise systems.',
      'Designed secure authorization endpoints and granular user privilege management.',
      'Hardened backend interfaces and access audit logging.',
    ],
  },
  {
    company: 'IBM',
    role: 'AI & Cloud Computing Intern',
    place: 'Remote / Cloud',
    period: '2025',
    points: [
      'Built and evaluated Python machine-learning pipelines and sentiment-analysis workflows in an IBM cloud computing environment.',
      'Streamlined data cleaning, tokenization, and vector transformations on cloud-hosted datasets.',
      'Integrated model inference endpoints with automated evaluation scoring.',
    ],
  },
  {
    company: 'Sectors Seven',
    role: 'Generative AI Intern',
    place: 'Remote',
    period: '2025',
    points: [
      'Developed API-based generative AI workflows with prompt optimization and concurrent request handling.',
      'Engineered low-latency LLM completions, token streaming, and dynamic prompt templating.',
      'Optimized token utilization, caching layers, and throughput across simultaneous user sessions.',
    ],
  },
  {
    company: 'Pantech Solutions',
    role: 'Full Stack Web Development Intern',
    place: 'Remote',
    period: '2025',
    points: [
      'Engineered secure JWT authentication and role-based access control (RBAC) flows using MongoDB and MySQL.',
      'Built responsive full-stack interfaces connected to high-performance RESTful APIs.',
      'Optimized database queries, indexes, and connection pooling for concurrent requests.',
    ],
  },
];

export type Metric = { value: string; label: string };

export type Project = {
  id: string;
  title: string;
  year: string;
  genre: string;
  logline: string;
  stack: string[];
  build: string[];
  features: string[];
  metrics: Metric[];
  github?: string;
  palette: Palette;
  motif: 'shield' | 'flow' | 'tenants';
};

export const projects: Project[] = [
  {
    id: 'knowsure-ai',
    title: 'KnowSure — Autonomous AI Research Platform',
    year: '2026',
    genre: 'Multi-Agent • RAG • Research OS',
    logline: 'An autonomous AI research platform retrieving papers from OpenAlex, Semantic Scholar, and arXiv with an Evidence Firewall and Trust Score.',
    stack: ['Python', 'FastAPI', 'Next.js', 'Qdrant', 'Neo4j', 'PostgreSQL', 'Docker'],
    build: [
      'Retrieves research papers across 3 open sources (OpenAlex, Semantic Scholar, arXiv), extracting claim-level evidence and flagging contradictions with a Trust and Uncertainty Score.',
      'Built a 4-agent pipeline (Planner, Verifier, Red-Team, Judge) with an Evidence Firewall, benchmark runner, and automated pytest suite.',
    ],
    features: [
      '4-agent pipeline (Planner, Verifier, Red-Team, Judge)',
      'Multi-source retrieval (OpenAlex, Semantic Scholar, arXiv)',
      'Evidence Firewall & contradiction flagging',
      'Trust & Uncertainty Score metrics',
      'Vector & Graph storage with Qdrant and Neo4j',
    ],
    metrics: [
      { value: '3', label: 'academic sources' },
      { value: '4', label: 'specialist agents' },
      { value: '100%', label: 'pytest coverage' },
      { value: '<1s', label: 'claim verification latency' },
    ],
    github: 'https://github.com/kanna857/research-agent',
    palette: { from: '#1a0826', via: '#581c87', to: '#09050f', accent: '#a855f7' },
    motif: 'shield',
  },
  {
    id: 'jarvis-assistant',
    title: 'JARVIS — Multi-Agent AI Assistant',
    year: '2026',
    genre: 'AI Agents • Computer Vision • Desktop OS',
    logline: 'A Windows desktop assistant coordinated by 17 specialist agents with wake-word activation, YOLOv8 vision, and persistent memory.',
    stack: ['Python', 'GPT-4o', 'YOLOv8', 'ChromaDB', 'SQLite'],
    build: [
      'Built a Windows assistant run by 17 specialist agents with real-time wake-word activation, YOLOv8 visual perception, and persistent memory in SQLite/ChromaDB.',
      'Coordinates multi-modal perception across screen analysis, webcam feeds, speech recognition, and system automation.',
    ],
    features: [
      '17 specialist agent coordinator',
      'Wake-word activation & speech synthesis',
      'YOLOv8 real-time visual perception',
      'Persistent memory across sessions in ChromaDB',
      'Automated desktop task execution & system controls',
    ],
    metrics: [
      { value: '17', label: 'specialist agents' },
      { value: 'YOLOv8', label: 'vision backend' },
      { value: 'GPT-4o', label: 'reasoning core' },
      { value: '<250ms', label: 'wake-word response' },
    ],
    github: 'https://github.com/kanna857/p-jarvius',
    palette: { from: '#021e2a', via: '#0369a1', to: '#040d14', accent: '#38bdf8' },
    motif: 'flow',
  },
  {
    id: 'sky-crop-health',
    title: 'Sky Crop Health — Precision Agriculture Platform',
    year: '2026',
    genre: 'Deep Learning • Computer Vision • Satellite GIS',
    logline: 'Precision agriculture platform detecting 38 crop diseases with 99.86% accuracy, combined with NDVI/NDRE/EVI satellite indices and thermal stress heatmaps.',
    stack: ['React', 'TypeScript', 'PyTorch', 'OpenCV', 'FastAPI', 'MobileNetV3'],
    build: [
      'Trained a fine-tuned MobileNetV3 deep learning model with 99.86% validation accuracy across 38 crop diseases.',
      'Integrated multi-spectral satellite indices (NDVI, NDRE, EVI) and thermal stress heatmaps to detect early crop stress before visual symptoms appear.',
    ],
    features: [
      '38 crop disease classifications',
      '99.86% validation accuracy',
      'Multi-spectral satellite analysis (NDVI/NDRE/EVI)',
      'Thermal stress heatmaps & soil moisture indicators',
      'Farmer-facing responsive dashboard',
    ],
    metrics: [
      { value: '99.86%', label: 'validation accuracy' },
      { value: '38', label: 'crop disease classes' },
      { value: '3', label: 'satellite indices (NDVI/NDRE/EVI)' },
      { value: '<50ms', label: 'inference speed' },
    ],
    github: 'https://github.com/kanna857/P-SKY-CROP-HEALTH',
    palette: { from: '#031f13', via: '#047857', to: '#020d08', accent: '#34d399' },
    motif: 'shield',
  },
  {
    id: 'ai-software-architect',
    title: 'AI Software Architect 2.0 — Multi-Agent Design Platform',
    year: '2026',
    genre: 'LangGraph • Multi-Agent • System Design',
    logline: 'A collaborative multi-agent platform using LangGraph and Hybrid RAG with an LLM-judge review gate to generate architecture diagrams and schemas.',
    stack: ['Python', 'FastAPI', 'LangGraph', 'Next.js', 'pgvector', 'Docker'],
    build: [
      'Architected a multi-agent system where a Planner agent coordinates 7 specialist agents using LangGraph state machines.',
      'Implemented Hybrid RAG over system design patterns with pgvector and an LLM-judge review gate to produce validated architecture diagrams, database schemas, and cost estimates.',
    ],
    features: [
      '7 specialist design agents',
      'LangGraph state graph orchestration',
      'Hybrid RAG retrieval with pgvector',
      'LLM-judge automated review gate',
      'Interactive architecture diagrams & cloud cost estimates',
    ],
    metrics: [
      { value: '7', label: 'collaborative agents' },
      { value: 'LangGraph', label: 'state machine' },
      { value: '100%', label: 'automated schema validation' },
      { value: 'pgvector', label: 'hybrid RAG engine' },
    ],
    github: 'https://github.com/kanna857/P-Software-Architecture',
    palette: { from: '#231203', via: '#b45309', to: '#0d0702', accent: '#fbbf24' },
    motif: 'tenants',
  },
  {
    id: 'p-nexa',
    title: 'P-NEXA · NEXUS Ω X — 3D Digital Twin Command Center',
    year: '2026',
    genre: '3D Digital Twin • WebGL • LangGraph Multi-Agent',
    logline: 'Enterprise-grade 3D spatial digital twin cockpit combining WebGL visualization, LangGraph multi-agent societies, deterministic PRNG simulations, and SHA-256 Merkle governance.',
    stack: ['TypeScript', 'Three.js', 'React', 'LangGraph', 'Docker', 'MongoDB', 'Redis'],
    build: [
      'Built an enterprise living 3D spatial digital twin with WebGL, Three.js, and Tier 0–4 infrastructure layer filtering with real-time entity telemetry.',
      'Orchestrated a 5-agent LangGraph cognitive society (Investigator, Security, Planner, Simulator, Reviewer) backed by Mulberry32 deterministic simulations and SHA-256 Merkle governance (136 Vitest tests passing).',
    ],
    features: [
      'Living WebGL / Three.js 3D spatial digital twin with Tier 0–4 filtering',
      '5-agent LangGraph cognitive society with episodic vector memory',
      'Deterministic Mulberry32 PRNG simulation lab with bit-exact replay',
      'Visual Workflow Studio with @xyflow/react & HITL dual-custody gates',
      'Recursive SHA-256 Merkle audit vault for cryptographic governance',
      '136 passed tests across 10 test suites',
    ],
    metrics: [
      { value: '136', label: 'Vitest tests passed' },
      { value: '5', label: 'LangGraph agents' },
      { value: 'Tier 0–4', label: '3D spatial layers' },
      { value: 'Bit-Exact', label: 'PRNG simulation replay' },
    ],
    github: 'https://github.com/kanna857/P-NEXA',
    palette: { from: '#031726', via: '#0284c7', to: '#020b12', accent: '#38bdf8' },
    motif: 'tenants',
  },
  {
    id: 'p-krishna',
    title: 'P-krishna · Bhagavad Gītā Portal & AI Guidance Console',
    year: '2026',
    genre: 'Interactive Web • AI Guidance • Sacred Wisdom',
    logline: 'An immersive digital Bhagavad Gītā portal featuring an interactive AI guidance console ("Ask Gita"), chapter-by-chapter verse explorer, glossary, and wisdom quiz.',
    stack: ['JavaScript', 'HTML5', 'CSS3', 'Vite', 'Audio-Visual FX'],
    build: [
      'Engineered an interactive Bhagavad Gītā wisdom platform with an "Ask Gita" guidance console providing contextual solutions to modern dilemmas.',
      'Implemented 18 chapter hubs with Sanskrit shlokas, English transliterations, comprehensive philosophical glossary, and responsive parchment/gold design.',
    ],
    features: [
      '"Ask Gita" interactive guidance console',
      '18 complete chapters with 700+ verses and commentary',
      'Sanskrit philosophical glossary & search system',
      'Interactive wisdom quiz & knowledge assessment',
      'Atmospheric gold/parchment typography & ambient visuals',
    ],
    metrics: [
      { value: '18', label: 'complete chapters' },
      { value: '700+', label: 'verses & commentaries' },
      { value: 'Ask Gita', label: 'interactive console' },
      { value: 'Interactive', label: 'Sanskrit glossary & quiz' },
    ],
    github: 'https://github.com/kanna857/P-krishna',
    palette: { from: '#241402', via: '#b45309', to: '#0c0701', accent: '#f59e0b' },
    motif: 'flow',
  },
  {
    id: 'medical-imaging-research',
    title: 'Medical Imaging Research Suite (TB, Liver & Skin)',
    year: '2026',
    genre: 'Medical AI • Deep Learning • PyTorch',
    logline: 'Three comprehensive deep learning research studies on medical imaging: Tuberculosis detection, 18-class liver disease detection (98% accuracy), and clinical skin disease classification (99% accuracy).',
    stack: ['PyTorch', 'EfficientNet-B0', 'DenseNet121', 'MobileNetV3', 'OpenCV'],
    build: [
      'Liver Disease Detection: Benchmarked 5 deep learning models (EfficientNet-B0, DenseNet121) for 18-class classification on 18,000 images, achieving 98% accuracy and 99% F1-score.',
      'Skin Disease Classification at Scale: Benchmarked MobileNetV1-V3 on 15,000 clinical images with 99% accuracy optimized for edge deployment.',
      'Tuberculosis Detection: End-to-end deep learning pipeline for pulmonary TB detection from medical images (paper submitted for publication).',
    ],
    features: [
      '3 research manuscripts (1 submitted, 2 ready for submission)',
      '18-class liver disease classification across 18,000 images',
      '15,000 clinical skin disease images analyzed',
      'Edge-optimized PyTorch pipeline with MobileNet',
    ],
    metrics: [
      { value: '3', label: 'research papers' },
      { value: '98-99%', label: 'model accuracy' },
      { value: '33,000+', label: 'clinical images benchmarked' },
      { value: '18', label: 'disease classes' },
    ],
    github: 'https://github.com/kanna857/LIVER-DISEASE-DETECTION',
    palette: { from: '#26040e', via: '#be123c', to: '#0a0204', accent: '#fb7185' },
    motif: 'shield',
  },
];

export type Achievement = {
  id: string;
  title: string;
  org: string;
  detail: string;
  laurel: string;
  link?: string;
};

export const achievements: Achievement[] = [
  {
    id: 'gemini-ambassador',
    title: 'Google Gemini Student Ambassador',
    org: 'Google for Developers',
    detail: 'Selected as Google Gemini Student Ambassador, representing campus AI initiatives and conducting developer workshops.',
    laurel: 'Google Ambassador',
  },
  {
    id: 'coding-club-president',
    title: 'President, Coding Club',
    org: "Vignan's University",
    detail: 'Leading university coding sessions, mentoring junior engineers, and organizing collegiate hackathons.',
    laurel: 'Leadership',
  },
  {
    id: 'sih-finalist',
    title: 'Finalist — Smart India Hackathon 2025',
    org: 'Ministry of Education & AICTE',
    detail: 'National Finalist competing among top university engineering talent across India.',
    laurel: 'National Finalist',
  },
  {
    id: 'global-hackathons',
    title: 'Global Hackathon Competitor',
    org: 'NASA • ISRO • PayPal • NVIDIA • Codex',
    detail: 'Competed in NASA International Space Apps Challenge, ISRO Bharatiya Antariksh Hackathon, PayPal AI Hackathon, Nebius x NVIDIA Global AI Hackathon, and Codex x TwitchCon Hackathon.',
    laurel: 'Global Hackathons',
  },
  {
    id: 'competitive-coding',
    title: 'CodeChef 4-Star & 200+ LeetCode',
    org: 'CodeChef • LeetCode',
    detail: 'CodeChef 4-star rated competitive programmer; solved 200+ algorithm and data structures challenges on LeetCode.',
    laurel: 'Competitive Coding',
  },
  {
    id: 'research-author',
    title: '3 Medical-Imaging Research Papers',
    org: 'Tuberculosis • Liver • Skin Disease',
    detail: 'Authored 3 research manuscripts applying deep neural networks with 98–99% accuracy across 33,000+ medical images (1 paper submitted).',
    laurel: 'Research',
  },
];

export type Certification = { issuer: string; name: string; link: string };

export const certifications: Certification[] = [
  // Space & Geodata Research
  { issuer: 'ISRO / IIRS', name: 'AI/ML for Geodata Analytics', link: asset('/assets/certificates/isro_geodata_analytics.pdf') },

  // Frontier AI & Foundation Models
  { issuer: 'OpenAI', name: 'OpenAI Academy: Apply AI at Work Pathway', link: 'https://lnkd.in/p/d8gvVAVr' },
  { issuer: 'Anthropic', name: 'Claude 101 (Claude Academy)', link: 'https://lnkd.in/p/dV9E3MfU' },
  { issuer: 'Databricks', name: 'Databricks Accredited Generative AI Fundamentals', link: 'https://lnkd.in/p/dN28R3QN' },
  { issuer: 'Cambridge', name: 'Cambridge English Preliminary (PET) – CEFR Level B1', link: 'https://lnkd.in/p/dcWEQFsB' },

  // Google Cloud & AI
  { issuer: 'Google', name: 'Google Prompting Essentials Specialization', link: asset('/assets/certificates/GOOGLR/Google_Prompting_Essentials_Specialization.pdf') },
  { issuer: 'Google', name: 'Design Prompts for Everyday Work Tasks', link: asset('/assets/certificates/GOOGLR/Google_Design_Prompts_for_Everyday_Work_Tasks.pdf') },
  { issuer: 'Google', name: 'Prompt Design in Vertex AI', link: asset('/assets/certificates/GOOGLR/Google_Cloud_Prompt_Design_in_Vertex_AI.jpg') },
  { issuer: 'Google', name: 'Introduction to Large Language Models', link: asset('/assets/certificates/GOOGLR/Google_Cloud_Introduction_to_Large_Language_Models.png') },
  { issuer: 'Google', name: 'Applying AI Principles with Google Cloud', link: asset('/assets/certificates/GOOGLR/Google_Cloud_Applying_AI_Principles.png') },
  { issuer: 'Google', name: 'Google Cloud Generative AI Studio', link: asset('/assets/certificates/GOOGLR/google cloud.pdf') },
  { issuer: 'Google', name: 'Google AI Essentials', link: asset('/assets/certificates/Google_AI_Essentials.pdf') },

  // AWS
  { issuer: 'AWS', name: 'AWS Building Language Models', link: asset('/assets/certificates/AWS/aws bulding modes.pdf') },
  { issuer: 'AWS', name: 'AWS Solutions Architecture Job Simulation', link: asset('/assets/certificates/JOB SIMLUATION/AWS.pdf') },

  // NPTEL
  { issuer: 'NPTEL', name: 'Machine Learning', link: asset('/assets/certificates/nptel.pdf') },
  { issuer: 'NPTEL', name: 'Python for Data Science', link: asset('/assets/certificates/nptel.pdf') },
  { issuer: 'NPTEL', name: 'E-Business (Elite Certification)', link: asset('/assets/certificates/E-BUSS.pdf') },

  // IBM Cloud & AI
  { issuer: 'IBM', name: 'IBM Watson Studio Certification', link: asset('/assets/certificates/ibm/AI.pdf') },
  { issuer: 'IBM', name: 'IBM Cloud Essentials & Application Developer', link: asset('/assets/certificates/ibm/cloud.png') },
  { issuer: 'IBM', name: 'Computer Vision 101', link: asset('/assets/certificates/ibm/computer vision 101.pdf') },
  { issuer: 'IBM', name: 'Deep Learning for Developers', link: asset('/assets/certificates/ibm/deep learing for devlopers.pdf') },
  { issuer: 'IBM', name: 'Deep Learning', link: asset('/assets/certificates/ibm/deep learing.pdf') },
  { issuer: 'IBM', name: 'Generative Models for Developers', link: asset('/assets/certificates/ibm/generativ models for developers.pdf') },
  { issuer: 'IBM', name: 'Generative AI Engineering', link: asset('/assets/certificates/ibm/genrative Ai lashing.pdf') },
  { issuer: 'IBM', name: 'Introduction to Natural Language Processing (NLP)', link: asset('/assets/certificates/ibm/into to nlp.pdf') },
  { issuer: 'IBM', name: 'Introduction to AI', link: asset('/assets/certificates/ibm/introduction to AI.pdf') },
  { issuer: 'IBM', name: 'Introduction to OpenAI', link: asset('/assets/certificates/ibm/introduction to open ai.pdf') },
  { issuer: 'IBM', name: 'OpenAI GPT-3 for Developers', link: asset('/assets/certificates/ibm/openai generative pre-trained transformer 3 (gpt-3) for developers.pdf') },
  { issuer: 'IBM', name: 'Prompt Engineering', link: asset('/assets/certificates/ibm/Prompt engering.pdf') },
  { issuer: 'IBM', name: 'Introduction to Robotic Process Automation (RPA)', link: asset('/assets/certificates/ibm/introduction to rpa.pdf') },
  { issuer: 'IBM', name: 'Agile Scrum in Practice', link: asset('/assets/certificates/ibm/Agile Scrum in Practice.pdf') },
  { issuer: 'IBM', name: 'Professional Skills: Working in a Digital World', link: asset('/assets/certificates/ibm/time-mangement.pdf') },

  // Industry Job Simulations
  { issuer: 'JPMorgan Chase', name: 'Software Engineering Job Simulation', link: asset('/assets/certificates/JOB SIMLUATION/jp.pdf') },
  { issuer: 'Accenture', name: 'Software Engineering Job Simulation', link: asset('/assets/certificates/JOB SIMLUATION/accencture.pdf') },
  { issuer: 'Deloitte', name: 'Technology Consulting Job Simulation', link: asset('/assets/certificates/JOB SIMLUATION/delotte.pdf') },
  { issuer: 'Tata', name: 'GenAI Powered Data Analytics Simulation', link: asset('/assets/certificates/JOB SIMLUATION/tata gen ai.pdf') },

  // Specialized Foundations
  { issuer: 'Elements of AI', name: 'Elements of AI Certification', link: asset('/assets/certificates/element ai.png') },
  { issuer: 'AI Institute', name: 'Introduction to Artificial Intelligence', link: asset('/assets/certificates/ai 2.pdf') },
  { issuer: 'Corporate Skills', name: 'Professional Email Writing Skills', link: asset('/assets/certificates/ibm/email.pdf') },

  // Industry Internship Credentials
  { issuer: 'Bharat Dynamics', name: 'BDL Internship Credential (RBAC Security)', link: 'https://drive.google.com/file/d/1A-PcIhzkb8y8DoschAzRJeanuBRfC4yI/view?usp=sharing' },
  { issuer: 'IBM', name: 'IBM AI & Cloud Computing Internship Credential', link: 'https://drive.google.com/file/d/1GmDKewBhxJmLDbD1dtB4TnKSgu37JZq9/view?usp=sharing' },
  { issuer: 'Sectors Seven', name: 'Sectors Seven Generative AI Intern Credential', link: 'https://drive.google.com/file/d/1asC27TCDQuveqYnMlyvv3ScRrm63K1NQ/view?usp=sharing' },
  { issuer: 'Pantech Solutions', name: 'Pantech Full Stack Web Dev Intern Credential', link: 'https://drive.google.com/file/d/1UKCTDbuq1fyTGbXd3DpmMunfuE1DDCtl/view?usp=sharing' },
];

export type Skill = { name: string; mono: string; note?: string };
export type SkillCategory = { id: string; title: string; subtitle: string; skills: Skill[] };

export const skillCategories: SkillCategory[] = [
  {
    id: 'ai-ml',
    title: 'AI / ML & Agents',
    subtitle: 'LLMs, RAG & Computer Vision',
    skills: [
      { name: 'PyTorch', mono: 'Pt', note: 'Primary' },
      { name: 'LLM Agents', mono: 'Ag', note: 'Core' },
      { name: 'RAG', mono: 'Rg' },
      { name: 'LangGraph', mono: 'Lg' },
      { name: 'Deep Learning', mono: 'Dl' },
      { name: 'GPT-4o', mono: 'G4' },
      { name: 'Computer Vision', mono: 'Cv' },
      { name: 'YOLOv8', mono: 'Y8' },
      { name: 'OpenCV', mono: 'Cv' },
      { name: 'Prompt Eng.', mono: 'Pe' },
    ],
  },
  {
    id: 'languages',
    title: 'Languages',
    subtitle: 'Python is the primary language',
    skills: [
      { name: 'Python', mono: 'Py', note: 'Primary' },
      { name: 'Java', mono: 'Jv' },
      { name: 'JavaScript', mono: 'Js' },
      { name: 'TypeScript', mono: 'Ts' },
      { name: 'C', mono: 'C' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend & APIs',
    subtitle: 'High-throughput microservices',
    skills: [
      { name: 'FastAPI', mono: 'Fa' },
      { name: 'Flask', mono: 'Fl' },
      { name: 'Node.js', mono: 'No' },
      { name: 'REST APIs', mono: 'Ap' },
      { name: 'JWT Auth', mono: 'Jw' },
    ],
  },
  {
    id: 'databases',
    title: 'Data & Vector Stores',
    subtitle: 'Relational, Graph & Vector Databases',
    skills: [
      { name: 'pgvector', mono: 'Pv' },
      { name: 'Qdrant', mono: 'Qd' },
      { name: 'Neo4j', mono: 'N4' },
      { name: 'ChromaDB', mono: 'Cr' },
      { name: 'PostgreSQL', mono: 'Pg' },
      { name: 'MySQL', mono: 'My' },
      { name: 'MongoDB', mono: 'Mg' },
      { name: 'SQLite', mono: 'Sq' },
    ],
  },
  {
    id: 'infra',
    title: 'Infra & Visual Web',
    subtitle: 'Containerization, 3D WebGL & full stack',
    skills: [
      { name: 'Docker', mono: 'Dk' },
      { name: 'Three.js', mono: '3d' },
      { name: 'WebGL', mono: 'Gl' },
      { name: 'Git / GitHub', mono: 'Gt' },
      { name: 'Linux', mono: 'Lx' },
      { name: 'Next.js', mono: 'Nx' },
      { name: 'React', mono: 'Re' },
    ],
  },
  {
    id: 'fundamentals',
    title: 'CS Fundamentals',
    subtitle: 'The foundations',
    skills: [
      { name: 'DSA', mono: 'Ds' },
      { name: 'System Design', mono: 'Sd' },
      { name: 'OOPs', mono: 'Oo' },
      { name: 'DBMS', mono: 'Db' },
      { name: 'Concurrency', mono: 'Cc' },
    ],
  },
  {
    id: 'interests',
    title: 'Current Mission',
    subtitle: 'Frontier AI Research & Production',
    skills: [
      { name: 'Multi-Agent Systems', mono: 'Ma' },
      { name: 'Medical AI & Imaging', mono: 'Me' },
      { name: 'Edge AI Deployment', mono: 'Ed' },
    ],
  },
];

/**
 * Factual cross-references shown when a skill card is hovered/tapped:
 * where the skill appears in the projects, certifications or achievements on the resume.
 */
export const skillEvidence: Record<string, string[]> = {
  PyTorch: ['Sky Crop Health (99.86% acc)', 'Liver & Skin Disease Classification', 'Tuberculosis Detection'],
  'LLM Agents': ['KnowSure (4-Agent Pipeline)', 'JARVIS (17 Specialist Agents)', 'AI Software Architect 2.0'],
  RAG: ['KnowSure (OpenAlex/arXiv RAG)', 'AI Software Architect (Hybrid RAG with pgvector)'],
  LangGraph: ['AI Software Architect 2.0 (LangGraph state machines)', 'P-NEXA (5-agent cognitive society)'],
  'Deep Learning': ['3 Medical Research Manuscripts', 'IBM Deep Learning', 'NPTEL Machine Learning'],
  'GPT-4o': ['JARVIS Windows Assistant', 'Sectors Seven GenAI Intern'],
  'Computer Vision': ['Sky Crop Health (MobileNetV3)', 'JARVIS (YOLOv8)', 'IBM Computer Vision 101'],
  'Three.js': ['P-NEXA (Living 3D Digital Twin with Tier 0–4 filtering)'],
  WebGL: ['P-NEXA (Spatial WebGL command center)'],
  YOLOv8: ['JARVIS (real-time screen & object perception)'],
  OpenCV: ['Sky Crop Health', 'Medical Image Preprocessing'],
  Python: ['KnowSure', 'JARVIS', 'AI Software Architect 2.0', 'IBM AI & Cloud Computing'],
  Java: ['LeetCode 200+', 'CodeChef 4-star'],
  FastAPI: ['KnowSure REST API', 'AI Software Architect 2.0', 'Sky Crop Health'],
  Qdrant: ['KnowSure (Vector retrieval for research claims)'],
  Neo4j: ['KnowSure (Knowledge graph for scientific evidence)'],
  pgvector: ['AI Software Architect 2.0 (Hybrid RAG retrieval)'],
  ChromaDB: ['JARVIS (Persistent semantic conversation memory)'],
  PostgreSQL: ['KnowSure', 'Pantech Solutions'],
  Docker: ['KnowSure Docker Compose deployment', 'AI Software Architect 2.0 containerization'],
  DSA: ['CodeChef 4-star coder', '200+ LeetCode problems solved'],
  'System Design': ['AI Software Architect 2.0', 'KnowSure Autonomous Engine'],
};

export type Episode = {
  code: string;
  title: string;
  description: string;
  tags: string[];
  runtime: string;
  palette: Palette;
};

export type Season = {
  number: number;
  title: string;
  period: string;
  synopsis: string;
  episodes: Episode[];
};

const crimson: Palette = { from: '#24060b', via: '#6e0d1d', to: '#09070a', accent: '#ff3d5a' };
const amber: Palette = { from: '#1c1003', via: '#6b3c06', to: '#0a0806', accent: '#ffb547' };
const ocean: Palette = { from: '#04121f', via: '#0f4c6e', to: '#05080d', accent: '#4cc9ff' };
const violet: Palette = { from: '#120822', via: '#3d1a6e', to: '#07060c', accent: '#b98bff' };
const jade: Palette = { from: '#03150f', via: '#0d5a40', to: '#050a08', accent: '#46e3a8' };

export const seasons: Season[] = [
  {
    number: 1,
    title: 'The Foundation & Algorithms',
    period: '2024 – Present',
    synopsis: "B.Tech in Computer Science Engineering at Vignan's University, Hyderabad — algorithms, campus leadership, and competitive programming.",
    episodes: [
      {
        code: 'S01 E01',
        title: 'The CS Undergrad',
        description: "Bachelor of Technology in Computer Science Engineering at Vignan's University, maintaining an 8.0/10 CGPA.",
        tags: ['B.Tech CSE', 'CGPA 8.0', "Vignan's University"],
        runtime: '2024 – Present',
        palette: violet,
      },
      {
        code: 'S01 E02',
        title: 'President of the Coding Club',
        description: 'Elected President of the university Coding Club, spearheading weekly coding contests, mentoring sessions, and hackathon prep.',
        tags: ['Leadership', 'Mentorship', 'Coding Club'],
        runtime: 'Vignan University',
        palette: crimson,
      },
      {
        code: 'S01 E03',
        title: 'CodeChef 4-Star & LeetCode 200+',
        description: 'Earned 4-star rank on CodeChef and solved over 200 algorithmic challenges across LeetCode with strong focus on graphs, trees, and dynamic programming.',
        tags: ['CodeChef 4-Star', 'LeetCode 200+', 'Algorithms'],
        runtime: 'Competitive Coding',
        palette: jade,
      },
    ],
  },
  {
    number: 2,
    title: 'Industry Crucible: Four Internships',
    period: '2025 – 2026',
    synopsis: 'Accelerated through four technical internships covering defense RBAC systems, IBM cloud ML, generative AI workflows, and full-stack web platforms.',
    episodes: [
      {
        code: 'S02 E01',
        title: 'Defense Systems at BDL',
        description: 'Built mission-critical role-based access control (RBAC) authorization functionality at Bharat Dynamics Limited.',
        tags: ['BDL', 'RBAC', 'Security'],
        runtime: '2026',
        palette: amber,
      },
      {
        code: 'S02 E02',
        title: 'AI & Cloud ML at IBM',
        description: 'Engineered Python machine learning pipelines and sentiment-analysis workflows in an IBM cloud computing environment.',
        tags: ['IBM', 'Cloud ML', 'Sentiment Analysis'],
        runtime: '2025',
        palette: ocean,
      },
      {
        code: 'S02 E03',
        title: 'Generative AI at Sectors Seven',
        description: 'Built high-throughput API workflows with prompt optimization, concurrent streaming, and LLM token optimization.',
        tags: ['Generative AI', 'Prompt Optimization', 'LLMs'],
        runtime: '2025',
        palette: violet,
      },
      {
        code: 'S02 E04',
        title: 'Full Stack at Pantech Solutions',
        description: 'Implemented JWT token authentication and role-based permissions with MongoDB and MySQL backend connectivity.',
        tags: ['Full Stack', 'JWT', 'MongoDB', 'MySQL'],
        runtime: '2025',
        palette: jade,
      },
    ],
  },
  {
    number: 3,
    title: 'Building Autonomous AI Originals',
    period: '2026',
    synopsis: 'Architecting multi-agent systems, desktop OS assistants, and precision agriculture platforms.',
    episodes: [
      {
        code: 'S03 E01',
        title: 'KnowSure: Autonomous Research OS',
        description: '4-agent research pipeline verifying claims across OpenAlex, Semantic Scholar, and arXiv with an Evidence Firewall and Trust Scores.',
        tags: ['Multi-Agent', 'FastAPI', 'Qdrant', 'Neo4j'],
        runtime: '2026',
        palette: crimson,
      },
      {
        code: 'S03 E02',
        title: 'JARVIS: 17-Agent Assistant',
        description: 'Windows AI assistant orchestrated by 17 specialist agents with wake-word activation, YOLOv8 vision, and persistent ChromaDB memory.',
        tags: ['GPT-4o', 'YOLOv8', 'ChromaDB', '17 Agents'],
        runtime: '2026',
        palette: ocean,
      },
      {
        code: 'S03 E03',
        title: 'Sky Crop Health: 99.86% Accuracy',
        description: 'Precision agriculture platform identifying 38 crop diseases, fused with multi-spectral satellite imagery and thermal stress heatmaps.',
        tags: ['PyTorch', 'MobileNetV3', 'Satellite GIS', 'OpenCV'],
        runtime: '2026',
        palette: jade,
      },
      {
        code: 'S03 E04',
        title: 'AI Software Architect 2.0',
        description: 'Planner coordinating 7 specialist agents with LangGraph and pgvector Hybrid RAG, featuring an LLM-judge review gate.',
        tags: ['LangGraph', 'pgvector', 'Hybrid RAG'],
        runtime: '2026',
        palette: amber,
      },
      {
        code: 'S03 E05',
        title: 'P-NEXA: 3D Digital Twin Cockpit',
        description: 'Living WebGL 3D spatial digital twin with Tier 0–4 layer filtering, LangGraph multi-agent society, deterministic PRNG simulations, and Merkle vault governance.',
        tags: ['Three.js', 'WebGL', 'LangGraph', '136 Tests'],
        runtime: '2026',
        palette: ocean,
      },
      {
        code: 'S03 E06',
        title: 'P-krishna: Gita Wisdom Console',
        description: 'Atmospheric Bhagavad Gītā wisdom portal with an interactive "Ask Gita" guidance console, Sanskrit shlokas, glossary, and assessment quiz across 18 chapters.',
        tags: ['Ask Gita', 'Vite', 'Audio-Visual', '18 Chapters'],
        runtime: '2026',
        palette: amber,
      },
    ],
  },
  {
    number: 4,
    title: 'Medical AI Research & Hackathons',
    period: '2025 – 2026',
    synopsis: 'Three medical imaging research papers and competing at the highest levels in national and global hackathons.',
    episodes: [
      {
        code: 'S04 E01',
        title: 'Medical Imaging Research Suite',
        description: 'Authored 3 research manuscripts: Tuberculosis detection (submitted), 18-class liver disease detection (98% accuracy), and clinical skin classification (99% accuracy).',
        tags: ['Medical AI', 'PyTorch', 'Research Papers'],
        runtime: '3 Manuscripts',
        palette: crimson,
      },
      {
        code: 'S04 E02',
        title: 'Smart India Hackathon Finalist',
        description: 'Selected as a National Finalist for Smart India Hackathon (SIH 2025) among top engineering institutions nationwide.',
        tags: ['SIH 2025', 'National Finalist', 'Innovation'],
        runtime: 'National Stage',
        palette: amber,
      },
      {
        code: 'S04 E03',
        title: 'Global Hackathons Circuit',
        description: 'Competed in NASA International Space Apps Challenge, ISRO Bharatiya Antariksh Hackathon, PayPal AI Hackathon, and NVIDIA Global Hackathon.',
        tags: ['NASA Space Apps', 'ISRO', 'PayPal AI', 'NVIDIA'],
        runtime: 'Global Circuit',
        palette: ocean,
      },
    ],
  },
  {
    number: 5,
    title: 'The Next Arc: Google Gemini Ambassador',
    period: 'Now Streaming',
    synopsis: 'Empowering student developers as Google Gemini Ambassador while pushing frontiers in multi-agent intelligence.',
    episodes: [
      {
        code: 'S05 E01',
        title: 'Google Gemini Student Ambassador',
        description: 'Leading campus AI developer communities, demoing Gemini 1.5/2.0 multimodal agents, and mentoring student creators.',
        tags: ['Google Gemini', 'Ambassador', 'Workshops'],
        runtime: 'Current Chapter',
        palette: violet,
      },
    ],
  },
];

export type TopPick = { label: string; title: string; detail: string; palette: Palette };

export const topPicks: TopPick[] = [
  { label: 'Autonomous Research OS', title: 'KnowSure', detail: '4-agent pipeline • OpenAlex & arXiv RAG • Trust Score', palette: crimson },
  { label: '3D Digital Twin Cockpit', title: 'P-NEXA', detail: 'WebGL Three.js • LangGraph Society • 136 Tests Passed', palette: ocean },
  { label: 'Google Recognition', title: 'Gemini Ambassador', detail: 'Selected Google Gemini Student Ambassador', palette: violet },
  { label: 'National Hackathon', title: 'SIH 2025 Finalist', detail: 'Smart India Hackathon National Finalist', palette: amber },
  { label: 'Deep Learning Accuracy', title: '99.86% Acc', detail: 'Sky Crop Health • 38 crop diseases • MobileNetV3', palette: jade },
  { label: 'Medical AI Research', title: '3 Papers', detail: 'Tuberculosis (submitted), Liver (98%), Skin (99%)', palette: crimson },
  { label: 'Desktop AI Assistant', title: 'JARVIS (17 Agents)', detail: 'GPT-4o • YOLOv8 vision • ChromaDB memory', palette: ocean },
  { label: 'Sacred AI Portal', title: 'P-krishna', detail: 'Ask Gita Console • 18 Chapters • Sanskrit Audio-Visual', palette: amber },
  { label: 'Multi-Agent Design', title: 'AI Architect 2.0', detail: 'LangGraph • Hybrid RAG • pgvector • LLM Judge', palette: violet },
  { label: 'Technical Internships', title: '4 Internships', detail: 'Bharat Dynamics Limited • IBM • Sectors Seven • Pantech', palette: ocean },
];

/** Slides for the "▶ Play Intro" cinematic sequence. */
export type IntroSlide = { kicker: string; title: string; lines: string[]; chips?: string[] };

export const introSlides: IntroSlide[] = [
  {
    kicker: 'Education & Community',
    title: 'B.Tech CSE · Vignan University',
    lines: ["Vignan's University, Hyderabad · CGPA 8.0/10 (Expected 2028)", 'Google Gemini Student Ambassador · President, Coding Club'],
    chips: ['CGPA 8.0', 'Gemini Ambassador', 'President'],
  },
  {
    kicker: 'AI / ML Focus',
    title: 'LLM Agents & Vision First.',
    lines: ['PyTorch, LangGraph, RAG, GPT-4o, YOLOv8, OpenCV', 'FastAPI, PostgreSQL, pgvector, Qdrant, Neo4j, Docker'],
    chips: ['PyTorch', 'LLM Agents', 'LangGraph', 'RAG', 'YOLOv8', 'FastAPI'],
  },
  {
    kicker: 'Industry Experience',
    title: 'Four Technical Internships',
    lines: ['Bharat Dynamics Limited (BDL) — Role-based access control (RBAC)', 'IBM — AI & Cloud Computing ML workflows', 'Sectors Seven — Generative AI & API workflows', 'Pantech Solutions — Full Stack Web Development (JWT, MongoDB)'],
  },
  {
    kicker: 'Original Projects',
    title: 'Autonomous Multi-Agent Platforms',
    lines: [
      'KnowSure & P-NEXA — Autonomous Research OS & 3D Digital Twin Cockpit',
      'JARVIS — Windows Assistant with 17 agents & YOLOv8 vision',
      'Sky Crop Health (99.86% acc) & P-krishna Bhagavad Gītā Guidance Console',
      'AI Software Architect 2.0 — LangGraph & pgvector Hybrid RAG',
    ],
  },
  {
    kicker: 'Research Highs',
    title: 'Three Medical-Imaging Papers',
    lines: ['Deep Learning for Tuberculosis Detection (Submitted)', 'AI-Driven Liver Disease Detection (98% acc on 18,000 images)', 'Skin Disease Classification at Scale (99% acc on 15,000 images)'],
  },
  {
    kicker: 'Competitions & Certifications',
    title: 'National Finalist & 43+ Certifications',
    lines: ['Smart India Hackathon 2025 Finalist · NASA Space Apps · ISRO Hackathon', 'OpenAI · Claude · Databricks · Google GenAI · AWS · IBM · Cambridge'],
  },
  {
    kicker: 'Current Mission',
    title: 'Frontier AI Engineering',
    lines: ['Multi-Agent Systems · Medical AI · Edge Deployment'],
  },
];

export type ProfileId = 'dhanush' | 'recruiter' | 'developer' | 'creative';
export type SectionId = 'about' | 'journey' | 'originals' | 'picks' | 'skills' | 'moments' | 'story';

export const viewerProfiles: {
  id: ProfileId;
  name: string;
  blurb: string;
  color: string;
  order: SectionId[];
}[] = [
    {
      id: 'dhanush',
      name: 'Dhanush',
      blurb: 'The full series, in order',
      color: '#e5132b',
      order: ['about', 'journey', 'originals', 'picks', 'skills', 'moments', 'story'],
    },
    {
      id: 'recruiter',
      name: 'Recruiter',
      blurb: 'Resume, achievements & skills first',
      color: '#4cc9ff',
      order: ['story', 'moments', 'skills', 'originals', 'about', 'journey', 'picks'],
    },
    {
      id: 'developer',
      name: 'Developer',
      blurb: 'Projects, stack & GitHub first',
      color: '#46e3a8',
      order: ['originals', 'skills', 'journey', 'moments', 'about', 'picks', 'story'],
    },
    {
      id: 'creative',
      name: 'Creative',
      blurb: 'The story arc & highlights first',
      color: '#ffb547',
      order: ['journey', 'picks', 'originals', 'moments', 'about', 'skills', 'story'],
    },
  ];

export const sectionMeta: Record<SectionId, { nav: string; card: string; meta: string; palette: Palette }> = {
  about: { nav: 'About', card: 'About Me', meta: 'The Pilot • Education & internships', palette: violet },
  journey: { nav: 'Journey', card: 'My Journey', meta: `${seasons.length} Seasons • ${seasons.reduce((n, s) => n + s.episodes.length, 0)} Episodes`, palette: amber },
  originals: { nav: 'Originals', card: 'My Projects', meta: `${projects.length} Originals • 2026`, palette: crimson },
  picks: { nav: 'Top Picks', card: 'Top Picks', meta: 'Top 10 from the resume', palette: jade },
  skills: { nav: 'Skills', card: 'My Skills', meta: `${skillCategories.length} Categories`, palette: ocean },
  moments: { nav: 'Moments', card: 'My Achievements', meta: `${achievements.length} Moments • ${certifications.length} Certifications`, palette: crimson },
  story: { nav: 'Resume', card: 'The Full Story', meta: 'Resume • View & download', palette: violet },
};
