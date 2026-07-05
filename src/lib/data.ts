// All content is sourced directly from N. Sri Krishna Sowri's resume.
// Edit values here to update the entire site.

export const person = {
  name: "N. Sri Krishna Sowri",
  first: "Sri Krishna",
  last: "Sowri",
  monogram: "NK",
  title: "Software Developer",
  roles: [
    "Software Developer",
    "Computer Vision Engineer",
    "Backend Developer · Python · FastAPI",
    "Full-Stack Builder",
    "YOLO Object Detection",
  ],
  tagline:
    "ECE undergraduate and paid Software Development Intern building across backend systems and applied computer vision — from a live blockchain document-verification platform to an industrial thermal-imaging pipeline for solar-panel hotspot detection.",
  location: "Hyderabad, Telangana, India",
  email: "srikrishnasowri0000@gmail.com",
  phone: "+91 98496 66197",
  phoneHref: "+919849666197",
  photo: "/profile.png", // drop your headshot here → falls back to monogram if missing
  resume: "/resume.pdf",
  links: {
    github: "https://github.com/srikrishna0603",
    linkedin: "https://linkedin.com/in/srikrishnasowri",
    blockproof: "https://blockproof-frontend.vercel.app",
  },
} as const;

export const stats = [
  { value: 7.2, decimals: 1, label: "CGPA / 10" },
  { value: 1, decimals: 0, label: "Live full-stack system" },
  { value: 2, decimals: 0, label: "YOLO CV pipelines" },
  { value: 2027, decimals: 0, label: "Graduation year", isYear: true },
] as const;

export const aboutParas = [
  "I'm N. Sri Krishna Sowri, a final-year Electronics & Communication Engineering undergraduate at CBIT, Hyderabad, currently working as a paid Software Development Intern at CES Neosilica.",
  "My work spans two worlds. On the backend, I build and deploy applications with Python and FastAPI. In applied computer vision, I own end-to-end object detection workflows with YOLOv8 and YOLOv11 — from data labeling through model testing and deployment.",
  "Outside of work, I independently architected and shipped BlockProof, a live full-stack blockchain-based document verification system. I care about clean architecture, real deployment, and solving problems that actually reach production.",
] as const;

export const strengths = ["Problem Solving", "Ownership", "Rapid Iteration", "Deployment", "Discipline"] as const;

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
    name: "BlockProof",
    sub: "Blockchain-Based Document Verification · Full-Stack · 2026",
    blurb:
      "A full-stack document verification system using SHA-256 cryptographic hashing and a blockchain-inspired immutable ledger — conceptualized, built, and deployed independently.",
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
    source: "https://github.com/srikrishna0603",
  },
] as const;

export const skills = [
  {
    cat: "Languages",
    warm: false,
    items: [
      { name: "Python", level: "Advanced", w: 88 },
      { name: "Java", level: "Proficient", w: 72 },
      { name: "JavaScript", level: "Working", w: 60 },
    ],
  },
  {
    cat: "Web & Backend",
    warm: false,
    items: [
      { name: "FastAPI", level: "Advanced", w: 85 },
      { name: "REST APIs", level: "Proficient", w: 80 },
      { name: "HTML5 & CSS3", level: "Proficient", w: 78 },
    ],
  },
  {
    cat: "Computer Vision",
    warm: true,
    items: [
      { name: "YOLOv8 / YOLOv11", level: "Hands-on", w: 82 },
      { name: "Object Detection", level: "Hands-on", w: 80 },
      { name: "Image Annotation", level: "Proficient", w: 84 },
    ],
  },
  {
    cat: "Concepts & Tools",
    warm: false,
    items: [
      { name: "Data Structures & Algorithms", level: "Solid", w: 75 },
      { name: "Git & GitHub", level: "Proficient", w: 80 },
      { name: "Vercel & Render", level: "Deployment", w: 76 },
    ],
  },
] as const;

export const achievements = [
  { icon: "medal", gold: true, title: "Gold Medalist", body: "Mathematics Olympiad" },
  { icon: "zap", gold: false, title: "Nexathon 2026", body: "Hackathon Participant — Blockchain Track" },
  { icon: "trophy", gold: false, title: "Kho Kho Champion", body: "Winner — School House Team Championship" },
  { icon: "globe", gold: false, title: "Volleyball Runner-Up", body: "Inter-School Team Competition" },
  { icon: "users", gold: false, title: "Sports Club, CBIT", body: "Active Member (2023–Present) — inter-institutional events" },
  { icon: "activity", gold: false, title: "Discipline & Teamwork", body: "Balancing college sports with academics and internship" },
] as const;

export const education = [
  { when: "2023 — 2027", org: "Chaitanya Bharathi Institute of Technology", detail: "B.E. in Electronics & Communication Engineering · CGPA 7.2 / 10" },
  { when: "2020 — 2022", org: "FIITJEE Junior College", detail: "Intermediate — Mathematics, Physics, Chemistry (MPC)" },
  { when: "2020", org: "FIITJEE World School", detail: "Secondary Education — Class 10" },
] as const;

export const profiles = [
  { name: "GitHub", handle: "@srikrishna0603", href: person.links.github, live: true },
  { name: "LinkedIn", handle: "in/srikrishnasowri", href: person.links.linkedin, live: true },
  { name: "BlockProof", handle: "Live deployment", href: person.links.blockproof, live: true },
  { name: "LeetCode", handle: "Add handle →", href: "#", live: false },
  { name: "CodeChef", handle: "Add handle →", href: "#", live: false },
  { name: "GeeksforGeeks", handle: "Add handle →", href: "#", live: false },
] as const;

export const nav = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Awards", href: "#achievements" },
  { label: "Contact", href: "#contact" },
] as const;
