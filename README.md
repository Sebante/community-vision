# community-vision

Single-page static site for community-vision.org, built with SvelteKit (`adapter-static`).
See `CLAUDE.md` for the project brief and build rules.

## Develop

```bash
npm install
npm run dev
```

`npm run build` writes the static site to `build/`; `npm run preview` serves it.

## Where things live

- `src/lib/sections.js`: the list of sections (order, nav labels, component, content file, background).
- `content/*.md`: all site copy (frontmatter + markdown). `content/site.md` holds page title, meta
  description and other site-wide settings.
- `src/app.css`: design tokens (colours, fonts, spacing).
- `src/lib/components/`: `Nav`, `Section` wrapper and section components.
