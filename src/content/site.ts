export const navItems = [
  { label: "about", href: "/" },
  { label: "builds", href: "/builds" },
  { label: "writings", href: "/writings" },
  { label: "education", href: "/education" },
] as const;

export const site = {
  name: "satyam kumar",
  role: "software engineer",
  description:
    "computer science student at KIET Group of Institutions, building software and learning in public.",
  url: "https://satyyam.me",
  email: "satyam312004@gmail.com",
  timezone: "IST (UTC+5:30)",
  openForFreelance: true,
  github: {
    username: "Satyam-1o",
    url: "https://github.com/Satyam-1o",
    commits: "building in public on github",
  },
  x: "https://x.com/satyam_o_",
} as const;

export type SocialIcon = "x" | "github" | "mail" | "linkedin";

export const socials: { label: string; href: string; icon: SocialIcon }[] = [
  { label: "X", href: "https://x.com/satyam_o_", icon: "x" },
  { label: "GitHub", href: "https://github.com/Satyam-1o", icon: "github" },
  { label: "Email", href: "mailto:satyam312004@gmail.com", icon: "mail" },
  // TODO: replace with your real LinkedIn profile.
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/satyam-kumar/",
    icon: "linkedin",
  },
];

export type LogoName =
  | "boombox"
  | "haikei"
  | "eduquest"
  | "pomodoro"
  | "panepdf"
  | "focus"
  | "tempad"
  | "astraa"
  | "pulmonet"
  | "karavali"
  | "clawdium"
  | "lineagegate"
  | "mednotes";

export type ProjectLink = {
  label: string;
  href: string;
  icon?: "external" | "github" | "x";
};

export type Project = {
  name: string;
  logo: LogoName;
  status: string;
  statusTone: "active" | "idle";
  tagline: string;
  description?: string;
  milestones?: string[];
  tech?: string[];
  meta?: string;
  image?: string;
  imageAlt?: string;
  links: ProjectLink[];
};

export const featuredProject: Project = {
  name: "boombox",
  logo: "boombox",
  status: "live",
  statusTone: "active",
  tagline: "listen together, in sync.",
  description:
    "start a room, drop in youtube links, and hear the same audio with your friends — audio only, no signup, no drift. one person starts a room, everyone joins with a code, and the same audio plays for everyone at the same moment.",
  milestones: ["realtime sync", "shared queue", "live chat"],
  meta: "web app · realtime audio",
  image: "/images/projects/boombox.jpg",
  imageAlt: "Boombox landing page — listen together, in sync",
  links: [
    {
      label: "visit",
      href: "https://boombox.satyyam.me",
      icon: "external",
    },
  ],
};

export const projects: Project[] = [
  {
    name: "haikei",
    logo: "haikei",
    status: "live",
    statusTone: "active",
    tagline: "beautiful wallpapers, curated in one place.",
    tech: ["next.js", "typescript", "wallhaven api"],
    image: "/images/projects/haikei.jpg",
    imageAlt: "Haikei wallpaper gallery",
    links: [
      {
        label: "visit",
        href: "https://haikei-wallpapers.vercel.app",
        icon: "external",
      },
      {
        label: "github",
        href: "https://github.com/Satyam-1o/haikei",
        icon: "github",
      },
    ],
  },
  {
    name: "eduquest",
    logo: "eduquest",
    status: "live",
    statusTone: "active",
    tagline:
      "gamify your environmental learning journey with interactive lessons, projects, and a vibrant community.",
    tech: ["javascript", "react"],
    image: "/images/projects/eduquest.jpg",
    imageAlt: "EduQuest pixel-art landing page",
    links: [
      {
        label: "visit",
        href: "https://edu-quest-iota.vercel.app",
        icon: "external",
      },
      {
        label: "github",
        href: "https://github.com/Satyam-1o/EduQuest",
        icon: "github",
      },
    ],
  },
];

// Hidden on the builds page for now, but kept here for later.
export const freelanceProjects: Project[] = [
  {
    name: "pulmonet",
    logo: "pulmonet",
    status: "freelance",
    statusTone: "idle",
    tagline:
      "responsible for the end-to-end development of an ICMR-funded research project.",
    links: [{ label: "visit", href: "#", icon: "external" }],
  },
  {
    name: "karavali mangrove store",
    logo: "karavali",
    status: "freelance",
    statusTone: "idle",
    tagline:
      "responsible for the design, development, and scaling of a local business from offline to online, pan-india.",
    links: [{ label: "visit", href: "#", icon: "external" }],
  },
];

export type OtherProject = {
  name: string;
  logo: LogoName;
  description: string;
  href?: string;
  github?: string;
};

export const otherProjects: OtherProject[] = [
  {
    name: "pomodoro-cli",
    logo: "pomodoro",
    description:
      "a minimal tokyo-night themed cli pomodoro timer built with node.js.",
    github: "https://github.com/Satyam-1o/pomodoro-cli",
  },
  {
    name: "pane & pdf",
    logo: "panepdf",
    description:
      "work on your pdfs without sending them anywhere — merge, split, annotate, and compress in the browser.",
    href: "https://pane-and-pdf.vercel.app",
    github: "https://github.com/Satyam-1o/Pane-and-pdf",
  },
];

export type EducationEntry = {
  degree: string;
  school: string;
  period: string;
  location: string;
  cgpa?: string;
  description: string;
  coursework: string[];
};

export const education: EducationEntry[] = [
  {
    degree: "b.tech in computer science & engineering",
    school: "KIET Group of Institutions",
    period: "2024 — 2028",
    location: "ghaziabad, india",
    cgpa: "8.5",
    description:
      "currently pursuing my bachelor's in computer science, with a focus on software engineering, systems, and aiml.",
    coursework: [
      "data structures",
      "operating systems",
      "dbms",
      "computer networks",
      "machine learning",
    ],
  },
];

export const techStack = [
  {
    label: "languages",
    items: ["python", "typescript", "javascript", "go", "c++"],
  },
  { label: "frontend", items: ["react", "next.js", "tailwind css"] },
  { label: "backend", items: ["node.js", "express", "postgresql", "redis"] },
  { label: "ai/ml", items: ["pytorch", "scikit-learn"] },
  { label: "cloud & devops", items: ["aws", "docker", "git", "linux"] },
];

export const currentlyLearning = [
  "evaluations for llm applications",
  "distributed systems at scale",
  "design engineering",
  "open-source maintenance",
];

export type Certificate = {
  title: string;
  issuer: string;
};

export const certificates: Certificate[] = [
  {
    title: "AWS Certified Solutions Architect – Associate",
    issuer: "amazon web services",
  },
  {
    title: "AWS Certified Cloud Practitioner",
    issuer: "amazon web services",
  },
];
