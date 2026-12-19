export const profile = {
  name: "Brent Joseph M. Pagcaliwagan",
  role: "Junior Web Developer",
  location: "Batangas, PH",
  statusBadge: "OPEN TO FULL-TIME & JUNIOR ROLES",
  tagline:
    "I build clean, fast web apps that make everyday school and business processes easier.",
  email: "brentjosephpagcaliwagan14@gmail.com",
  github: "https://github.com/noctbrent",
  linkedin: "https://www.linkedin.com/in/brent-joseph-pagcaliwagan-0bb626385/",
  credly:
    "https://www.credly.com/users/brentjosephpagcaliwagan/edit/badges/credly",
  resume: "/resume.pdf", // put resume.pdf inside /public
  photo: "/avatar.jpg", // put avatar.jpg inside /public (or set to "" to hide)
  formEndpoint: "https://formspree.io/f/your-form-id", // from formspree.io
};

export const stats = [
  { value: "BS IT", label: "2027 Graduate" },
  { value: "OJT", label: "Ready / Tracked" },
  { value: "2", label: "Featured Builds" },
];

export const about = [
  "I'm a 4th-year BS Information Technology student, expecting to graduate in 2027. I enjoy turning real problems into working software, from database design to polished interfaces.",
  "My focus areas are web development, UI/UX, and databases. I'm looking for a junior developer role or OJT/internship where I can ship real features and learn from a team.",
];

export const skills = {
  Languages: ["JavaScript"],
  "Frameworks & Libraries": ["React", "Node.js", "Tailwind CSS"],
  "Tools & Platforms": ["Figma"],
};

export const skillMeta = {
  JavaScript: { category: "Frontend", note: "Core scripting" },
  React: { category: "Frontend", note: "UI & components" },
  "Tailwind CSS": { category: "Frontend", note: "Utility styling" },
  "Node.js": { category: "Backend", note: "Runtime & APIs" },
  Figma: { category: "Tools", note: "UI prototyping" },
};

export const projects = [
  {
    title:
      "Capstone: UB-Sining: A Web-Based Streaming Platform and VR-Integrated Virtual Cinema Hallway for Student Creative Showcases",
    summary:
      "UB-SINING is a platform to stream, showcase, and archive student films and creative work, so every project our students make gets discovered and remembered.",
    role: "Frontend Developer",
    tags: ["React", "Node.js", "PostgreSQL", "Tailwind CSS", "Blender", "Three.js"],
    image: "/projects/capstone.webp",
    demo: "https://ub-sining.vercel.app/",
    repo: "https://github.com/your-username/capstone",
  },
  {
    title: "Project Two",
    summary: "What it does, who it's for, and the problem it solves.",
    role: "Solo project",
    tags: ["Laravel", "Tailwind CSS"],
    image: "/projects/project-two.webp",
    demo: "https://example.com",
    repo: "https://github.com/your-username/project-two",
  },
  {
    title: "Project Three",
    summary: "What it does, who it's for, and the problem it solves.",
    role: "Frontend Developer",
    tags: ["React", "Firebase"],
    image: "/projects/project-three.webp",
    demo: "",
    repo: "https://github.com/your-username/project-three",
  },
];

export const timeline = [
  {
    type: "Badge",
    title: "Introduction to Cybersecurity — Cisco",
    period: "2026",
    image: "/certs/cisco-badge.png",
    url: "https://www.credly.com/badges/YOUR-BADGE-ID/public_url",
    points: [],
  },
];