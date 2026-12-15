# CLAUDE.md

Guidance for Claude Code when working in this repository.

## What this repo is

`thorstenweberger.github.io` is Thorsten Weber's personal homepage: one static
German page, hosted on GitHub Pages. No framework, no build step. Everything
served lives in `site/`; `.github/workflows/deploy.yml` publishes that folder
on every push to `main`.

The design source also lives in the private `ThorstenWeberGER/homepages` repo
(`thorsten-weber/`). This repo is the live version.

## Adding a new project

Projects are cards in the `#projects` section of `site/index.html`, in one of
two `.card-grid` groups: "DATA & ANALYTICS ENGINEERING" or "TOOLS & NEBENPROJEKTE".

1. Read the target repo's `README.md` to learn what it does, the stack, and
   whether it has a live demo.
2. Add a card at the top of the matching group, copying an existing card:

```html
<div class="card">
  <h3 class="h3">Projekttitel</h3>
  <p>
    Zwei bis drei kurze Sätze auf Deutsch: was das Projekt tut und warum es zählt.
  </p>
  <p class="card-stack">Tool A · Tool B · Tool C</p>
  <p class="card-links"><a href="https://github.com/ThorstenWeberGER/REPO" target="_blank" rel="noopener">Code auf GitHub →</a></p>
</div>
```

3. Verify the repo link exists (`git ls-remote https://github.com/ThorstenWeberGER/REPO HEAD`).

## Writing style for page copy

German, short sentences, no em dashes, no marketing adjectives. Lead with what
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
