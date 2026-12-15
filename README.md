![Thorsten Weber, personal homepage: analytics engineer, with experience, projects and contact on one static page. Plain HTML, CSS and JavaScript, published by GitHub Actions, no third-party requests. The right side shows the real Projects section of the page](docs/hero-banner.png)

# thorstenweberger.github.io

Personal homepage of Thorsten Weber (English), hosted on [GitHub Pages](https://pages.github.com/).

Live at: https://thorstenweberger.github.io

## How it works

The site is plain HTML, CSS and JavaScript, with no build step. Everything under `site/` is the website.

A GitHub Actions workflow (`.github/workflows/deploy.yml`) publishes `site/` to GitHub Pages on every push to `main`. This requires **Settings → Pages → Build and deployment → Source** to be **"GitHub Actions"**.

To preview locally:

```bash
python3 -m http.server 8000 --directory site
# open http://localhost:8000
```

## Structure

- `site/index.html`: the whole page (about, work projects, GitHub projects, skills, contact). Each GitHub project card holds an inline SVG pictogram.
- `site/styles.css`: the design, drawn like a schematic sheet (graph paper, a wire down the left margin)
- `site/script.js`: underlines the nav link of the section in view
- `site/fonts/`: self-hosted fonts, so visitors' IPs do not go to Google (licenses in `site/fonts/OFL-*.txt`)
- `site/404.html`: shown for old or unknown URLs, links back home

## Add a CV button

The CV download button stays off the page until a PDF exists. To add it, put the PDF at `site/assets/cv.pdf` and add this button to the `.buttons` row in the contact band of `site/index.html`:

```html
<a class="btn ghost" href="assets/cv.pdf" download>Download CV</a>
```

## History

Until December 2026 this repo held a Jekyll site (`jekyll-theme-yat`) with one post per project. That version is in the git history.
