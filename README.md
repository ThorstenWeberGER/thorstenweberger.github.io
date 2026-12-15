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

- `site/index.html`: the whole page (about, experience, GitHub projects, skills, contact)
- `site/styles.css`, `site/script.js`: design and scroll/menu behaviour
- `site/fonts/`: self-hosted fonts, so visitors' IPs do not go to Google (licenses in `site/fonts/OFL-*.txt`)
- `site/404.html`: shown for old or unknown URLs, links back home

## Bring back the CV buttons

The CV download buttons stay off the page until a PDF exists. To bring them back, add `site/assets/cv.pdf` and put these back into `site/index.html`:

```html
<!-- in the header, after </nav> -->
<a href="assets/cv.pdf" class="btn-solid" download>CV</a>
<!-- in the contact callout, after the contact-box div -->
<a href="assets/cv.pdf" class="btn-solid" download>DOWNLOAD CV</a>
```

## History

Until December 2026 this repo held a Jekyll site (`jekyll-theme-yat`) with one post per project. That version is in the git history.
