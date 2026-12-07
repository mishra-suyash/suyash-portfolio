/**
 * Single source of truth for every piece of content on the site.
 * Both the terminal (/terminal) and the GUI (/gui) render from this file.
 * Edit here -> both modes update.
 *
 * Curation rule: only what is relevant to a PhD scholar working on systems for AI
 * (agentic workloads, OS / network stacks, inference performance, sequence models).
 */

export type Link = { label: string; href: string };

export type Project = {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  tags: string[];
  category: "AI/ML" | "Web" | "Systems" | "Security";
  year: string;
  links: Link[];
  featured?: boolean;
};

export type Experience = {
  slug: string;
  role: string;
  org: string;
  place: string;
  period: string;
  kind: "Internship" | "Research" | "Role" | "Training";
  points: string[];
  stack: string[];
};

export type Education = {
  slug: string;
  degree: string;
  school: string;
  period: string;
  grade: string;
  note: string;
  courses: string[];
};

export type Cert = {
  title: string;
  issuer: string;
  when: string;
  score?: string;
  detail?: string;
};

export const profile = {
  name: "Suyash Mishra",
  handle: "onlysuyash",
  initials: "SM",
  title: "PhD Scholar, CSE @ IIT Madras · Systems for AI",
  location: "India",
  siteUrl: "https://mishrasuyash.vercel.app",
  photo: "/suyash.jpg",
  /** Path to a current CV PDF in /public. Leave null to hide every resume button. */
  resume: null as string | null,
  email: "contact@suyashmishra.com",
  social: {
    github: { label: "GitHub", handle: "mishra-suyash", href: "https://github.com/mishra-suyash" },
    linkedin: { label: "LinkedIn", handle: "onlysuyash", href: "https://www.linkedin.com/in/onlysuyash" },
    email: { label: "Email", handle: "contact@suyashmishra.com", href: "mailto:contact@suyashmishra.com" },
  },
  tagline: "I make AI systems fast, efficient and grounded in research.",
  summary:
    "PhD scholar in Computer Science & Engineering at IIT Madras. My research sits at the intersection of AI and systems: the performance and energy efficiency of AI inference stacks, from the operating system's network stack up through compilers and runtimes, with a focus on agentic workloads.",
  bio: [
    "I study LLM-driven agents that chain model calls, tool use and network I/O, and the ways they stress systems that traditional inference benchmarks never capture.",
    "My background is in machine learning. I authored a preprint (Research Square, Feb 2026) on tokenization inefficiencies in LLMs for Devanagari Hindi. Understanding the workload matters as much as optimising the machine running it.",
    "I also serve as a Teaching Assistant for CS3500 Operating Systems at IIT Madras, supporting the xv6 kernel labs. My long-term goal is to build AI systems that are fast, efficient and rigorously studied, and to help create the infrastructure that makes agentic AI practical at scale.",
  ],
  facts: [
    { label: "GATE CSE 2026", value: "AIR 227", sub: "score 834" },
    { label: "GATE CSE 2025", value: "AIR 1144", sub: "score 710" },
    { label: "B.Tech CGPA", value: "8.37", sub: "IIIT Manipur" },
    { label: "Preprint", value: "2026", sub: "Research Square" },
  ],
  now: [
    "PhD research: performance & energy of agentic AI workloads and inference stacks",
    "Teaching Assistant, CS3500 Operating Systems (xv6 kernel labs)",
  ],
  interests: ["Agentic workloads", "OS network stacks", "Inference performance", "Indic NLP & tokenization", "Energy efficiency"],
} as const;

export const education: Education[] = [
  {
    slug: "phd-iit-madras",
    degree: "Ph.D. in Computer Science",
    school: "IIT Madras",
    period: "Jun 2026 - Present",
    grade: "Research scholar",
    note: "Systems for AI: agentic workloads, OS network stacks, inference performance",
    courses: ["AI inference stacks", "Agentic workloads", "OS network stack", "Energy efficiency", "Compilers & runtimes"],
  },
  {
    slug: "btech-iiit-manipur",
    degree: "B.Tech. in Computer Science & Engineering",
    school: "IIIT Manipur",
    period: "2022 - 2026",
    grade: "CGPA 8.37",
    note: "Indian Institute of Information Technology Senapati, Manipur",
    courses: ["Operating Systems", "Computer Networks", "Data Communication & IP", "Design & Analysis of Algorithms", "Theory of Computing", "Compiler Design", "Artificial Intelligence", "Database Management Systems"],
  },
  {
    slug: "bs-iit-madras",
    degree: "B.S. in Data Science & Applications",
    school: "IIT Madras",
    period: "2022 - 2027",
    grade: "CGPA 7.16",
    note: "Online degree programme, pursued alongside the B.Tech",
    courses: ["Machine Learning Foundations", "Machine Learning Techniques", "Machine Learning Practice", "Statistics for Data Science I & II", "Mathematics for Data Science I"],
  },
];

