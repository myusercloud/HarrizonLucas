# Harrizon Lucas — Developer Portfolio

A modern, front-end-only developer portfolio for **Harrizon Lucas**, showcasing
projects, skills, and experience. It is a single-page React app with animations,
dark/light mode, and SEO tags.

> This project previously shipped with an Express + Prisma + PostgreSQL backend
> and an admin panel. Those have been removed so the portfolio runs standalone
> with **static project data** — no API or database required.

## Stack

- **React 19** + **React Router**
- **Vite 7**
- **Tailwind CSS** + `tailwindcss-animate`
- **Framer Motion** (animations)
- **react-icons**

## Project structure (`frontend/`)

- `src/layouts/` — layout components (`LeftPanel` with hero and social links)
- `src/sections/` — page sections:
  `About`, `TechStack`, `Skills`, `ExperienceTimeline`, `ProjectsPreview`,
  `Contact`, `CTASection`, `Footer`
- `src/components/`
  - `ui/` — primitives (`Button`, `SectionTitle`, `MotionFadeIn`, `ThemeToggle`)
  - `projects/` — `ProjectCard` and `FeaturedProjectCard`
  - `visual/` — `Squares` animated background
- `src/hooks/` — reusable hooks (`useTheme`)
- `src/lib/`
  - `config.js` — centralized app config (site URL, GA ID)
  - `projectsMeta.js` — the static list of portfolio projects and their metadata
- `src/utils/` — analytics helpers for Google Analytics
- `src/styles/` — global Tailwind-driven styles

## Editing content

- **Projects** live in `src/lib/projectsMeta.js`. Each entry can include
  `title`, `slug`, `description`, `link`, `image`, `featured`, `problem`,
  `architecture`, `challenges`, `tech`, `githubUrl`, and `liveUrl`.
  Mark an entry with `featured: true` to show it as a featured project.
- **Branding / hero copy**: `src/sections/Hero.jsx`,
  `src/components/SocialLinks.jsx`, `src/sections/CTASection.jsx`
- **SEO defaults**: `src/pages/Home.jsx` (`<Helmet>` block) and `index.html`

## Running locally

```bash
cd frontend
npm install
npm run dev
```

Open the URL printed by Vite (typically `http://localhost:5173`).

Optional environment variables (`.env` in `frontend/`):

```env
VITE_SITE_URL=https://your-domain.com
VITE_GA_MEASUREMENT_ID=G-XXXXXXXXXX   # optional, enables Google Analytics
```

## Build & deploy

```bash
npm run build   # outputs static files to frontend/dist
npm run preview # preview the production build locally
```

Deploy the `dist/` folder to any static host (Vercel, Netlify, Cloudflare
Pages, GitHub Pages, etc.).

## License

Personal project. You are welcome to take inspiration or adapt the structure
for your own portfolio, but please update branding, copy, and configuration to
reflect your own profile.
