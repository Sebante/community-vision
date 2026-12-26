# CLAUDE.md — Community Vision Website

Instructions for Claude Code when working on this project. Read this file in full before making changes.

## Project Overview

A single-page website at **community-vision.org** presenting a vision for a productive, sovereign
farming estate: an intentional community farm run by a board of joint investing and working partners
who also live together on the estate, with a focus on intentional community culture and building a
bright future together.

The vision is initiated by **Seb True**. The site introduces the vision, explains its values and key
aspects, shows example properties where it could be built and people currently interested, tells
visitors about the initiator, and lets them join a mailing list to follow the project.

The description above is background context for Claude only, **not site copy**. Details may change.
**Do not write or generate any website text.** The site owner will supply the exact text for each
section as we build it (see Content Rules).

## Concept: One Page That Feels Like Many

The site is a **single page** (one route) made of full-width sections. Each section should feel like
its own "page" as the visitor scrolls: its own background colour or image, generous vertical padding,
its own heading, and clear visual separation from its neighbours.

A fixed top navigation bar lists the sections. Clicking a nav item smooth-scrolls to that section.

## Build Approach — IMPORTANT

We are building this **incrementally, one section at a time**, so the site owner can review and refine
as we go.

- Do **not** scaffold all sections or write all content at once.
- First build the shell only: layout, design tokens, fonts, navigation, section wrapper, scroll
  behaviour. Then build sections in the order below, stopping after each for review.
- At the start of a session, confirm which section we're working on if it isn't obvious.
- After finishing a section, stop. Don't cascade into the next one.
- At the start of each section, ask the owner for its exact text and assets if not already provided.
- After each section, list what is still a placeholder vs. real so it's easy to track what still
  needs content or assets.

Initial section order (the owner may add, remove or shuffle later):

1. **Hero / landing** (id: `home`)
2. **Vision** — the main purpose and vision text (id: `vision`)
3. **Values & key aspects** of the proposed project (id: `values`). Owner's choice: "icons in a row" below the
   picture, each value with a line icon in a cream circle, picked by `icon:` in its file (shield, target,
   handshake, people, seedling).
4. **Properties** — example real property listings where the community could be built (id: `properties`)
5. **People** — some of the people currently interested (id: `people`)
   (Owner's decision: these were one "Properties & People" section; now two sections, each with its
   own nav item.)
