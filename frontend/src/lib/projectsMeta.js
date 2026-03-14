// Static metadata to enrich projects coming from the backend.
// Keyed by project.slug so you can keep backend schema simple.

export const projectsMetaBySlug = {
  "portfolio-platform": {
    featured: true,
    problem: "Create a production-grade personal portfolio that is easy to maintain and showcases real engineering work, not just UI.",
    tech: ["React 19", "Vite", "Tailwind CSS", "Framer Motion", "Express", "Prisma", "PostgreSQL"],
    architecture:
      "SPA frontend on Vite + React, talking to an Express API backed by Prisma and Postgres. Image uploads are stored on disk and served via a static files route.",
    challenges: [
      "Designing a clean separation between marketing-style content sections and admin CRUD flows.",
      "Building a small but robust media pipeline for project thumbnails using Multer and Prisma.",
      "Keeping the bundle lean while still using animation and analytics libraries.",
    ],
    githubUrl: "https://github.com/myusercloud/harrizonlucas",
    liveUrl: "https://your-portfolio-url.com",
  },
  "fullstack-analytics-dashboard": {
    featured: true,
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
  "ml-experiments-platform": {
    featured: false,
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
};

