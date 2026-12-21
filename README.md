# Brickly

[![CI](https://github.com/Keerat-27/Brickly/actions/workflows/ci.yml/badge.svg)](https://github.com/Keerat-27/Brickly/actions/workflows/ci.yml)
[![Live Demo](https://img.shields.io/badge/demo-GitHub%20Pages-blue)](https://keerat-27.github.io/Brickly/)

A browsable React component library and design-system reference built on [shadcn/ui](https://ui.shadcn.com/) patterns. Each page documents variants with live previews and copyable code snippets.

## Features

- **37 documentation pages** — Overview, design tokens, and 35 component categories
- **Live previews** — toggle between Preview and Code on every example
- **Dark mode** — toggle from the header; uses CSS variables from the theme
- **TypeScript** — full type coverage across pages and UI primitives
- **shadcn-style primitives** — Radix UI, Tailwind CSS v4, `class-variance-authority`, and Lucide icons

## Tech stack

| Layer | Tools |
|-------|--------|
| Framework | React 19, React Router 7 |
| Build | Vite 6 |
| Styling | Tailwind CSS 4, CSS variables (`src/styles/theme.css`) |
| Components | shadcn/ui-style primitives in `src/app/components/ui/` |
| Icons | [Lucide React](https://lucide.dev/) |

## Developer documentation

Contributor guides, conventions, and step-by-step instructions live in **[docs/](docs/README.md)**.

## Getting started

### Prerequisites

- [Node.js](https://nodejs.org/) 18+ (20+ recommended)
- npm, pnpm, or yarn

### Install and run

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

**Live site:** [https://keerat-27.github.io/Brickly/](https://keerat-27.github.io/Brickly/) (deployed from `main` via GitHub Pages)

### Build for production

```bash
npm run build
npm run preview
```

Output is written to `dist/`. Use `npm run preview` to serve the production bundle locally before deploying.

For GitHub Pages (subpath `/Brickly/`), build with:

```bash
GITHUB_PAGES=true npm run build
```

## Use Brickly in another project

The primitives in `src/app/components/ui/` are also published as the `brickly` npm package, one entry point per component.

```bash
pnpm add brickly radix-ui lucide-react
# plus any optional peers for the components you use: recharts, sonner, vaul, cmdk, ...
```

```tsx
import { Button } from "brickly/button";
import { Dialog, DialogContent } from "brickly/dialog";
```

The package ships compiled class names, so point Tailwind CSS v4 at it from your main stylesheet (the path is relative to that CSS file):

```css
@import "tailwindcss";
@source "../node_modules/brickly/lib";
```

The components read the CSS variables documented in [design tokens](docs/design-tokens.md) (`--primary`, `--border`, `--popover`, ...). Either define them yourself or import Brickly's defaults with `@import "brickly/theme.css";`.

### Releasing

1. Bump `version` in `package.json` (`npm version patch|minor|major`).
2. Run `npm publish`. `prepublishOnly` runs typecheck, tests and `build:lib` first.
3. In each app, run `pnpm up brickly` to pick up the new version.

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start the Vite dev server with HMR |
| `npm run build` | Bundle for production |
| `npm run preview` | Serve the production build locally |
| `npm run test` | Run Vitest smoke tests once |
| `npm run test:watch` | Run Vitest in watch mode |
| `npm run lint` | Run ESLint (includes jsx-a11y rules) |
| `npm run typecheck` | Run TypeScript without emitting files |
| `npm run build:lib` | Compile the components into `lib/` for the npm package |

## Project structure

```
Brickly/
├── .github/workflows/        # CI and GitHub Pages deploy
├── docs/                       # Developer documentation
├── public/                   # Static assets (favicon, OG image)
├── src/
│   ├── app/
│   │   ├── components/
│   │   │   ├── layout/       # App shell (sidebar, header, nav-config)
│   │   │   └── ui/           # shadcn-style primitives + doc helpers
│   │   ├── pages/            # One page per component category
│   │   ├── App.tsx
│   │   └── routes.tsx
│   ├── styles/               # Global CSS, theme tokens, Tailwind entry
│   ├── test/                 # Vitest setup and smoke tests
│   └── main.tsx
├── ATTRIBUTIONS.md           # Third-party licenses
└── ROADMAP.md                # Planned improvements and priorities
```

### Path alias

`@/` resolves to `src/` (configured in `vite.config.ts`). Example imports in docs:

```tsx
import { Button } from "@/app/components/ui/button";
```

## Component catalog

| Route | Page | Notes |
|-------|------|--------|
| `/` | Overview | Index of all components |
| `/tokens` | Design Tokens | Color, radius, and typography tokens from `theme.css` |
| `/buttons` | Buttons | Variants, sizes, states |
| `/badges` | Badges | Status and label styles |
| `/alerts` | Alerts | Info, success, warning, error |
| `/avatars` | Avatars | Image, initials, groups |
| `/cards` | Cards | shadcn Card compositions (stats, profile, media, actions) |
| `/carousel` | Carousel | Image, card, and autoplay sliders |
| `/charts` | Charts | Bar, line, area, pie with Recharts |
| `/command` | Command | Inline palette, dialog, empty/loading states |
| `/date-picker` | Date Picker | Inline, popover, range, disabled |
| `/empty` | Empty | Empty states with media, copy and actions |
| `/stat` | Stat | Figures, groups and period-over-period deltas |
| `/item` | Item | List rows with media, text and actions |
| `/indicators` | Indicators | Status dot, spinner and keyboard keys |
| `/forms` | Forms | Input, select, checkbox, switch, radio, react-hook-form |
| `/progress` | Progress | Bar (shadcn) and radial (chart) |
| `/resizable` | Resizable | Horizontal, vertical, panel constraints |
| `/sidebar` | Sidebar | Collapsible, icon, floating variants |
| `/modals` | Modals | Dialog, sheet, drawer, alert dialog |
| `/otp` | OTP Input | Split digits, masked, form validation |
| `/tabs` | Tabs | Default, pills, vertical |
| `/tables` | Tables | Basic, striped, sortable |
| `/loading` | Loading | Spinner, skeleton, dots |
| `/menubar` | Menubar | Desktop menu bar, submenus |
| `/navigation-menu` | Navigation Menu | Mega-menu and site nav patterns |
| `/scroll-area` | Scroll Area | Vertical, horizontal scrollbars |
| `/separator` | Separator | Horizontal and vertical dividers |
| `/typography` | Typography | Headings, body, code |
| `/tooltips` | Tooltips | Tooltip, popover, hover card |
| `/accordion` | Accordion | Collapsible sections + Collapsible primitive |
| `/breadcrumbs` | Breadcrumbs | Navigation trail |
| `/dropdowns` | Dropdowns | Menus, context menu, checkable items |
| `/sliders` | Sliders | Range and stepped controls |
| `/pagination` | Pagination | shadcn Pagination with full controls |
| `/toasts` | Toasts | Sonner-only toast demos |
| `/stepper` | Stepper | Horizontal, vertical, wizard |

See [ROADMAP.md](ROADMAP.md) for planned improvements (e.g. adopting shadcn sidebar in the app shell).

## Design system

- **Tokens** — Semantic colors and spacing are defined in `src/styles/theme.css` and wired through Tailwind (`bg-primary`, `text-muted-foreground`, etc.).
- **UI primitives** — Most interactive controls use Radix-based shadcn components with `cn()` and CVA variants.
- **Doc-only components** — `PageHeader`, `ComponentSection`, and `CodeBlock` power the documentation layout; they are not part of the shadcn registry.
- **Composition demos** — A few pages (stepper, loading, typography) document patterns built from tokens and primitives rather than a single shadcn file.

## Adding a new component page

See **[docs/component-pages.md](docs/component-pages.md)** for the full step-by-step guide. Short version:

1. Create `src/app/pages/YourPage.tsx` using `PageHeader` and `ComponentSection`.
2. Import primitives from `src/app/components/ui/`.
3. Register a lazy route in `src/app/routes.tsx` via `lazyPage()`.
4. Add an entry in `src/app/components/layout/nav-config.ts` and on `OverviewPage`.

## Roadmap

Planned work — branding, new pages, deployment, tests, and more — is tracked in [ROADMAP.md](ROADMAP.md).

## Attributions

UI components are based on [shadcn/ui](https://ui.shadcn.com/) (MIT). See [ATTRIBUTIONS.md](ATTRIBUTIONS.md) for full license details and image credits.

## License

Brickly is released under the [MIT License](LICENSE). The shadcn/ui components it builds on are also MIT; see [ATTRIBUTIONS.md](ATTRIBUTIONS.md) for third-party terms and image credits.
