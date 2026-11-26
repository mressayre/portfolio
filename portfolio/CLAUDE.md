# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

- `npm run dev`: Vite dev server with HMR
- `npm run build`: production build into `dist/`
- `npm run preview`: serve the built `dist/`
- `npm run lint`: ESLint (flat config: recommended, react-hooks, react-refresh)

There is no test framework and no TypeScript. Source is plain `.jsx`.

## Stack notes

- React 19 + Vite 8. The **React Compiler** runs through `@rolldown/plugin-babel` with `reactCompilerPreset()` (see `vite.config.js`), so manual `useMemo`/`useCallback` is usually unnecessary. Code must follow the Rules of React, or the compiler will skip or miscompile it.
- Routing uses `react-router-dom` v7 `BrowserRouter`. All routes are declared in `src/App.jsx`.

## Architecture

Personal portfolio site. Content and UI text are mostly in French, while headings/nav are in English.

- **Layouts** (`src/layouts/`): `MainLayout` is the router layout route (header with logo + `Navbar`, then `<Outlet />`). Every page renders inside it. `ProjectLayout` is not a route layout. Project detail pages wrap their content in it as a regular component, passing `title`/`date`/`role`/`company` props to fill the sidebar.
- **Pages** (`src/pages/`): one component per route. Project detail pages live in `src/pages/projets/` (French folder name), e.g. `OriameProject.jsx` at `/projects/oriame`. `ProjectPage.jsx` is currently empty.
- **Sections** (`src/sections/`): blocks composed by `Home` (Hero, Projects carousel, Skills marquee).
- **Components** (`src/components/`): reusable pieces, each importing its own sibling `.css` file. Styling is plain global CSS (no modules or CSS-in-JS). Class names are global, so watch for collisions.

### Adding a new page

When you create a new page component directly in `src/pages/` (not in `src/pages/projets/`):
1. Register its route in `src/App.jsx`, inside the `<Route element={<Main />}>` layout route.
2. **Always** add a matching `NavLink` to `src/components/Navbar.jsx`, in the same style as the existing links:
   `<NavLink to="/path" className={({ isActive }) => (isActive ? 'active' : 'inactive')}>Label</NavLink>`

Project detail pages in `src/pages/projets/` do **not** get a navbar link. Users reach them from the project cards.

### Project data is duplicated

The project list is hard-coded in **two** places with slightly different shapes:
- `src/components/ProjectList.jsx` (`project_data`, uses `img_src` and an optional `slug`) powers the `/projects` page.
- `src/components/ProjectsCarrousel.jsx` (`projectsData`, uses `image`) powers the home carousel.

When adding or editing a project, update both. To give a project its own detail page, you need to: add a `slug` in `ProjectList.jsx`, create the page in `src/pages/projets/`, and register the route `/projects/<slug>` in `App.jsx`. `ProjectCard` falls back to `/projects/oriame` when there's no `slug`.

### Assets

- Logos/icons are in `src/assets/` and are imported as modules (see `SkillsSection.jsx`).
- `public/` files are served from the root. `DownloadFile.jsx` fetches the CV PDF by its literal public path (`/A4 - 1 (1)_A4 - 2_merged.pdf`), so renaming that file breaks the download.

### Project page

When creating a new section on a project page, always make sure to put it in the project file in /src/components , in a specific file for components of the section
(example : components in the intro section of ssc projects are in /src/components/projects/ssc/intro)
When needing data, keep it in /src/data/sscData and import it
Create components as much as possible to keep the code understandable

### Creating a new project page

When creating a new project page, the following steps must be done : 
- Create the page "<ProjectName>Project.jsx" for the component with the same name
- To create the page component, use ProjectLayout, with information you will find on the project in src/data/projectData.js
- Import it on the file /src/data/projectData.js , and add a slug and Component properties. Component must be valued as the project page, and you will find a slug yourself (must be the same context)
- The section must appear as <SectionName /> only, and follow the rules in the section project page bellow for creating new sections
