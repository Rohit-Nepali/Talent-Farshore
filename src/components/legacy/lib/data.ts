/**
 * Page content for the homepage, ported from ../js/data.js (profiles,
 * problems, services, comparison rows) and the static copy in
 * ../index.html (clients, steps, FAQs, trust strip). Edit content here;
 * presentation lives in the components that consume it.
 */

export interface Profile {
  id: string;
  name: string;
  category: "software" | "cloud" | "data";
  role: string;
  years: number;
  prev: string;
  hours: string;
  skills: string[];
  bio: string;
  photo: string;
  /** Generated placeholder people, not real specialists (see bios). */
  sample?: boolean;
}

export const profiles: Profile[] = [
  {
    id: "anika",
    name: "Anika Shrestha",
    category: "software",
    role: "Senior Full-Stack Engineer",
    years: 6,
    prev: "Leapfrog Technology",
    hours: "10:00am – 6:00pm AEST",
    skills: ["React", "TypeScript", "Node.js", "PostgreSQL", "AWS", "GraphQL"],
    bio: "Anika has spent six years building multi-tenant B2B SaaS platforms, billing integrations, and internal analytics tools. She works directly inside client Slack and Linear workflows with clear, dependable written updates.",
    photo:
      "https://images.unsplash.com/photo-1607746882042-944635dfe10e?auto=format&fit=crop&crop=faces&w=800&h=1000&q=80",
  },
  {
    id: "rohan",
    name: "Rohan Adhikari",
    category: "cloud",
    role: "Senior Cloud & DevOps Engineer",
    years: 8,
    prev: "Cotiviti Nepal",
    hours: "9:30am – 5:30pm AEST",
    skills: ["AWS", "Terraform", "Kubernetes", "Docker", "GitHub Actions", "Linux"],
    bio: "Rohan designs resilient AWS infrastructure, CI/CD pipelines, and Kubernetes clusters for high-growth SaaS products. He has led SOC 2 readiness and zero-downtime database migrations for Australian and US teams.",
    photo:
      "https://images.unsplash.com/photo-1629425733761-caae3b5f2e50?auto=format&fit=crop&crop=faces&w=800&h=1000&q=80",
  },
  {
    id: "priya",
    name: "Priya Tamang",
    category: "data",
    role: "ML & Data Engineer",
    years: 5,
    prev: "Fusemachines",
    hours: "10:00am – 6:00pm AEST",
    skills: ["Python", "PyTorch", "FastAPI", "SQL", "dbt", "AWS"],
    bio: "Priya builds production LLM retrieval pipelines, document extraction workflows, and dbt/Snowflake analytics stacks. She translates product requirements into measurable model evaluations and clean APIs.",
    photo:
      "https://images.unsplash.com/photo-1618151313441-bc79b11e5090?auto=format&fit=crop&crop=faces&w=800&h=1000&q=80",
  },
  /* SAMPLE DATA. The three profiles below are generated placeholders, not
     real people: names, histories and bios are invented. */
  {
    id: "sabin",
    sample: true,
    name: "Sabin Gurung",
    category: "software",
    role: "Senior Mobile & React Native Engineer",
    years: 5,
    prev: "Mobile app studio",
    hours: "10:00am – 6:00pm AEST",
    skills: ["React Native", "TypeScript", "Expo", "React", "GraphQL", "Firebase"],
    bio: "Sabin builds and ships cross-platform mobile apps with React Native and Expo, from offline-first data sync to app store releases. He is comfortable owning a feature from design handoff to production monitoring.",
    photo:
      "https://images.unsplash.com/photo-1778692258270-bc0e80e975c0?auto=format&fit=crop&crop=faces&w=800&h=1000&q=80",
  },
  {
    id: "nisha",
    sample: true,
    name: "Nisha Karki",
    category: "software",
    role: "Frontend Engineer",
    years: 4,
    prev: "SaaS start-up",
    hours: "9:00am – 5:00pm AEST",
    skills: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Storybook", "Playwright"],
    bio: "Nisha builds accessible, component-driven interfaces in React and Next.js, and keeps design systems in step with Figma. She writes end-to-end tests alongside features rather than after them.",
    photo:
      "https://images.unsplash.com/photo-1726156619056-5de67024df67?auto=format&fit=crop&crop=faces&w=800&h=1000&q=80",
  },
  {
    id: "bikash",
    sample: true,
    name: "Bikash Thapa",
    category: "data",
    role: "Data & QA Automation Engineer",
    years: 7,
    prev: "Fintech platform",
    hours: "9:30am – 5:30pm AEST",
    skills: ["Python", "SQL", "Airflow", "Snowflake", "pytest", "Playwright"],
    bio: "Bikash builds reliable data pipelines in Airflow and Snowflake and the automated checks that guard them. He sets up regression suites that run in CI, so releases ship with evidence instead of hope.",
    photo:
      "https://images.unsplash.com/photo-1649433658557-54cf58577c68?auto=format&fit=crop&crop=faces&w=800&h=1000&q=80",
  },
];