6. **Story** (owner's decision: nav label "Story", id `story`): the heading "Story", a one-line intro
   (drafted by Claude at the owner's request) and one button,
   "Read the full story", to the owner's single long-form Substack article
   (https://moderndaytribes.substack.com/p/00-finding-hope-in-a-community), opening in a new tab.
   Content in `content/story.md`, component `StoryLink.svelte`. The older multi-part teaser
   (`Story.svelte`, `content/about.md`, `content/story/`) is parked and unused.
7. **Join the mailing list** (id: `join`)

**Project name (owner's decision):** "Modern Day Tribes - A new culture of living together"
(`siteName` + `tagline` in `content/site.md`). Don't overuse it: browser tab title, link previews, and one
small line above the hero heading only.

**Dashes (owner's rule):** website text uses only the plain hyphen `-`, never long dashes (— or –).

## Tech Stack

- **Framework:** SvelteKit, static site (`@sveltejs/adapter-static`), a single prerendered route.
  No server-required features for now.
- **Content:** Markdown files under `/content/` (no CMS yet). Copy lives in markdown, never hardcoded
  inside components. Load it with `mdsvex`, or with `gray-matter` plus a markdown renderer, in the
  route's `load` function.
- **Styling:** Plain CSS / CSS Modules or Tailwind. Pick one and stay consistent (check
  `package.json` and existing files before choosing if this isn't the first session).
- **Images:** store content images in `src/lib/assets/images/` (enhanced-img can only optimise files
  there, not in `/static`). Markdown refers to them relative to that folder, e.g.
  `image: "properties/farm.webp"`; `src/lib/images.js` resolves them for `<enhanced:img>`.
- **Fonts:** self-hosted via `@fontsource` packages (see Typography).
- **Deployment target:** static output, assume Vercel-style hosting unless told otherwise.
- **Language:** English.

### Content structure

```
/content
  /hero.md
  /vision.md
  /values.md
  /properties.md             # Properties section heading, subheading, labels
  /people.md                 # People section heading
  /properties/               # one .md file per example property
  /people/                   # one .md file per interested person
  /about.md
  /join.md
```

Use frontmatter for structured fields and the markdown body for freeform copy:

```md
---
title: "Building an Intentional Community Farm"
byline: "A vision by Seb True"
heroImage: "/images/hero.jpg"
---

[Subheading text to be supplied by the owner. It renders as the hero subheading.]
```

For the hero specifically: `title` is the `<h1>`, `byline` is the small context line, and the markdown
body is the subheading paragraph. Don't use a `subtitle` field for the byline.

### Sections config (make reordering easy)

The owner expects to add or shuffle sections later. Define the section list **once**, in a single file
such as `src/lib/sections.js`:

```js
export const sections = [
  { id: 'home', label: 'Home', component: 'Hero', content: 'hero' },
  { id: 'vision', label: 'Vision', component: 'Vision', content: 'vision' },
  // ...
];
```

`+page.svelte` renders sections by iterating this array, and the nav is generated from the same
array. Reordering, adding or removing a section should mean editing this one file (plus its
markdown), never hunting through templates. Nav labels are short; the section `id` is the URL hash.

### Designed for future growth

Keep components small and content-driven so that later we can:

- Swap markdown for a headless CMS with minimal refactor.
- Add server routes (e.g. `+server.js` for the mailing-list endpoint) without restructuring the site.
- Split a section out into its own route (`export const prerender = false` where needed) if the single
  page grows too large.

Don't over-engineer now. Just avoid decisions that make these changes painful (no hardcoded content in
markup, no hardcoded hex values or font names in components).

## Navigation & Scroll Behaviour

- **Fixed top bar**, transparent at the very top of the page (over the hero), switching to a **solid
  background** as soon as the visitor starts scrolling, so content never slides under see-through links
  (owner's decision; uses an `IntersectionObserver` on a top-of-page sentinel, not a scroll listener).
- Nav links are centred and equally spaced, with no site name or logo in the bar (owner's decision).
- Nav links are real anchors (`<a href="#vision">`) so they work without JavaScript, are keyboard
  accessible and are shareable. Enhance with smooth scrolling.
- Smooth scroll via CSS `scroll-behavior: smooth`, disabled under `prefers-reduced-motion: reduce`.
- Give every section `scroll-margin-top` equal to the fixed nav height so headings aren't hidden
  behind the bar.
- **Highlight the active section** in the nav as the visitor scrolls (`IntersectionObserver`).
- Update the URL hash as the active section changes using `history.replaceState` (no history spam),
  and support deep links such as `community-vision.org/#values`.
- **Mobile:** collapse the nav into an accessible hamburger menu (proper `aria-expanded`, focus
  handling, closes on link click).
- The hero uses `100svh` so mobile browser chrome doesn't cut it off, and includes a scroll-down
  chevron that scrolls to the next section.
- SEO and accessibility for a single-page site: exactly one `<h1>` (in the hero), an `<h2>` per section,
  landmark elements (`<header>`, `<nav>`, `<main>`, `<section aria-labelledby=...>`), meta description
  and Open Graph tags, canonical URL `https://community-vision.org`.

## Section Notes

### 1. Hero / landing
- Full-bleed background photograph (placeholder until a real image is supplied), white text, nav
  transparent on top.
- Three text elements, in this order:
  1. `<h1>` heading: **"Building an Intentional Community Farm"**
  2. **Byline** (context line, not a subheading): **"A vision by Seb True"**. It tells visitors whose
     vision this is. Style it as a **subtle, small-caps eyebrow**, visually lighter than both the
     heading and the subheading:
     - Font: `--font-extra` (DM Sans), uppercase, about 13-14px, wide letter-spacing (around
       `0.15em`), regular weight.
     - Colour: white at roughly 80% opacity. Keep it quiet; it must never compete with the heading.
     - Accent: a short, thin line (about 40px wide, 1-2px tall) in `--color-sunrise`, sitting beside
       the text (inline, before it) or just above it. Keep the line subtle too.
     - Optional: "Seb True" may be one weight heavier than "A vision by", so the name is what the eye
       catches. Only do this if it still looks understated.
     - Legibility: rely on the hero's dark overlay (or a soft text shadow) so it stays readable over
       bright sky. Check contrast on mobile as well as desktop.
     - Implement it as a reusable class or component (e.g. `.eyebrow`) rather than one-off styles.
  3. **Subheading:** a short paragraph of **two or three sentences** that introduces the project in a
     little more detail. This is the real subheading, so it should be noticeably larger and more
     prominent than body text, but clearly secondary to the `<h1>`.
- **Hero image (owner-supplied):** `src/lib/assets/images/hero.webp`, an illustration of a community
  council around a round table in a barn. Stored at 2x the original size (enhanced-img treats sources as
  2x). A dark overlay (stronger on phones) keeps the text readable; keep it if the image changes.
- **Hero on smaller screens (up to 48em):** the picture is not cropped to cover the tall screen.
  It is shown smaller (210% of the screen width, centred), its edges fading into a solid colour
  taken from its own tones (#26180f), with soft drifting mist above and below (still when the
  visitor prefers reduced motion). Desktop keeps the full-bleed picture.
- **Performance rule:** no endless (infinite) animations anywhere, and no blur filters on large
  layers. Drifting mist and twinkling specks kept the owner's laptop CPU at full use while the tab
  was open. The only animation is the scroll arrow's three nudges on load.
- **Security:** the site is static (no server, no database, no logins, no cookies, no trackers).
  A Content Security Policy is set in `vite.config.js` (`kit.csp`): the page may load only its own
  files and may send data only to `https://app.kit.com` (the signup form). If a new outside service is
  ever added, it must be added to that policy. Never commit secrets, property locations or listing links.
- **Atmosphere (owner's request for a dream-like, smoky or astral feel):** `Atmosphere.svelte`,
  added in the layout, is a fixed, click-through layer over the whole site: soft, still patches of mist and
  faint, still specks of light (no blur filters, nothing twinkling: both slowed browsers), kept very subtle so text stays readable; still for visitors who
  prefer reduced motion.
- **Section illustrations (owner-supplied):** five pieces of one larger illustration, in
  `src/lib/assets/images/sections/` (Values uses `imageShape: "oval"`: a smaller upright oval; People and Story use `"oval-wide"`: a horizontal oval; Join also uses `"oval"`; garden: Vision, replaced by the owner with a new oval illustration that needs no corner fixes; workshop: Values, dinner: People, pond: Story,
  animals: Join). Each was cropped to remove leftover edges of neighbouring panels, then stored at 2x.
  Shown under each section heading by `SectionImage.svelte` (whole picture, at most 30rem wide; only
  corners that held leftovers of neighbouring panels get an extra fade, in the image files; every
  picture dissolves into the background in a soft oval (CSS mask) over a faint warm halo; `image`, `imageAlt`
  in each section's markdown).
- **Sizes (owner's decision):** the owner asked for a restrained hero. The `<h1>` is about 30px on
  desktop (`--text-h1`) and the subheading is body size (`--text-subheading`). Don't enlarge them
  without asking.
- The subheading wording will be **supplied by the owner**. Do not draft it. Until it arrives, leave
  a clearly marked empty placeholder (e.g. `[Subheading text to be supplied]`) and design the layout
  for roughly two or three sentences so the hero stays uncluttered.
- Scroll-down chevron.
- Optionally a compact mailing-list signup (email field + button) directly in the hero, reusing the
  same signup component as the Join section. Don't duplicate the logic.

### 2. Vision
The main purpose and vision text, **supplied by the owner** (now supplied: `content/vision.md`, heading
"A Living Vision"). Keep it word for word. The line "Soil care. Animal care. Human care." is a markdown
blockquote, shown as a highlighted motto between rules.

### 3. Values & key aspects
The values and key features of the proposed project, presented as a scannable set of cards or
blocks, each with a short title and text. The owner will supply the exact titles and wording and the
number of items. Do not invent, suggest or fill in values; build a flexible layout that works for any
number of items and use marked placeholders until the content is supplied.
**Now supplied:** five values, one file each in `content/values/` (Sovereignty, Intentionality,
Partnership, Community, Regeneration), word for word. The heading "Our Values" in `content/values.md`
was chosen by Claude at the owner's request ("an appropriate section title").

### 4–5. Properties, and People (two separate sections, owner's decision)
- **Example properties:** real listings where the community could be built. One markdown file per
  property (title, location, short description, image, link to the original listing). Never invent
  listings, prices, sizes or addresses; use `[placeholder]` values until the owner provides real ones.
  Link out to the original listing, and don't copy listing photos or text without the owner confirming
  they have permission.
- **Location and listing link are for mailing-list subscribers only** (owner's decision). The repo and
  site are public, so never commit them, not even hidden. Properties set `detailsForSubscribers: true`
  and the card shows a note instead. Delivering them to subscribers is part of the mailing-list work.
- **Headings (owner's decision):** Properties' `<h2>` is "Available Properties", followed only by
  a link, "Get the full details by email" (no subheading sentence; owner removed it), that
  scrolls to the Join section. People's `<h2>` is "Interested Community Members". Property photos open
  enlarged in a `<dialog>` viewer when clicked.
- **People currently interested:** one markdown file per person. These are real people, so use only
  information the owner supplies. Use clearly marked placeholder
  entries until then.

### 5. About the initiator → the project's story (owner's decision)
Instead of a conventional About, this section introduces **how the project came to be**, as a short
teaser for a full-length article series hosted on **Substack** (Substack holds the articles only):
- Heading and nav label: to be supplied by the owner.
- A short opening (two or three paragraphs, owner's words), optionally beside Seb's headshot.
- The series as a list of small cards (part number, title, one line, link to that Substack post),
  one markdown file per part so new parts are easy to add.
- One clear button linking to the full series on Substack (wording from the owner).
Use placeholders such as `[bio]` and `[link]` until supplied. Never invent biography details or URLs.

### 6. Join the mailing list
An email signup form. The mailing list is **separate from Substack** (owner's decision). The provider is
**Kit** (kit.com, owner's decision).
- Built: `src/lib/components/Join.svelte`, wording in `content/join.md`. Fields: email (required),
  first name (optional, Kit field `fields[first_name]`), a required consent checkbox (checked in the
  browser, not sent to Kit) and a hidden spam-trap field.
- It posts to Kit's **public form endpoint** `https://app.kit.com/forms/<kitFormId>/subscriptions`
  (`kitFormId` in `content/join.md`). The form ID is public and is the only setting needed. **Never put a
  Kit API key or secret in this repo**; none is needed.
- With JavaScript it posts in the background and shows the success or error message in place; if the
  browser can't read Kit's reply it falls back to a normal form post (Kit's own confirmation page).
  Without a form ID it shows `notConnectedMessage` and sends nothing.
- Kit may answer `{"status":"quarantined","url":...}` (its bot check). Only `status: "success"` counts as
  signed up; for `quarantined` the visitor is sent to Kit's security-check page at `url`, as Kit's own
  embed does. Kit's other replies show the error message.
- Email setup (done by the owner): sender `hello@community-vision.org` (forwarded to the owner's inbox
  by ImprovMX), domain verified in Kit (SPF/DKIM CNAMEs + `_dmarc` TXT in GoDaddy). Kit form ID 10354463.
  The root SPF TXT record belongs to ImprovMX; never add a second `v=spf1` record.
- Property locations and listing links are delivered by Kit (a welcome email or automation the owner
  sets up in Kit), never by the site.
- Wording in `content/join.md` was drafted by Claude at the owner's request (owner may edit it). The
  success message assumes Kit's confirmation email (double opt-in) is switched on.

## Typography (PROPOSED — awaiting owner approval)

The owner asked for options based on the vision. This is a proposal; confirm or replace before
building the shell. Expose fonts as CSS variables and reference only the variables in components.

| Role | Font | Usage |
|---|---|---|
| Title font | **Source Serif 4** | Headings, hero title (clean, professional serif; replaced Fraunces at the owner's request) |
| Text font | **Inter** | Body copy |
| Extra font | **DM Sans** | Nav, buttons, labels, small/meta text |

Self-host via `@fontsource/source-serif-4`, `@fontsource/inter`, `@fontsource/dm-sans`, imported once in the
root `+layout.svelte`:

```svelte
<script>
  import '@fontsource/source-serif-4/400.css';
  import '@fontsource/source-serif-4/600.css';
  import '@fontsource/inter';
  import '@fontsource/dm-sans';
</script>
```

```css
:root {
  --font-title: 'Source Serif 4', serif;
  --font-text: 'Inter', sans-serif;
  --font-extra: 'DM Sans', sans-serif;
}
```

## Color Palette (PROPOSED — awaiting owner approval)

Earthy and grounded for a working farm, with one bright accent for the "bright future" theme. Define
as CSS custom properties (e.g. `src/app.css`) and never hardcode hex values in components.

| Name | Hex | Suggested use |
|---|---|---|
| Wheat | `#f4ecd8` | Light section backgrounds |
| Sage | `#a9b78f` | Secondary backgrounds, accents |
| Stone | `#8c8a84` | Muted text, borders, dividers |
| Field green | `#34532f` | Primary accent, buttons, links |
| Soil | `#3a2a1c` | Primary text and headings on light backgrounds |
| Sunrise | `#e3a336` | Sparing highlight: key buttons, active nav item |

```css
:root {
  --color-wheat: #f4ecd8;
  --color-sage: #a9b78f;
  --color-stone: #8c8a84;
  --color-field-green: #34532f;
  --color-soil: #3a2a1c;
  --color-sunrise: #e3a336;
}
```

Alternate section backgrounds (wheat, sage, field green, wheat...) so each section reads as a distinct
"page". Check text contrast (WCAG AA) on every background/text pairing, especially Sunrise and Stone.
Hero text is white over the photo, with a subtle dark overlay for legibility.

## Content Rules

**Claude must not generate any website text.** The owner will supply the exact wording for each
section as we build it, and that wording must be used as given: no rewriting, polishing, shortening,
expanding or "improving" unless asked. This covers headings, paragraphs, card text, button labels,
form messages, meta descriptions and Open Graph text. The only exact text supplied so far is the hero
`<h1>` and byline.

Where content hasn't been supplied yet:
- Leave a short, clearly marked bracketed placeholder (e.g. `[Vision text to be supplied]`) that is
  easy to find and swap. Never write plausible-sounding filler or lorem ipsum.
- Ask the owner for the text when starting a section if it hasn't been provided.
- Use placeholder imagery only when no real photo exists, and flag it in your response.
- Never invent specific facts: names, dates, prices, addresses, biographies, testimonials, URLs.
- No design mockup exists yet for this project, so follow this file and ask before making big visual
  decisions that aren't covered here.

## Working Agreement

- Before starting a section, briefly restate your understanding of its purpose and check any genuinely
  ambiguous assumptions.
- Keep components small and reusable (`Nav`, `Section`, `Hero`, `MailingListForm`, `Footer`).
- Keep the site fast: optimised images, minimal JavaScript, no large dependencies for simple effects.
