# ApplyFlow

> Every application. Every interview. One clear next step.

ApplyFlow is a polished frontend concept for a calmer job-search workspace. It brings applications, interviews, deadlines, follow-ups, and preparation notes into one focused view—without pretending to guarantee an outcome or turning the search into a game.

This project was created as a static product homepage for a frontend design challenge. It is intentionally backend-free: all workspace data is realistic example data and interactions are powered by local React state.

## Highlights

- Editorial SaaS homepage with responsive layouts for mobile and desktop
- CSS-built dashboard mockup—no stock images or fabricated customer proof
- Interactive application pipeline with stage filters and detail modal
- Functional workspace sidebar: Overview, Applications, Interviews, and Deadlines
- Completion state for next actions, including progress feedback
- Complete light/dark mode with persisted preference
- Accessible navigation, buttons, keyboard focus states, and dialog semantics
- A subtle Konami Code Easter egg
- Reduced-motion support via `prefers-reduced-motion`

## Quick start

### Prerequisites

- Node.js 18 or newer
- npm

### Install and run

```bash
npm install
npm run dev
```

Vite will print the local development URL, typically `http://localhost:5173`.

### Production build

```bash
npm run build
npm run preview
```

The production-ready files are generated in `dist/`.

## Product interactions

| Interaction | What it does |
| --- | --- |
| Theme toggle | Switches between complete light and dark themes; choice persists in `localStorage`. |
| Main navigation | Smooth-scrolls to relevant homepage sections. |
| Mobile menu | Opens and closes the responsive navigation menu. |
| Dashboard sidebar | Switches between Overview, Applications, Interviews, and Deadlines. |
| Pipeline filters | Narrows example applications by their current stage. |
| Application cards | Opens a detail dialog with role, stage, next action, and notes. |
| Next-up tasks | Marks tasks complete and updates the weekly progress display. |
| Konami Code | Shows a small, temporary toast after the classic key sequence. |

## Project structure

```text
src/
├── components/
│   ├── DashboardDemo.jsx    # Interactive example workspace
│   ├── Details.jsx          # Application detail dialog
│   ├── Footer.jsx
│   ├── Mark.jsx             # Original CSS logo mark
│   ├── Navbar.jsx
│   └── Sections.jsx         # Marketing-page sections
├── hooks/
│   └── useTheme.js          # Theme preference and persistence
├── App.jsx
├── index.css                # Responsive visual system and themes
└── main.jsx
```

## Design principles

The visual direction is intentionally calm, editorial, and product-led:

- A warm neutral base with one consistent green accent
- Clear hierarchy and generous spacing rather than decorative gradients
- The product interface is the proof point, not invented testimonials or metrics
- Motion is reserved for useful feedback: task completion, card hover, and dialogs
- Dark mode is treated as a complete theme, not a surface-level color inversion

## Scope and future work

ApplyFlow is a frontend prototype, so it does not include authentication, persistence, real calendar connections, or a backend. A production version could add persistent applications, reminders, calendar sync, drag-and-drop stage changes, richer notes, and expanded accessibility/device testing.

More context on implementation choices and AI-tool usage is available in [DECISIONS.md](./DECISIONS.md).

## Scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the Vite development server. |
| `npm run build` | Create an optimized production build. |
| `npm run preview` | Serve the production build locally. |

## License

This is a challenge submission and product concept. Use or adapt it as appropriate for your own portfolio or evaluation context.
