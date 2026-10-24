// Complete authentic data for N. Sri Krishna Sowri

export const person = {
  name: "N. Sri Krishna Sowri",
  first: "Sri Krishna",
  last: "Sowri",
  monogram: "NK",
  title: "Software Developer & Systems Builder",
  roles: [
    "Founder & Product Engineer · ATHENA",
    "Software Developer",
    "Cybersecurity & Graph Systems",
    "Backend Developer · Python · FastAPI",
    "Computer Vision Engineer",
    "Full-Stack Builder",
  ],
  tagline:
    "ECE undergraduate and product engineer building ATHENA, a source-grounded research and study workspace, alongside backend systems, graph intelligence, and applied computer vision.",
  location: "Hyderabad, Telangana, India",
  email: "srikrishnasowri0000@gmail.com",
  phone: "+91 98496 66197",
  phoneHref: "+919849666197",
  photo: "/sowri-portrait.png",
  resume: "/resume.pdf",
  links: {
    github: "https://github.com/srikrishna0603",
    linkedin: "https://linkedin.com/in/srikrishnasowri",
    shieldgraph: "https://shield-graph.vercel.app",
    blockproof: "https://blockproof-frontend.vercel.app",
    loomShieldGraph: "https://www.loom.com/share/5afe4be86c164796bbec29df1a6ff330",
  },
} as const;

export const stats = [
  { value: 7.5, decimals: 1, label: "CGPA / 10", sub: "CBIT Hyderabad" },
  { value: 2, decimals: 0, label: "Live Systems", sub: "Production Deployed" },
  { value: 2, decimals: 0, label: "YOLO CV Pipelines", sub: "YOLOv8 & YOLOv11" },
  { value: 2027, decimals: 0, label: "Graduation", sub: "B.E. ECE", isYear: true },
] as const;

export const aboutHeading = "Engineer at the intersection of vision, backend, and systems.";

export const aboutParas = [
  "I'm N. Sri Krishna Sowri, a Software Engineer and final-year Electronics & Communication Engineering undergraduate at CBIT, Hyderabad.",
  "I'm the founder and product engineer behind ATHENA, a pre-launch source-grounded workspace that brings private documents, inspectable evidence, and structured study tools into one focused workflow.",
  "I'm currently a paid Software Development Intern at CES Neosilica, where I build backend systems and APIs with Python & FastAPI.",
  "I also engineer computer vision pipelines with YOLOv8 & YOLOv11 — from dataset annotation to edge deployment — as a technical differentiator alongside core backend work. Let's build something incredible together!",
] as const;

export const strengths = ["System Design", "Problem Solving", "Ownership", "Rapid Iteration", "Deployment"] as const;

export const aboutFacts = [
  { icon: "graduation", title: "Education", body: "B.E. ECE · CBIT Hyderabad · 2023–2027 · CGPA 7.5" },
  { icon: "briefcase", title: "Current build", body: "Founder & Product Engineer · ATHENA · 2026–Present" },
  { icon: "target", title: "Engineering focus", body: "Source-grounded AI workflows, backend systems, graph intelligence and applied computer vision." },
  { icon: "award", title: "Recognition", body: "Gold Medalist, Mathematics Olympiad · Nexathon 2026 hackathon participant" },
] as const;

export const experience = [
  {
    when: "2026 — PRESENT · FOUNDER / PRODUCT ENGINEER",
    org: "ATHENA",
    role: "Founder & Product Engineer — Source-grounded research workspace",
    tech: ["Python", "FastAPI", "React", "PostgreSQL", "Redis", "Object Storage", "RAG", "Citations"],
    points: [
      "Building a pre-launch workspace for students, researchers and teams to work from private source material with inspectable passages and grounded study workflows.",
      "Implemented source search, citation inspection, study-kit generation, quizzes, flashcards, extraction and exam-pattern analysis with uncertainty-aware product copy.",
      "Added server-side plan entitlements, Redis-backed quotas, provider cost reservations and a fail-closed cost kill switch for future metered AI features.",
      "Maintaining a reviewed release candidate with explicit beta gates; external access remains closed until staging, recovery, provider and founder-acceptance evidence is complete.",
    ],
  },
  {
    when: "JUN 2026 — SEP 2026 · PAID INTERNSHIP",
    org: "CES Neosilica",
    role: "Software Development Intern — Backend & Computer Vision",
    tech: ["Python", "FastAPI", "YOLOv8", "YOLOv11", "Object Detection", "Image Annotation"],
    points: [
      "Learned Python and FastAPI from fundamentals to advanced application, building and deploying multiple small backend applications end-to-end.",
      "Annotated and test-ran a 4-dial meter detection dataset with YOLOv8, owning the full object-detection workflow from data labeling through model testing.",
      "Currently building a thermal-imaging computer vision pipeline with YOLOv11 to detect hotspots and anomalies on solar panels — a real-world industrial inspection use case.",
      "Working in a live, service-based company environment on production-oriented projects, with strong performance opening the possibility of a full-time conversion offer.",
    ],
  },
] as const;