export const experience: Experience[] = [
  {
    slug: "phd",
    role: "PhD Scholar, Computer Science",
    org: "IIT Madras",
    place: "Chennai, India",
    period: "Jun 2026 - Present",
    kind: "Research",
    points: [
      "Studying the performance and energy efficiency of AI inference stacks, from the OS network stack through compilers and runtimes.",
      "Focus on agentic workloads: LLM-driven agents chaining model calls, tool use and network I/O that stress systems in ways standard inference benchmarks miss.",
    ],
    stack: ["Systems for AI", "Inference performance", "OS networking"],
  },
  {
    slug: "ta-cs3500",
    role: "Teaching Assistant, CS3500 Operating Systems",
    org: "IIT Madras",
    place: "Chennai, India",
    period: "2026 - Present",
    kind: "Role",
    points: ["Supporting the xv6 kernel labs for the Operating Systems course: locks, concurrency and kernel internals."],
    stack: ["xv6", "C", "Operating systems", "Kernel labs"],
  },
  {
    slug: "iiitm-research",
    role: "Research Intern",
    org: "IIIT Manipur",
    place: "Manipur, India",
    period: "May 2025 - Jun 2025",
    kind: "Research",
    points: [
      "Built a GPT-based next-word prediction model for Roman Hindi and a pipeline combining Hindi transliteration with language generation.",
      "Fine-tuned GPT-2 on a custom Roman Hindi dataset; evaluated with perplexity and accuracy. This work led into the tokenization-inefficiency study of Devanagari Hindi.",
    ],
    stack: ["PyTorch", "Hugging Face", "SentencePiece", "GPT-2"],
  },
  {
    slug: "cdac",
    role: "Cybersecurity Intern",
    org: "C-DAC Noida (Cyber Gyan Project)",
    place: "Remote, India",
    period: "Sep 2024 - Oct 2024 · Jan 2025 - Mar 2025",
    kind: "Internship",
    points: [
      "Completed two programmes in Ethical Hacking & Penetration Testing under the Ministry of Electronics & IT's scientific society.",
      "Implemented and automated Man-in-the-Middle attacks (ARP poisoning, SSL stripping) in a controlled lab with arpspoof and Wireshark, analysing insecure network setups.",
    ],
    stack: ["Wireshark", "arpspoof", "Linux", "Networking"],
  },
];

const gh = (repo: string): Link => ({ label: "Code", href: `https://github.com/mishra-suyash/${repo}` });

