export const profile = {
  name: "Your Name",
  role: "Full-Stack Web Developer",
  tagline:
    "I build clean, fast web apps that make everyday school and business processes easier.",
  email: "you@example.com",
  github: "https://github.com/your-username",
  linkedin: "https://linkedin.com/in/your-username",
  resume: "/resume.pdf", // put resume.pdf inside /public
  photo: "/me.webp", // put me.webp inside /public (or set to "" to hide)
  formEndpoint: "https://formspree.io/f/your-form-id", // from formspree.io
};

export const about = [
  "I'm a 4th-year BS Information Technology student, expecting to graduate in 2027. I enjoy turning real problems into working software, from database design to polished interfaces.",
  "My focus areas are web development, UI/UX, and databases. I'm looking for a junior developer role or OJT/internship where I can ship real features and learn from a team.",
];

export const skills = {
  Languages: ["JavaScript", "Python", "PHP", "Java", "SQL"],
  "Frameworks & Libraries": ["React", "Node.js", "Laravel", "Tailwind CSS"],
  "Tools & Platforms": ["Git/GitHub", "Figma", "Firebase", "Linux", "Docker"],
};

export const projects = [
  {
    title: "Capstone: Your Capstone Title",
    summary:
      "A one- or two-sentence description of what it does and who it's for.",
    role: "Lead Developer (team of 4)",
    tags: ["React", "Node.js", "MySQL"],
    image: "/projects/capstone.webp",
    demo: "https://example.com",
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
    type: "OJT",
    title: "Web Developer Intern — Company Name",
    period: "Jun – Aug 2026 (240 hrs)",
    points: [
      "Built X feature that did Y for Z users.",
      "Fixed N bugs and improved page load time by about X%.",
      "Collaborated with the team using Git and weekly code reviews.",
    ],
  },
  {
    type: "Leadership",
    title: "Officer — Your Org Name",
    period: "2025 – Present",
    points: ["Led the team's website redesign and event registration system."],
  },
  {
    type: "Certification",
    title: "Relevant Certification (e.g. Cisco, AWS, Google)",
    period: "2026",
    points: [],
  },
];