export const toolkit = [
  {
    category: "// LANGUAGES & FRAMEWORKS",
    items: [
      { name: "Python", level: "Advanced" },
      { name: "FastAPI / REST APIs", level: "Advanced" },
      { name: "JavaScript / React", level: "Proficient" },
      { name: "Java", level: "Proficient" },
    ],
  },
  {
    category: "// DATABASES & GRAPH SYSTEMS",
    items: [
      { name: "CognoDB Cloud / Neo4j", level: "Advanced" },
      { name: "openCypher & Bolt Protocol", level: "Advanced" },
      { name: "Graph Data Modeling", level: "Proficient" },
      { name: "SQL & Relational DBs", level: "Solid" },
    ],
  },
  {
    category: "// COMPUTER VISION & AI",
    items: [
      { name: "YOLOv8 / YOLOv11", level: "Hands-on" },
      { name: "Object Detection", level: "Hands-on" },
      { name: "Image Annotation", level: "Proficient" },
    ],
  },
  {
    category: "// FRONTEND, 3D & DEVOPS",
    items: [
      { name: "Three.js / WebGL", level: "Proficient" },
      { name: "Git & GitHub", level: "Proficient" },
      { name: "Vercel & Cloud Deployments", level: "Deployment" },
    ],
  },
] as const;

export const achievements = [
  { icon: "medal", gold: true, title: "Gold Medalist", body: "Mathematics Olympiad" },
  { icon: "shield", gold: true, title: "ShieldGraph Launch", body: "Built full-stack graph vulnerability intelligence platform" },
  { icon: "zap", gold: false, title: "Nexathon 2026", body: "Hackathon Participant — Blockchain Track" },
  { icon: "trophy", gold: false, title: "Kho Kho Champion", body: "Winner — School House Team Championship" },
  { icon: "globe", gold: false, title: "Volleyball Runner-Up", body: "Inter-School Team Competition" },
  { icon: "users", gold: false, title: "Sports Club, CBIT", body: "Active Member (2023–Present) — inter-institutional events" },
] as const;

export const education = [
  { when: "2023 — 2027", org: "Chaitanya Bharathi Institute of Technology", detail: "B.E. in Electronics & Communication Engineering · CGPA 7.5 / 10" },
  { when: "2020 — 2022", org: "FIITJEE Junior College", detail: "Intermediate — Mathematics, Physics, Chemistry (MPC)" },
  { when: "2020", org: "FIITJEE World School", detail: "Secondary Education — Class 10" },
] as const;

export const profiles = [
  { name: "GitHub", handle: "@srikrishna0603", href: person.links.github, live: true },
  { name: "LinkedIn", handle: "in/srikrishnasowri", href: person.links.linkedin, live: true },
  { name: "ShieldGraph", handle: "Live 3D Graph App", href: person.links.shieldgraph, live: true },
  { name: "BlockProof", handle: "Live deployment", href: person.links.blockproof, live: true },
] as const;

export const nav = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Domains", href: "#services" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
] as const;

export const skills = toolkit;