export const projects: Project[] = [
  {
    slug: "tokenization-hindi",
    name: "Tokenization in Devanagari Hindi",
    tagline: "Why LLMs waste tokens on Hindi.",
    description:
      "Preprint (Research Square, Feb 2026) on tokenization inefficiencies in LLMs for Devanagari Hindi. Grew out of Roman-Hindi next-word prediction work with SentencePiece tokenizers and GPT-2.",
    tags: ["Tokenization", "Indic NLP", "SentencePiece", "LLMs"],
    category: "AI/ML",
    year: "2026",
    links: [],
    featured: true,
  },
  {
    slug: "roman-gpt",
    name: "Roman GPT Research",
    tagline: "Next-word prediction for Roman Hindi.",
    description:
      "Multilingual next-word prediction and romanisation as a computational bridge for LLMs, focused on Hindi and other Indic languages. SentencePiece tokenisation, LSTM and GPT-based models, evaluated on perplexity and accuracy.",
    tags: ["PyTorch", "Hugging Face", "SentencePiece", "GPT-2"],
    category: "AI/ML",
    year: "2025",
    links: [gh("hindi_next_word")],
    featured: true,
  },
  {
    slug: "multimodal-emotion",
    name: "Multimodal Emotion & Sentiment Recognition",
    tagline: "Video + text + audio, fused.",
    description:
      "B.Tech project. A late-fusion model combining ResNet3D (video), BERT (text) and a CNN (audio) with separate heads for emotion and sentiment on the MELD dataset. Served through a FastAPI backend with a Flask UI.",
    tags: ["PyTorch", "Transformers", "ResNet3D", "FastAPI", "Flask"],
    category: "AI/ML",
    year: "2025",
    links: [],
    featured: true,
  },
  {
    slug: "rag-medical-chatbot",
    name: "RAG Medical Chatbot",
    tagline: "Ask your PDFs, get grounded answers.",
    description:
      "A full-stack Retrieval-Augmented Generation chatbot: LangChain ingests medical PDFs, Pinecone handles vector search, and Groq-hosted LLaMA 3 generates answers, all behind a FastAPI backend.",
    tags: ["LangChain", "Pinecone", "Groq", "LLaMA 3", "FastAPI"],
    category: "AI/ML",
    year: "2025",
    links: [],
  },
  {
    slug: "audio-cnn",
    name: "Audio Classification & CNN Visualiser",
    tagline: "See what the network hears.",
    description:
      "An end-to-end audio classification pipeline built on a custom PyTorch ResNet, deployed as a serverless FastAPI backend on Modal, with a Next.js dashboard for real-time inference and feature-map visualisation.",
    tags: ["PyTorch", "Modal", "FastAPI", "Next.js"],
    category: "AI/ML",
    year: "2025",
    links: [gh("audio-cnn-visualiser")],
  },
  {
    slug: "focusos",
    name: "FocusOS",
    tagline: "A research operating system for focused academic work.",
    description:
      "A Next.js dashboard for a research scholar's workday: courses, paper reading, day planning, focus sessions, reviews and analytics, backed by Firestore. Built for my own PhD workflow.",
    tags: ["Next.js", "TypeScript", "Firestore", "Vercel"],
    category: "Web",
    year: "2026",
    links: [{ label: "Live", href: "https://focus-os-wine.vercel.app" }, gh("focusOS")],
  },
  {
    slug: "mitm-lab",
    name: "MITM Attack Simulation",
    tagline: "ARP poisoning & SSL stripping, in a lab.",
    description:
      "Hands-on Man-in-the-Middle simulation in a controlled network built during the C-DAC Ethical Hacking programme, intercepting and analysing traffic with arpspoof and Wireshark to study how insecure network stacks leak.",
    tags: ["Wireshark", "arpspoof", "Linux", "Networking"],
    category: "Security",
    year: "2024",
    links: [],
  },
  {
    slug: "lan-chat",
    name: "LAN Chat Application",
    tagline: "Sockets and MQTT in one desktop app.",
    description:
      "A Java Swing desktop chat app for LAN communication: raw TCP sockets for direct messaging, MQTT for pub-sub, JWT-authenticated clients and a server GUI, with text and image messages.",
    tags: ["Java", "TCP sockets", "MQTT", "JWT"],
    category: "Systems",
    year: "2024",
    links: [gh("chatapp_java")],
  },
];

export const skills: { group: string; items: string[] }[] = [
  { group: "Systems & OS", items: ["xv6", "Linux", "Operating systems", "Network stack", "Concurrency & locks", "Wireshark", "arpspoof"] },
  { group: "AI / ML", items: ["PyTorch", "Transformers", "Hugging Face", "LangChain", "scikit-learn", "NumPy", "Pandas"] },
  { group: "Languages", items: ["Python", "C", "C++", "Java", "TypeScript", "SQL", "Bash"] },
  { group: "Tools", items: ["Git", "Docker", "AWS", "FastAPI", "Flask", "Next.js", "Pinecone", "Modal", "MLflow", "LaTeX"] },
];

export const certs: Cert[] = [
  { title: "Ethical Hacking & Penetration Testing", issuer: "C-DAC Noida · Cyber Gyan", when: "Jan - Mar 2025", detail: "Virtual internship & training" },
  { title: "Ethical Hacking & Penetration Testing", issuer: "C-DAC Noida · Cyber Gyan", when: "Sep - Oct 2024", detail: "Virtual internship & training" },
  { title: "Data Analytics with Python", issuer: "NPTEL", when: "Jan - Apr 2025", score: "75%", detail: "12-week course" },
];

export const achievements: { title: string; detail: string }[] = [
  { title: "GATE CSE 2026 - AIR 227", detail: "Score 834 in Computer Science & Information Technology." },
  { title: "GATE CSE 2025 - AIR 1144", detail: "Score 710 in Computer Science & Information Technology." },
  { title: "Preprint: Devanagari Hindi tokenization", detail: "Tokenization inefficiencies in LLMs for Devanagari Hindi (Research Square, Feb 2026)." },
  { title: "Teaching Assistant, CS3500 OS", detail: "Supporting the xv6 kernel labs at IIT Madras." },
];

export const quotes = [
  "Understanding the workload matters as much as optimising the machine.",
  "Premature optimisation is the root of all evil. - Knuth",
  "Make it work, make it right, make it fast. In that order.",
  "An agent is just a loop with a network socket and ambition.",
  "The best benchmark is the one that looks like your workload.",
  "A good model is just a good dataset in a trench coat.",
  "There are only two hard things in CS: cache invalidation, naming things, and off-by-one errors.",
];

export const findProject = (q: string) =>
  projects.find((p) => p.slug === q.toLowerCase() || p.name.toLowerCase().includes(q.toLowerCase()));
