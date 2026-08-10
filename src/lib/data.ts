// Complete authentic data for N. Sri Krishna Sowri

export const person = {
  name: "N. Sri Krishna Sowri",
  first: "Sri Krishna",
  last: "Sowri",
  monogram: "NK",
  title: "Software Developer & Systems Builder",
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
  "I'm N. Sri Krishna Sowri, an Electronics & Communication Engineering undergraduate at CBIT, Hyderabad, currently working as a paid Software Development Intern at CES Neosilica.",
  "My work spans high-performance backend systems, cybersecurity graph databases, and applied computer vision. On the backend, I architect scalable APIs with Python, FastAPI, and managed openCypher graph databases (CognoDB Cloud). In computer vision, I build industrial anomaly detection pipelines with YOLOv8 and YOLOv11.",
  "I love taking complex systems from architectural concept to live production deployment — having independently shipped ShieldGraph (a 3D supply chain vulnerability analyzer) and BlockProof (a live blockchain document ledger).",
] as const;

export const strengths = ["System Design", "Problem Solving", "Ownership", "Rapid Iteration", "Deployment"] as const;

export const aboutFacts = [
  { icon: "graduation", title: "Education", body: "B.E. ECE · CBIT Hyderabad · 2023–2027 · CGPA 7.5" },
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
    col1Img1: "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055344_5eff02e0-87a5-41ce-b64f-eb08da8f33db.png&w=1280&q=85",
    col1Img2: "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055431_11d841fd-8b41-46a5-82e4-b04f2407a7d8.png&w=1280&q=85",
    col2Img: "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055451_e317bf2d-28d4-48cc-86b0-6f72f25b6327.png&w=1280&q=85",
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
    col1Img1: "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055654_911201c5-36d9-4bc6-bac7-331adfce159f.png&w=1280&q=85",
    col1Img2: "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055723_5ceda0b8-d9c2-4665-b2e3-83ba19ba76d1.png&w=1280&q=85",
    col2Img: "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055753_adc5dcbd-a8e6-49c0-b43a-9b030d835cea.png&w=1280&q=85",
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
    col1Img1: "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055759_963cfb0b-4bd1-4b0f-9d0a-09bd6cf95b2f.png&w=1280&q=85",
    col1Img2: "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_060108_438f781a-9846-4dcc-89ab-c4e6cb830f5b.png&w=1280&q=85",
    col2Img: "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055818_9d062121-ad7e-46b9-999a-1a6a692ef1ee.png&w=1280&q=85",
  },
] as const;