export const projects = [
  {
    num: "01",
    category: "Cybersecurity & Graph Intelligence",
    name: "ShieldGraph",
    sub: "Software Supply Chain & Vulnerability Blast Radius Engine · 2026",
    blurb:
      "A full-stack graph intelligence platform to analyze transitive software supply chain vulnerabilities across distributed microservices, replacing slow SQL recursive CTE joins with constant-time openCypher multi-hop path traversals.",
    features: [
      "openCypher on CognoDB Cloud (Bolt Protocol)",
      "Variable-depth transitive traversals (2–5 hops)",
      "3D Force-directed WebGL canvas (Three.js)",
      "Zero-day CVE blast radius simulation",
      "One-click patch remediation simulator",
      "Python FastAPI backend with connection pooling",
    ],
    stack: ["Python", "FastAPI", "CognoDB Cloud", "openCypher", "Three.js 3D", "React", "Vercel"],
    live: "https://shield-graph.vercel.app",
    source: "https://github.com/srikrishna0603/shield-graph",
    video: "https://www.loom.com/share/5afe4be86c164796bbec29df1a6ff330",
    col1Img1: "/projects/shieldgraph-landing.png",
    col1Img2: "/projects/shieldgraph-cves.png",
    col2Img: "/projects/shieldgraph-3d.png",
  },
  {
    num: "02",
    category: "Blockchain & Cryptographic Systems",
    name: "BlockProof",
    sub: "Blockchain-Based Document Verification Ledger · 2026",
    blurb:
      "A full-stack document verification system using SHA-256 cryptographic hashing and an immutable blockchain ledger — conceptualized, built, and deployed independently.",
    features: [
      "SHA-256 cryptographic document hashing",
      "Immutable tamper-proof ledger storage",
      "REST upload & instant verification APIs",
      "Split frontend & backend cloud deployment",
      "Clean dark UI with live verification status",
    ],
    stack: ["Node.js", "Express.js", "JavaScript", "HTML5", "CSS3", "SHA-256", "Vercel", "Render"],
    live: "https://blockproof-frontend.vercel.app",
    source: "https://github.com/srikrishna0603/blockproof-project",
    col1Img1: "/projects/blockproof-console.png",
    col1Img2: "/projects/blockproof-hero.png",
    col2Img: "/projects/blockproof-hero.png",
  },
  {
    num: "03",
    category: "Computer Vision & Deep Learning",
    name: "SolarVision & MeterVision",
    sub: "Industrial Thermal Anomaly & 4-Dial Meter CV Pipelines · 2026",
    blurb:
      "Industrial computer vision pipelines engineered at CES Neosilica using YOLOv8 & YOLOv11 for automated hotspot anomaly detection on solar panels and 4-dial meter telemetry inspection.",
    features: [
      "Thermal infrared image anomaly inspection",
      "YOLOv11 custom object detection training",
      "YOLOv8 4-dial analog meter reading pipeline",
      "Full dataset labeling, test-runs, and inference",
      "Designed for edge industrial IoT inspection",
    ],
    stack: ["Python", "YOLOv8", "YOLOv11", "OpenCV", "Roboflow", "Thermal Imaging"],
    live: "https://github.com/srikrishna0603",
    source: "https://github.com/srikrishna0603",
    col1Img1: "/projects/thermal-solar-inspection.jpg",
    col1Img2: "/projects/thermal-solar-inspection.jpg",
    col2Img: "/projects/yolov11-architecture.png",
  },
  {
    num: "04",
    category: "AI Product Engineering",
    name: "ATHENA",
    sub: "Source-grounded research & study workspace · 2026–Present",
    blurb:
      "A pre-launch workspace that keeps private source material, evidence inspection and structured study tools in one workflow. The product is in internal testing; the public beta is not open.",
    features: [
      "Account-scoped document workspace",
      "Source passage search and citation inspection",
      "Study kits, quizzes and flashcards",
      "Exam-pattern analysis with uncertainty language",
      "Plan entitlements, quotas and cost guardrails",
      "FastAPI backend with React frontend",
    ],
    stack: ["Python", "FastAPI", "React", "PostgreSQL", "Redis", "RAG", "Source citations"],
    live: "https://github.com/srikrishna0603/athena",
    source: "https://github.com/srikrishna0603/athena",
    col1Img1: "/projects/athena-dashboard.png",
    col1Img2: "/projects/athena-study-workspace.png",
    col2Img: "/projects/athena-login.png",
  },
] as const;
