# JobTrail

A Kanban-style job application tracker. Add the jobs you want or have applied to, drag them between **Wishlist → Applied → Interview → Offer → Rejected**, search and filter them, and see your response rate at a glance. Everything is saved in your browser, so there is no sign-up and no server.

**Live demo:** _added after the first deploy (GitHub Pages)_

## Features

- Five-column board with **drag and drop** (native HTML5 drag events, no library)
- Keyboard and touch friendly: every card also has a "Move to" select
- Add and edit applications in an accessible modal form with **validation**
- **Search** by company, role or city, and **filter** by status
- **Stats bar**: totals per stage and response rate (interviews + offers ÷ applications sent)
- Data **persists in localStorage**; **export/import** a JSON backup
- Responsive layout (columns scroll sideways on phones) and automatic dark mode
- **17 tests** with Vitest and React Testing Library, run on every push by GitHub Actions

## Tech stack

React 19 · TypeScript · Vite · Vitest · React Testing Library · CSS (no framework) · GitHub Actions · GitHub Pages

## How it works

```
App.tsx                    page layout, filter state, which modal is open
├── hooks/useApplications  owns the list; exposes add / update / move / remove
│   ├── state/applicationsReducer   pure function: (list, action) → new list
│   └── hooks/useLocalStorage       useState that also saves to localStorage
├── components/StatsBar    numbers from utils/stats
├── components/Toolbar     search, status filter, export / import
├── components/Board       splits the list into one Column per status
│   └── Column → ApplicationCard   drag source + drop target
└── components/ApplicationForm     controlled form + utils/validate
```

1. **State lives in one place.** `useApplications` keeps the array of applications. Every change goes through `applicationsReducer`, a pure function that returns a new array instead of changing the old one. That makes changes predictable and easy to unit test.
2. **Saving.** `useLocalStorage` works like `useState`, but reads the saved value on first render and writes it back whenever it changes (`useEffect`).
3. **Derived data.** The visible cards and the stats are calculated from the list with `useMemo`, so nothing is stored twice.
4. **Drag and drop.** A card puts its id into `dataTransfer` on `dragstart`. A column calls `preventDefault()` on `dragover` (which allows the drop) and on `drop` reads the id and dispatches a `move` action.
5. **Form.** Every input is controlled by React state. On submit, `validateApplication` returns an object of error messages; the form saves only when it is empty.

## Run it locally

```bash
npm install
npm run dev      # http://localhost:5173
npm test         # run the tests
npm run build    # type-check and build to dist/
```

## Deploy

Pushing to `main` runs `.github/workflows/deploy.yml`: install, test, build, then publish `dist/` to GitHub Pages. In the repository, set **Settings → Pages → Source** to **GitHub Actions** once.

## Ideas to extend

- Reminders for follow-ups (e.g. "no reply after 7 days")
- A chart of applications per week
- Sync across devices with a small backend (Express + MongoDB) or Firebase
