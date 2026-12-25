# Yash Potdukhe — Portfolio

A responsive, dependency-free portfolio for Java backend development, full-stack projects and AI & Data Science.

## Run locally

Open `index.html` in a browser, or serve the folder:

```sh
python -m http.server 8000
```

Visit http://localhost:8000.

## Features

- Animated Signal System hero: three data routes, an orbital monogram, and pointer-responsive canvas lighting.
- Responsive project cards, category filters, and source/demo links.
- Dark and light themes with a locally remembered preference.
- Section navigation, accessible mobile menu, keyboard support and reduced-motion handling.
- No build tools, third-party animation library, or API keys.

## Structure

```text
index.html          Page content and portfolio projects
styles.css          Responsive layout, themes, animation
script.js           Interactions and animated system visualization
assets/favicon.svg  Original YP monogram
tests/              Static integrity checks
```

## Publish with GitHub Pages

In the repository, open **Settings → Pages**. Under Build and deployment select **Deploy from a branch**, choose **main** and **/ (root)**, then save. GitHub will display the published URL once deployment completes.

## Update content

Edit the project cards (including their `data-categories` attributes), skills and professional links in `index.html`. Project artwork is an illustrative CSS visualization, not a screenshot. Only Pocket has a live-demo link, based on the existing public GitHub profile.

## Checks

Run `node --check script.js` and `node --test tests/*.test.cjs` from the repository root.
