// All site content lives here. Edit this file to update the page.

export const profile = {
  name: "Akshay Hegade",
  role: "Lead Backend Developer",
  tagline:
    "I design and lead backend systems for mortgage technology at ICE — and build type-safe APIs, AI-powered tools, and data-driven products on the side.",
  location: "Atlanta, Georgia",
  email: "akshay.hegade3@gmail.com",
  resumeUrl: "", // e.g. "/resume.pdf" (put the file in /public)
  socials: {
    github: "https://github.com/hegadeakshay",
    linkedin: "https://www.linkedin.com/in/hegadeakshay/",
    x: "",
  },
  about: [
    "I'm a Lead Backend Developer at ICE Mortgage Technology (IMT) in Atlanta, Georgia, where I've spent 9+ years at Intercontinental Exchange building backend systems that power the mortgage industry.",
    "I enjoy turning ideas into working products quickly — prototyping end to end, then hardening what works.",
    "Lately I've been building with Bun, Hono, and Drizzle on the backend, experimenting with AI voice assistants and LLM tooling, and applying machine learning to financial time-series data.",
  ],
};

export const skills: Record<string, string[]> = {
  Languages: ["TypeScript", "JavaScript", "Python", "SQL", "Kotlin"],
  Backend: ["Node.js", "Bun", "Hono", "Express", "Drizzle ORM", "PostgreSQL", "Supabase"],
  Frontend: ["React", "Vite", "Tailwind CSS", "Astro"],
  "AI / Data": ["scikit-learn", "pandas", "Streamlit", "Plotly", "LLM APIs"],
  Tooling: ["Git", "Docker", "VS Code Extensions API", "Postman", "Oracle Cloud"],
};

export type Project = {
  title: string;
  description: string;
  tags: string[];
  repo?: string;
  demo?: string;
};

// Set `repo` once each project is pushed to GitHub.
export const projects: Project[] = [
  {
    title: "TrendPredictor",
    description:
      "Stock price prediction and backtesting app. Fetches intraday data, trains Random Forest, Linear Regression and SVR models, and reports MAE/RMSE through an interactive Streamlit dashboard with CSV export.",
    tags: ["Python", "scikit-learn", "Streamlit", "Plotly", "yfinance"],
    repo: "",
  },
  {
    title: "Full-Stack Expense Tracker",
    description:
      "Type-safe expense tracking app with authenticated APIs, schema validation, and database migrations. React frontend served alongside a Hono API on Bun.",
    tags: ["Bun", "Hono", "Drizzle", "PostgreSQL", "Kinde Auth", "Zod"],
    repo: "",
  },
  {
    title: "Hono RPC Monorepo",
    description:
      "End-to-end type-safe client/server monorepo using Hono RPC — the frontend consumes API types directly, with no codegen and no drift.",
    tags: ["Hono RPC", "TypeScript", "Vite", "Monorepo"],
    repo: "",
  },
  {
    title: "AI Voice Assistant",
    description:
      "Voice-driven assistant that captures speech, routes it through an LLM, and responds conversationally. Part of a wider set of AI experiments including stock screening and analysis.",
    tags: ["AI", "LLM", "Speech", "Python"],
    repo: "",
  },
  {
    title: "SendGrid Email Service",
    description:
      "Production-ready service to send and receive email through SendGrid, with attachment handling, inbound parse webhooks, and Zod-validated requests.",
    tags: ["Node.js", "Express", "SendGrid", "Zod", "TypeScript"],
    repo: "",
  },
  {
    title: "VS Code Extension",
    description:
      "Custom Visual Studio Code extension built on the VS Code Extensions API to streamline everyday developer workflows.",
    tags: ["TypeScript", "VS Code API"],
    repo: "",
  },
];

export type Job = {
  role: string;
  company: string;
  period: string;
  points: string[];
};

export const experience: Job[] = [
  {
    role: "Lead Backend Developer",
    company: "ICE Mortgage Technology (IMT)",
    period: "2017 — Present · Atlanta, GA",
    points: [
      "Lead backend development for ICE Mortgage Technology's platforms, part of Intercontinental Exchange.",
      // TODO: add 2–3 concrete wins, ideally with numbers (latency, throughput, users, time saved).
    ],
  },
];