/* Each problem drives one tab, one solution panel and one stacked card
   (mobile). `art` is a drawing in public/assets/problems/. */
export interface Problem {
  label: string;
  quote: string;
  title: string;
  body: string;
  meta: string;
  art: string;
  alt: string;
}

export const problems: Problem[] = [
  {
    label: "Talent recruitment",
    quote: "Our React role has been open for months.",
    title: "A shortlist of vetted engineers. You interview and choose.",
    body: "3–5 specialists who have passed technical and English screening, ready in 7–10 business days. You run the interviews and make the final call.",
    meta: "Shortlists in 7–10 business days",
    art: "/assets/problems/shortlist.svg",
    alt: "A row of five candidate profiles. The middle one is lifted out and marked as screened.",
  },
  {
    label: "Staff augmentation",
    quote: "We need more hands, not more payroll and HR admin.",
    title: "We handle contracts, payroll and HR. You get one monthly invoice in AUD.",
    body: "Your engineer works inside your tools and rituals. We take care of local employment, tax, leave and statutory benefits in Nepal.",
    meta: "Payroll, tax and leave handled",
    art: "/assets/problems/augmentation.svg",
    alt: "A team of four on a shared sprint board, joined by two new engineers from the second sprint.",
  },
  {
    label: "Product development",
    quote: "We need an AI feature built, not another hire.",
    title: "Scoped, built and tested against your requirements before handover.",
    body: "Software, API integrations and AI/ML features delivered by milestone or sprint, with code in your repositories from day one.",
    meta: "Fixed milestones or sprints",
    art: "/assets/problems/product.svg",
    alt: "A product screen half built and half still in blueprint, with milestones along the bottom.",
  },
  {
    label: "Included with every hire",
    quote: "What if they leave?",
    title: "We find a replacement and help with the handover.",
    body: "Every engagement includes our replacement guarantee, with no additional recruitment fee and a coordinated knowledge handover.",
    meta: "Included with every hire",
    art: "/assets/problems/continuity.svg",
    alt: "Your project at the centre, with knowledge passed along a path from a departing engineer to their replacement.",
  },
];

/* services[].visual is a key the Services section maps to a visual
   component ("shortlist" | "invoice" | "delivery"). */
export type ServiceVisual = "shortlist" | "invoice" | "delivery";

export interface Service {
  label: string;
  intro: string;
  points: string[];
  tint: string;
  cta: string;
  prefill: string;
  visual: ServiceVisual;
}

export const services: Service[] = [
  {
    label: "Talent recruitment",
    intro:
      "Hire a tech specialist in Nepal for less than a comparable Australian hire. We find and screen candidates with experience in your industry. You choose who joins your team.",
    points: [
      "Share your hiring brief on the call.",
      "Interview a vetted shortlist of 3–5 specialists.",
      "Onboard the specialist you choose.",
    ],
    tint: "#EDF5FB",
    cta: "Book a free 20-min hiring call",
    prefill: "Talent recruitment shortlist",
    visual: "shortlist",
  },
  {
    label: "Staff augmentation",
    intro:
      "Fill a skills gap without adding payroll and HR work to your team's plate. Farshore finds a specialist who works in your tools and follows your workflow.",
    points: [
      "Contracts and onboarding handled for you.",
      "End-to-end payroll and billing, one invoice in AUD.",
      "Ongoing HR support while they work in your Slack, Linear and GitHub.",
    ],
    tint: "#EAF6F4",
    cta: "Bring in a specialist",
    prefill: "Staff augmentation (full-time)",
    visual: "invoice",
  },
  {
    label: "Product development",
    intro:
      "Software development covers applications, product features and integrations. AI/ML development adds capabilities such as workflow automation, document processing and predictions.",
    points: [
      "Software products, scoped and delivered by milestone or sprint.",
      "Integrations, with code in your repositories from day one.",
      "AI/ML features, documented and handed over to your team.",
    ],
    tint: "#F0EEF8",
    cta: "Build a product",
    prefill: "Product development / AI feature",
    visual: "delivery",
  },
];

/* Comparison rows: [topic, Farshore, hiring locally, marketplace, marks].
   marks = [Farshore, local, marketplace]: true draws a tick, false a cross. */
