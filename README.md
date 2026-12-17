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

## Hosting (GitHub Pages)

`.github/workflows/deploy.yml` builds the site and deploys it to GitHub Pages on every push to `main`
(or run it by hand from the Actions tab). One-time setup in the repository's **Settings → Pages**:
set **Source** to **GitHub Actions**.

The site is served from `https://sebante.github.io/community-vision/` until a custom domain is set.
To use community-vision.org, add it under **Settings → Pages → Custom domain** and point the domain's
DNS at GitHub Pages; the workflow picks up the change of path automatically on the next deploy.
