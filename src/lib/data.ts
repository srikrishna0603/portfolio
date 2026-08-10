// All content is sourced directly from N. Sri Krishna Sowri's portfolio & resume.
// Edit values here to update the entire site.

export const person = {
  name: "N. Sri Krishna Sowri",
  first: "Sri Krishna",
  last: "Sowri",
  monogram: "NK",
  title: "Software Developer",
  roles: [
    "Software Developer",
    "Cybersecurity & Graph Systems",
    "Backend Developer · Python · FastAPI",
    "Computer Vision Engineer",
    "Full-Stack Builder",
  ],
  tagline:
    "ECE undergraduate and paid Software Development Intern building across backend systems, graph databases, and applied computer vision — from an openCypher supply-chain blast radius analyzer and a live blockchain document ledger to industrial thermal CV pipelines.",
  location: "Hyderabad, Telangana, India",
  email: "srikrishnasowri0000@gmail.com",
  phone: "+91 98496 66197",
  phoneHref: "+919849666197",
  photo: "/profile.png",
  resume: "/resume.pdf",
  links: {
    github: "https://github.com/srikrishna0603",
    linkedin: "https://linkedin.com/in/srikrishnasowri",
    shieldgraph: "https://shield-graph.vercel.app",
    blockproof: "https://blockproof-frontend.vercel.app",
  },
} as const;

export const stats = [
  { value: 7.2, decimals: 1, label: "CGPA / 10" },
  { value: 2, decimals: 0, label: "Live production systems" },
  { value: 2, decimals: 0, label: "YOLO CV pipelines" },
  { value: 2027, decimals: 0, label: "Graduation year", isYear: true },
] as const;

export const aboutParas = [
  "I'm N. Sri Krishna Sowri, an Electronics & Communication Engineering undergraduate at CBIT, Hyderabad, currently working as a paid Software Development Intern at CES Neosilica.",
  "My work spans high-performance backend systems, cybersecurity graph databases, and applied computer vision. On the backend, I architect scalable APIs with Python, FastAPI, and managed openCypher graph databases (CognoDB Cloud). In computer vision, I build industrial anomaly detection pipelines with YOLOv8 and YOLOv11.",
  "I love taking complex systems from architectural concept to live production deployment — having independently shipped ShieldGraph (a 3D supply chain vulnerability analyzer) and BlockProof (a live blockchain document ledger).",
] as const;

export const strengths = ["System Design", "Problem Solving", "Ownership", "Rapid Iteration", "Deployment"] as const;

export const aboutFacts = [
  { icon: "graduation", title: "Education", body: "B.E. ECE · CBIT Hyderabad · 2023–2027 · CGPA 7.2" },
  { icon: "briefcase", title: "Current role", body: "Software Development Intern (Paid) · CES Neosilica · Jun–Sep 2026" },
  { icon: "target", title: "Objective", body: "A Software Developer role where I can contribute, grow, and solve real engineering problems." },
  { icon: "award", title: "Recognition", body: "Gold Medalist, Mathematics Olympiad · Nexathon 2026 hackathon participant" },
] as const;

export const experience = [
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

export const projects = [
  {
    name: "ShieldGraph",
    sub: "Software Supply Chain & Vulnerability Blast Radius Engine · 2026",
    blurb:
      "A full-stack graph intelligence platform to analyze transitive software supply chain vulnerabilities across distributed microservice topologies, replacing slow SQL recursive CTE joins with constant-time openCypher path traversals.",
    visualCode: {
      cmd: "MATCH (s:Service)-[:DEPENDS_ON*1..5]->(p)-[:HAS_VULN]->(v)",
      line1: "traversal → 2-5 hops · index-free adjacency",
      line2: "blast-radius → 4 microservices compromised",
      status: "⚡ sub-15ms · CognoDB Cloud",
    },
    features: [
      "openCypher on CognoDB Cloud",
      "Multi-hop transitive traversals (2-5 hops)",
      "Interactive 3D WebGL force graph (Three.js)",
      "Zero-day CVE blast radius simulation",
      "One-click patch remediation simulator",
      "Official Neo4j Bolt protocol driver",
    ],
    stack: ["Python", "FastAPI", "CognoDB Cloud", "openCypher", "Bolt Protocol", "Three.js", "WebGL", "React", "Vercel"],
    live: "https://shield-graph.vercel.app",
    source: "https://github.com/srikrishna0603/shield-graph",
    video: "https://www.loom.com/share/5afe4be86c164796bbec29df1a6ff330",
  },
  {
    name: "BlockProof",
    sub: "Blockchain-Based Document Verification · Full-Stack · 2026",
    blurb:
      "A full-stack document verification system using SHA-256 cryptographic hashing and a blockchain-inspired immutable ledger — conceptualized, built, and deployed independently.",
    visualCode: {
      cmd: "$ upload contract.pdf",
      line1: "sha-256 → a3f1c9…8e02b7",
      line2: "ledger  → block #0x1f · immutable",
      status: "✓ authentic · untampered",
    },
    features: [
      "SHA-256 hashing",
      "Immutable ledger",
      "REST upload & verify APIs",
      "Responsive UI",
      "Real-time verification",
      "Split deployment",
    ],
    stack: ["Node.js", "Express.js", "JavaScript", "HTML5", "CSS3", "SHA-256", "Vercel", "Render", "Git"],
    live: "https://blockproof-frontend.vercel.app",
    source: "https://github.com/srikrishna0603/blockproof-project",
  },
] as const;

export const skills = [
  {
    cat: "Languages & Frameworks",
    warm: false,
    items: [
      { name: "Python", level: "Advanced", w: 90 },
      { name: "FastAPI / REST APIs", level: "Advanced", w: 88 },
      { name: "JavaScript / React", level: "Proficient", w: 80 },
      { name: "Java", level: "Proficient", w: 72 },
    ],
  },
  {
    cat: "Databases & Graph Systems",
    warm: true,
    items: [
      { name: "CognoDB Cloud / Neo4j", level: "Advanced", w: 86 },
      { name: "openCypher & Bolt Protocol", level: "Advanced", w: 85 },
      { name: "Graph Data Modeling", level: "Proficient", w: 82 },
      { name: "SQL & Relational DBs", level: "Solid", w: 78 },
    ],
  },
  {
    cat: "Computer Vision & AI",
    warm: true,
    items: [
      { name: "YOLOv8 / YOLOv11", level: "Hands-on", w: 84 },
      { name: "Object Detection", level: "Hands-on", w: 82 },
      { name: "Image Annotation", level: "Proficient", w: 84 },
    ],
  },
  {
    cat: "Frontend, 3D & DevOps",
    warm: false,
    items: [
      { name: "Three.js / WebGL", level: "Proficient", w: 80 },
      { name: "Git & GitHub", level: "Proficient", w: 85 },
      { name: "Vercel & Cloud Deployments", level: "Deployment", w: 82 },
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
  { when: "2023 — 2027", org: "Chaitanya Bharathi Institute of Technology", detail: "B.E. in Electronics & Communication Engineering · CGPA 7.2 / 10" },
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
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Awards", href: "#achievements" },
  { label: "Contact", href: "#contact" },
] as const;
