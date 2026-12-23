export type Discipline = "software" | "data-ai" | "design" | "qa";

export const DISCIPLINES: { id: Discipline | null; label: string }[] = [
  { id: null, label: "All disciplines" },
  { id: "software", label: "Software development" },
  { id: "data-ai", label: "Data & AI" },
  { id: "design", label: "Product design" },
  { id: "qa", label: "Quality assurance" },
];

/** Minimum years; 0 is any. */
export const EXPERIENCE_LEVELS = [
  { years: 0, label: "Any" },
  { years: 3, label: "3+ yrs" },
  { years: 6, label: "6+ yrs" },
];

export interface Specialist {
  id: string;
  name: string;
  role: string;
  disciplines: Discipline[];
  years: number;
  /** Shown as "3+ years". */
  orMore?: boolean;
  /** Short labels, used on the card and in the skill filter. */
  skills: string[];
  /** Longer list for the profile, when it says more than `skills`. */
  profileSkills?: string[];
  summary: string;
  photo: string;
}

export const SPECIALIST_LOCATION = "Nepal";
export const SPECIALIST_HOURS = "Australian business hours";

export const SPECIALISTS: Specialist[] = [
  {
    id: "sandesh",
    name: "Sandesh Pathak",
    role: "AI Technical Lead",
    disciplines: ["data-ai"],
    years: 7,
    orMore: true,
    skills: ["LLM Fine-Tuning", "AI Agents & RAG", "Model Evals", "Speech AI", "Full Stack"],
    profileSkills: [
      "LLM Training & Fine-Tuning (SFT, LoRA, PyTorch)",
      "AI Agents & RAG (LangGraph, MCP, Evals)",
      "Agent Trajectories & Model Evaluation",
      "Speech AI (Speech Recognition, Text-to-Speech, Speech-to-Text)",
      "Full Stack Engineering (Python, TypeScript, React, AWS)",
    ],
    summary: "Trains speech and text models, evaluates AI agents and deploys LLM agents and full-stack apps.",
    photo: "/assets/talent/sandesh.webp",
  },
  {
    id: "yanish",
    name: "Yanish",
    role: "Frontend Developer & Product Designer",
    disciplines: ["design", "software"],
    years: 3,
    orMore: true,
    skills: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Figma"],
    profileSkills: [
      "React",
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Figma",
      "UI/UX Design",
      "Brand & Graphic Design",
    ],
    summary: "Designs and builds accessible websites and booking platforms from wireframe to launch.",
    photo: "/assets/talent/yanish.webp",
  },
  {
    id: "bibhakta",
    name: "Bibhakta Lamsal",
    role: "Full-Stack Engineer",
    disciplines: ["software", "data-ai"],
    years: 2,
    skills: ["Next.js", "AI Integration", "React", "Node.js", "NestJS", "TypeScript"],
    profileSkills: [
      "Next.js",
      "AI Integration (LangChain, AI APIs)",
      "React",
      "Node.js",
      "NestJS",
      "TypeScript",
      "Deployment",
    ],
    summary: "Turns ideas into full-stack applications and integrates AI to make them more useful.",
    photo: "/assets/talent/bibhakta.webp",
  },
  {
    id: "praharsha",
    name: "Praharsha Adhikari",
    role: "QA Engineer",
    disciplines: ["qa", "software"],
    years: 2,
    skills: ["Node.js", "Manual Testing", "Test Design", "Automation", "Bug Reporting"],
    profileSkills: [
      "Node.js",
      "Reactive Software",
      "Manual Testing",
      "Test Design",
      "Nightly Automation",
      "Bug Reporting",
    ],
    summary: "Tests web apps and APIs manually and runs nightly checks to catch bugs before users do.",
    photo: "/assets/talent/praharsha.webp",
  },
  {
    id: "sushant",
    name: "Sushant KC",
    role: "Web Developer & Mobile App Developer",
    disciplines: ["software"],
    years: 1,
    orMore: true,
    skills: ["React", "React Native", "Next.js", "NestJS", "Python"],
    summary: "Turns ideas into scalable web and mobile apps using React, React Native and Next.js.",
    photo: "/assets/talent/sushant.webp",
  },
  {
    id: "avi",
    name: "Avi",
    role: "AI Engineer",
    disciplines: ["data-ai", "software"],
    years: 1,
    skills: ["Machine Learning", "Deep Learning", "Systems Programming", "Python", "Rust"],
    summary: "Builds machine learning models and writes efficient software to solve real-world problems.",
    photo: "/assets/talent/avi.webp",
  },
  {
    id: "yugesh",
    name: "Yugesh",
    role: "AI/ML Tech Lead",
    disciplines: ["data-ai"],
    years: 1,
    skills: ["Python", "PyTorch", "FastAPI", "LLMs", "Computer Vision"],
    profileSkills: [
      "Python",
      "PyTorch",
      "FastAPI",
      "LLMs",
      "Fine-Tuning",
      "Computer Vision",
      "Artificial Intelligence",
      "Machine Learning",
    ],
    summary: "Computer engineering graduate focused on AI research, model fine-tuning and computer vision.",
    photo: "/assets/talent/yugesh.webp",
  },
  {
    id: "kushal",
    name: "Kushal",
    role: "Full Stack Developer",
    disciplines: ["software"],
    years: 1,
    skills: ["Java", "Angular", "C++", "System Design", "UI/UX Design"],
    summary: "Builds full-stack applications with Java and Angular, from system design to the user interface.",
    photo: "/assets/talent/kushal.webp",
  },
];

export const OPEN_ROLES = [
  { name: "React", icon: "/assets/icons/tech/react.svg" },
  { name: "Node.js", icon: "/assets/icons/tech/nodejs.svg" },
  { name: "Python", icon: "/assets/icons/tech/python.svg" },
  { name: "ML & AI", icon: "/assets/icons/tech/ml-ai.svg" },
];
