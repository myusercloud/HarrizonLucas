export const projects = [
  {
    slug: "portfolio-platform",
    title: "Developer Portfolio Platform",
    description:
      "A production-grade personal portfolio built as a standalone React SPA with animation, theming, and SEO.",
    featured: true,
    link: "https://your-portfolio-url.com",
    image: null,
    problem:
      "Create a production-grade personal portfolio that is easy to maintain and showcases real engineering work, not just UI.",
    tech: ["React 19", "Vite", "Tailwind CSS", "Framer Motion"],
    architecture:
      "Single-page React application built with Vite and styled with Tailwind CSS. Sections are code-split and animated with Framer Motion, with document metadata managed natively by React.",
    challenges: [
      "Designing a clean separation between marketing-style content sections and reusable UI primitives.",
      "Building scroll-driven navigation and animation without hurting the bundle size.",
      "Keeping the layout responsive across a fixed hero panel and a scrolling content column.",
    ],
    githubUrl: "https://github.com/myusercloud/harrizonlucas",
    liveUrl: "https://your-portfolio-url.com",
  },
  {
    slug: "fullstack-analytics-dashboard",
    title: "Full-Stack Analytics Dashboard",
    description:
      "A dashboard that gives non-technical stakeholders real-time visibility into product usage and business health.",
    featured: true,
    link: "https://analytics-demo.example.com",
    image: null,
    problem:
      "Give non-technical stakeholders real-time visibility into product usage and business health without needing access to raw databases.",
    tech: ["React", "Node.js", "REST API", "PostgreSQL", "Charting library"],
    architecture:
      "Modular React frontend consuming a Node/Express API layer that aggregates metrics from a Postgres warehouse.",
    challenges: [
      "Designing performant queries on large tables while keeping endpoints snappy.",
      "Creating reusable chart primitives that can be configured per-metric.",
    ],
    githubUrl: "https://github.com/myusercloud/fullstack-analytics-dashboard",
    liveUrl: "https://analytics-demo.example.com",
  },
  {
    slug: "ml-experiments-platform",
    title: "ML Experiments Platform",
    description:
      "Track, compare, and reproduce machine learning experiments without losing track of runs.",
    featured: false,
    link: "https://ml-experiments.example.com",
    image: null,
    problem:
      "Track, compare, and reproduce ML experiments without getting lost in ad-hoc scripts and notebooks.",
    tech: ["Python", "FastAPI", "PostgreSQL", "React"],
    architecture:
      "Backend API to manage experiment runs and metadata, with a React frontend for visualization and run comparison.",
    challenges: [
      "Designing a flexible schema for arbitrary experiment configs and metrics.",
      "Building a UI that helps quickly compare runs without overwhelming the user.",
    ],
    githubUrl: "https://github.com/myusercloud/ml-experiments-platform",
    liveUrl: "https://ml-experiments.example.com",
  },
];
