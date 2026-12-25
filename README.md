# Yash Potdukhe — Portfolio

A responsive, dependency-free developer portfolio for Java backend development, full-stack projects, mobile applications and AI & Data Science.

## Live demo

**[Open the live portfolio](https://yash-potdukhe-portfolio.onrender.com/)** — hosted on Render.

[GitHub Pages mirror](https://yashpotdukhe84.github.io/yash-portfolio/)

## Run locally

```sh
python -m http.server 8000
```

Visit http://localhost:8000.

## Selected projects

| Project | Demo |
| --- | --- |
| Classic Business Models | [Interactive product-management preview](https://yash-potdukhe-portfolio.onrender.com/demos/index.html?project=classic) |
| Pocket | [Interactive expense-tracker preview](https://yash-potdukhe-portfolio.onrender.com/demos/index.html?project=pocket) · [Original hosted app](https://pocket-yash-expenses.onrender.com/) |
| SAFEVOICE | [Interactive sample-signal preview](https://yash-potdukhe-portfolio.onrender.com/demos/index.html?project=safevoice) |
| NeuroMart | [Interactive sample storefront](https://yash-potdukhe-portfolio.onrender.com/demos/index.html?project=neuromart) |

The four previews are independent, browser-based demos with temporary sample data; they are not deployments of the original backends or mobile app. Pocket’s hosted app may be temporarily unavailable; its standalone preview works independently. The SAFEVOICE preview does not record audio, request permissions, or send alerts. NeuroMart's preview does not implement real payments or ordering.

## Portfolio assistant

The assistant uses locally stored project and profile information, keyword/phrase matching, and follow-up project context to answer natural-language questions. It has no API keys, cloud LLM, network requests, or server requirements. Questions are not sent anywhere. Update the project knowledge in `assistant.js` if the portfolio changes.

## Features

- Animated Signal System hero with pointer-responsive canvas lighting.
- Four project cards with category filters, source links and demos.
- Local conversational portfolio guide with quick prompts and reset.
- Dark and light themes with a locally remembered preference.
- Responsive navigation, keyboard support, and reduced-motion handling.

## Structure

```text
index.html          Portfolio content and assistant UI
styles.css          Responsive layout, themes, animation
script.js           Portfolio interactions and animated system visualization
assistant.js        Local portfolio Q&A
demos/index.html    Interactive project previews
demos/demo.css      Demo styling
demos/demo.js       Sample-data demo interactions
assets/favicon.svg  Original YP monogram
tests/              Static integrity and behavioral checks
```

## Publish with GitHub Pages

In repository **Settings → Pages**, select **Deploy from a branch**, choose **main** and **/ (root)**, then save. GitHub displays the published URL once deployment completes.

## Checks

```sh
node --check script.js
node --check assistant.js
node --check demos/demo.js
node --test tests/*.test.cjs
```
