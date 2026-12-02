# Cultre Boat — modular React + TypeScript

## Run locally

```bash
npm ci
npm run dev
```

## Validate and build

```bash
npm run typecheck
npm run build
npm run preview
```

## Run production Docker image

```bash
docker compose up --build -d
```

Open http://localhost:8080

Stop:

```bash
docker compose down
```

## Project architecture

```text
src/
├── components/          # Shared site shell: header, footer, menu, overlays
├── sections/
│   ├── home/            # One component per Home section
│   └── about/           # One component per About section
├── features/            # Feature-specific types and business rules
│   ├── contact/
│   ├── hero/
│   ├── work/
│   └── theme/
├── core/
│   ├── api/              # Shared HTTP client
│   └── config/           # Environment configuration
├── hooks/                # Shared UI interaction lifecycle
├── data/                 # Editable site content and image mapping
├── styles/               # One CSS file per visual area + index.css entry
└── types/                # Shared TypeScript types
```

## Where to make changes

- **Hero section:** `src/sections/home/HeroSection.tsx` and `src/styles/hero.css`
- **Work cards / filters:** `src/sections/home/WorkSection.tsx`, `src/styles/work.css`, and `src/data/siteImages.ts`
- **Footer:** `src/components/SiteFooter.tsx` and relevant rules in `src/styles/ui.css`
- **Header / navigation:** `src/components/Header.tsx`, `src/components/MobileMenu.tsx`, `src/styles/header.css`
- **About sections:** `src/sections/about/` and `src/styles/about.css`
- **Contact UI:** `src/components/ContactSection.tsx`, `src/styles/contact.css`
- **Global tokens / base:** `src/styles/base.css`
- **Shared interactions:** `src/hooks/useSiteInteractions.ts`

## Backend, API and database integration

The frontend now has a central API client at `src/core/api/apiClient.ts`, environment configuration in `src/core/config/env.ts`, and a contact feature service example under `src/features/contact/`.

Set `VITE_API_BASE_URL` in a local `.env` file (see `.env.example`) when a backend is available. Keep API calls inside feature service files, not inside visual components.

This ZIP is still the existing frontend project. It does **not** contain a backend server, authentication, or a database. Those require separate backend/API and database setup, credentials, data models, and security rules. The current contact form keeps its original mailto behavior; the new service is an integration point and is not wired into the live form yet.

## Preservation notes

Existing page composition, components, CSS files, assets, content, and interaction hook are retained. `styles/index.css` only centralizes the existing CSS imports. No redesign or new user-facing feature has been added.


## Responsive navigation note

The mobile navigation sheet is now explicitly hidden and non-interactive while closed using `visibility` and `pointer-events`, in addition to the circular clip-path animation. This prevents the full-screen menu links from appearing over the page in browser environments where the clip-path transition is not painted as expected.
