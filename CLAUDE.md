# CLAUDE.md

Guidance for Claude Code when working in this repository.

## What this repo is

`thorstenweberger.github.io` is Thorsten Weber's personal homepage: one static
English page, hosted on GitHub Pages. No framework, no build step. Everything
served lives in `site/`; `.github/workflows/deploy.yml` publishes that folder
on every push to `main`.

The design source also lives in the private `ThorstenWeberGER/homepages` repo
(`thorsten-weber/`). This repo is the live version.

## Adding a new project

Projects are cards in the `#projects` section of `site/index.html`, in one of
two `.card-grid` groups: "DATA & ANALYTICS ENGINEERING" or "TOOLS & SIDE PROJECTS".

1. Read the target repo's `README.md` to learn what it does, the stack, and
   whether it has a live demo.
2. Add a card at the top of the matching group, copying an existing card:

```html
<div class="card">
  <h3 class="h3">Project title</h3>
  <p>
    Two or three short sentences: what the project does and why it matters.
  </p>
  <p class="card-stack">Tool A · Tool B · Tool C</p>
  <p class="card-links"><a href="https://github.com/ThorstenWeberGER/REPO" target="_blank" rel="noopener">Code on GitHub →</a></p>
</div>
```

3. Add a pictogram as the card's first child, before the `<h3>`: an inline
   `<svg class="card-pic" viewBox="0 0 448 150" aria-hidden="true" focusable="false">`.
   Draw the project's main artifact from its README hero banner as a flat
   line drawing: `#14171c` 2px strokes, white fills, one element in blue
   `#3659d9`. Labels are `<text>` (IBM Plex Mono via `.card-pic text`) and
   use real names from the repo. Copy an existing card's SVG as a start.
4. Verify the repo link exists (`git ls-remote https://github.com/ThorstenWeberGER/REPO HEAD`).

## Writing style for page copy

English, short sentences, no em dashes, no marketing adjectives. Lead with what
something does. Invent no numbers; take them from the project's README.

## Rules

- Keep it static: no external scripts, fonts, analytics or CDNs. The page
  must make no requests to third parties (GDPR). Fonts are self-hosted in
  `site/fonts/`.
- Use relative paths in `index.html`; `404.html` uses root paths (`/styles.css`)
  because it is served at any URL.
- Check before pushing: serve `site/` locally
  (`python3 -m http.server 8000 --directory site`) and look at desktop and
  375 px mobile width. No horizontal scrolling, no console errors.
