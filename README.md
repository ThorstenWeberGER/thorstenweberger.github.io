# thorstenweberger.github.io

Personal homepage of Thorsten Weber (English), hosted on [GitHub Pages](https://pages.github.com/).

Live at: https://thorstenweberger.github.io

## How it works

Plain HTML, CSS and JavaScript, no build step. Everything under `site/` is the website.
A GitHub Actions workflow (`.github/workflows/deploy.yml`) publishes `site/` to GitHub Pages on every push to `main`.
Requires **Settings → Pages → Build and deployment → Source** to be **"GitHub Actions"**.

To preview locally:

```bash
python3 -m http.server 8000 --directory site
# open http://localhost:8000
```

## Structure

- `site/index.html`: the whole page (about, work projects, GitHub projects, skills, contact)
- `site/styles.css`: the design, drawn like a schematic sheet (graph paper, a wire down the left margin)
- `site/script.js`: underlines the nav link of the section in view
- `site/images/`: project images, taken from the public project repos and saved as WebP
- `site/fonts/`: self-hosted fonts, so visitors' IPs are not sent to Google (licenses in `site/fonts/OFL-*.txt`)
- `site/404.html`: shown for old or unknown URLs, links back home

## CV button

The CV download button is left out until a PDF exists. To add it, put the PDF at `site/assets/cv.pdf` and add this button to the `.buttons` row in the contact band of `site/index.html`:

```html
<a class="btn ghost" href="assets/cv.pdf" download>Download CV</a>
```

## History

Until December 2026 this repo held a Jekyll site (`jekyll-theme-yat`) with one post per project. That version is in the git history.
