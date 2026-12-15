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
two `ul.cards` groups: "Data and analytics engineering" or "Tools and side projects".

1. Read the target repo's `README.md` to learn what it does, the stack, and
   whether it has a live demo.
2. Pick an image from the repo (a screenshot, diagram or chart). Save it as
   WebP, at most 960 px wide, in `site/images/`. With no suitable image, use
   the name plate shown in the comment below.
3. Add a card at the end of the matching group, copying an existing card:

```html
<li class="card">
  <div class="pic mount"><div class="pic-in"><img src="images/REPO.webp" width="960" height="600" loading="lazy" alt="What the image shows"></div></div>
  <!-- no image: <div class="pic mount" aria-hidden="true"><div class="pic-in"><span class="plate">REPO</span></div></div> -->
  <div class="txt">
    <a class="slug" href="https://github.com/ThorstenWeberGER/REPO" target="_blank" rel="noopener">REPO<span class="sr"> on GitHub</span></a>
    <h4 class="what">Project title</h4>
    <p class="desc">Two or three short sentences: what the project does and why it matters.</p>
    <p class="stack">Tool A · Tool B · Tool C</p>
    <!-- optional live link: <p class="more"><a href="URL" target="_blank" rel="noopener">Play it live →</a></p> -->
  </div>
</li>
```

4. Add the repo to the "Repositories" list in the footer.
5. Verify the repo link exists (`git ls-remote https://github.com/ThorstenWeberGER/REPO HEAD`).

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