export type CompareRow = [
  topic: string,
  farshore: string,
  local: string,
  marketplace: string,
  marks: [boolean, boolean, boolean],
];

export const compareRows: CompareRow[] = [
  ["Monthly cost", "40–60% lower than an AU hire", "Salary + super + payroll tax", "Unpredictable hourly rates", [true, false, false]],
  ["Who finds & vets", "We source & technically screen", "Your team, or 15–20% recruiter fee", "You sift through unvetted bids", [true, false, false]],
  ["Commitment", "Full-time, dedicated to your team", "Full-time", "Part-time, split across clients", [true, true, false]],
  ["Payroll, HR & leave", "Handled by Farshore, 1 AUD invoice", "Managed by your internal HR", "Contractor compliance risk", [true, false, false]],
  ["IP & contract", "Assigned to you under AU law", "Standard AU employment contract", "Cross-border enforcement gaps", [true, true, false]],
  ["If someone leaves", "Replacement + handover support", "Restart recruitment from scratch", "No continuity or handover", [true, false, false]],
];

export const clients: { name: string; src: string }[] = [
  { name: "Arcfield Labs", src: "/assets/clients_logo/arcfield_labs_svg/screen.svg" },
  { name: "FormaDesk", src: "/assets/clients_logo/formadesk_svg/screen.svg" },
  { name: "Northframe", src: "/assets/clients_logo/northframe_svg/screen.svg" },
  { name: "QuarryOps", src: "/assets/clients_logo/quarryops_svg/screen.svg" },
  { name: "SignalVale", src: "/assets/clients_logo/signalvale_svg/screen.svg" },
  { name: "VellumGrid", src: "/assets/clients_logo/vellumgrid_svg/screen.svg" },
];

export const serviceMenu: { label: string; description: string; index: number }[] = [
  { label: "Talent recruitment", description: "Vetted shortlists in 7–10 days", index: 0 },
  { label: "Staff augmentation", description: "Embedded engineers, payroll handled", index: 1 },
  { label: "Product development", description: "Scoped builds and AI features", index: 2 },
];

export const previewCategories: { id: Profile["category"] | "all"; label: string }[] = [
  { id: "all", label: "All" },
  { id: "software", label: "Software" },
  { id: "cloud", label: "Cloud & DevOps" },
  { id: "data", label: "Data & AI" },
];

export const steps: { when: string; title: string; body: string }[] = [
  {
    when: "Day 1",
    title: "20-min hiring brief",
    body: "Tell us your stack, seniority, timezone overlap and team workflow.",
  },
  {
    when: "Days 2–10",
    title: "Review vetted shortlist",
    body: "Review 3–5 engineers who passed our technical screen.",
  },
  {
    when: "Week 2",
    title: "Interview & choose",
    body: "Run your own technical or culture interview. You choose every hire.",
  },
  {
    when: "Week 3",
    title: "Onboard & scale",
    body: "We handle Nepal employment, payroll and leave. You get one AUD invoice.",
  },
];

export const trustItems: { title: string; body: string }[] = [
  { title: "Australian-registered entity", body: "Contracts under Australian law." },
  { title: "One monthly invoice in AUD", body: "No FX surprises or offshore admin." },
  { title: "Full IP & code ownership", body: "Assigned to you from day one." },
  { title: "Replacement guarantee", body: "We re-hire and support handover." },
];

export const faqs: { question: string; answer: string }[] = [
  {
    question: "Who legally employs the specialists and handles payroll?",
    answer:
      "Farshore Talent Pty Ltd (registered in Sydney) contracts with your company under Australian law, while our Kathmandu entity employs the specialist locally, handling payroll, tax, statutory benefits and leave.",
  },
  {
    question: "What hours do they work with our Sydney or Melbourne team?",
    answer:
      "Nepal is 4 hours 15 minutes behind AEST (5 hours 15 minutes during AEDT). Farshore engineers work a 10:00am–6:00pm AEST schedule or a minimum 4–6 hour live overlap for stand-ups and pairing.",
  },
  {
    question: "Who owns the code and intellectual property?",
    answer:
      "Your company owns 100% of all code, designs and documentation from day one. All work is committed directly into your GitHub or GitLab repositories under IP assignment clauses.",
  },
  {
    question: "What happens if someone leaves or isn't the right fit?",
    answer:
      "Every engagement includes our replacement guarantee. If a hire leaves or isn't meeting expectations, we source a replacement at no additional recruitment fee and coordinate the handover.",
  },
];

export const joinRoles: string[] = [
  "Senior React / Node.js Engineer",
  "Senior Cloud & DevOps Engineer (AWS)",
  "Python & ML Engineer",
];
