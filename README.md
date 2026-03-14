## Harrizon Lucas — Full‑Stack Developer Portfolio

This repository contains a modern, production‑ready developer portfolio for **Harrizon Lucas**, showcasing full‑stack projects, skills, and experience. It is designed to look and feel like a senior engineer’s portfolio while remaining easy to extend.

The project is split into:

- **frontend**: Vite + React SPA with animations, dark mode, and a polished layout.
- **backend**: Express + Prisma + PostgreSQL API for managing and serving portfolio projects (including image uploads).

---

### Stack

- **Frontend**
  - React 19, React Router
  - Vite 7
  - Tailwind CSS, tailwindcss-animate
  - Framer Motion
  - react-helmet-async (SEO)

- **Backend**
  - Node.js, Express 5
  - Prisma ORM + PostgreSQL
  - Multer (image uploads)
  - dotenv, CORS

---

### Frontend Overview (`frontend/`)

Key structure:

- `src/layouts/` — layout components (e.g. `LeftPanel` with hero and social links).
- `src/sections/` — page sections:
  - `Hero`, `About`, `TechStack`, `Skills`, `ExperienceTimeline`,
    `ProjectsPreview`, `Contact`, `CTASection`, `Footer`
- `src/components/`
  - `ui/` — primitives (`Button`, `SectionTitle`, `MotionFadeIn`, `ThemeToggle`)
  - `projects/` — `ProjectCard` and `FeaturedProjectCard`
  - `visual/` — visual flourishes (`Squares` animated background)
  - `admin/` — admin navigation (`Sidebar`)
- `src/hooks/` — reusable hooks (`useTheme`)
- `src/lib/`
  - `config.js` — centralized app config (API base URL, site URL, GA ID)
  - `projectsMeta.js` — extra metadata for project cards (problem, tech, challenges)
- `src/utils/` — analytics helpers for Google Analytics
- `src/styles/` — global Tailwind‑driven styles

Highlights:

- **Hero** with strong headline, CTAs, and social proof.
- **Featured projects** section with problem statement, architecture overview, and key challenges.
- **Skills** grouped by **Frontend / Backend / Databases / DevOps / Tools**.
- **Experience timeline** for education, projects, and achievements.
- **Dark / light mode** with a smooth toggle and `class`‑based theming.
- **SEO** via `react-helmet-async` (titles, meta description, OpenGraph, Twitter cards).

---

### Backend Overview (`backend/`)

The backend exposes a small API for portfolio projects:

- `GET /api/projects` — list projects
- `GET /api/projects/:slug` — fetch project by slug
- `POST /api/projects` — create a project (with optional image upload)
- `PUT /api/projects/:slug` — update project
- `DELETE /api/projects/:slug` — delete project

Tech:

- Express app in `src/server.js`
- Routes in `src/routes/projectRoutes.js`
- Controllers in `src/controllers/projectController.js`
- Prisma schema in `prisma/schema.prisma`

`Project` model (simplified):

- `id`, `title`, `slug`, `description`, `link?`, `image?`, `createdAt`, `updatedAt`

Images uploaded through the admin panel are stored under `backend/uploads` and served statically.

---

### Running the Project Locally

#### 1. Prerequisites

- Node.js 18+
- npm or pnpm
- PostgreSQL instance

#### 2. Clone & install

```bash
git clone <your-fork-or-repo-url>
cd harrizonlucas

# install frontend deps
cd frontend
npm install

# install backend deps
cd ../backend
npm install
```

#### 3. Configure environment

Create a `.env` file in `backend/`:

```env
DATABASE_URL=postgresql://user:password@localhost:5432/harrizon_portfolio
PORT=5000
```

Create a `.env` file in `frontend/`:

```env
VITE_API_BASE_URL=http://localhost:5000
VITE_SITE_URL=http://localhost:5173
VITE_GA_MEASUREMENT_ID=G-XXXXXXXXXX   # optional, for GA
```

> **Note**: Never commit real secrets or production database URLs.

#### 4. Initialize the database

From `backend/`:

```bash
npx prisma migrate dev
npx prisma db seed   # if you add a seed script
```

#### 5. Run backend and frontend

In `backend/`:

```bash
npm run dev
```

In `frontend/` (separate terminal):

```bash
npm run dev
```

Open the frontend in your browser (typically `http://localhost:5173`) and ensure the backend (`http://localhost:5000`) is running.

---

### Deployment Notes

You can deploy the frontend and backend separately:

- **Frontend**
  - Build with `npm run build` in `frontend/`.
  - Deploy the static `dist/` output to a static host (Vercel, Netlify, Cloudflare Pages, etc.).
  - Ensure `VITE_API_BASE_URL` and `VITE_SITE_URL` are set in the hosting provider’s env vars.

- **Backend**
  - Deploy the Express app to a Node‑compatible service (Render, Railway, Fly.io, AWS, etc.).
  - Set `DATABASE_URL` and `PORT` in the service’s environment.
  - Configure Prisma migrations to run on deploy or as a one‑off task.

Update `APP_CONFIG.siteUrl` via `VITE_SITE_URL` to match your production frontend URL so SEO tags and canonicals are correct.

---

### Customization Guide

- **Projects & content**
  - Content is primarily sourced from the database (`Project` entries).
  - Extra engineering detail (problem, architecture, challenges, tech list, featured flag) is provided via `src/lib/projectsMeta.js`.
  - Adjust slugs and metadata to match your real projects.

- **Branding**
  - Update the hero copy, profile image, and social handles in:
    - `src/sections/Hero.jsx`
    - `src/components/SocialLinks.jsx`
    - `src/sections/CTASection.jsx`

- **SEO**
  - Update default title, description, and OpenGraph/Twitter text in:
    - `src/pages/Home.jsx` (`<Helmet>` block)

---

### License

This portfolio is provided as a personal project. You are welcome to take inspiration or adapt the structure for your own portfolio, but please update branding, copy, and configuration to reflect your own profile. 