# KaziFlow

KaziFlow is a premium SaaS landing page for a workflow platform designed to help small teams manage requests, approvals, assets, and delivery in one clear workspace.

This project was built as a production-style frontend showcase with a strong focus on visual polish, responsive behavior, clean structure, and believable product storytelling. The goal was to create a landing page that feels like something a real startup could launch, not a template or beginner demo.

## Overview

KaziFlow positions itself as a practical workflow product for agencies, consultants, operations teams, and service businesses. The page is designed to communicate the product clearly through layout, copy, interactive previews, pricing, and FAQ content.

The experience centers on:

- A strong SaaS hero section with a structured product mockup
- Clear problem and solution framing
- A workflow story that explains the product naturally
- Interactive preview tabs for different product views
- Pricing with monthly and yearly toggles in KSh
- A polished FAQ and closing call to action

## Project Goals

- Create a high-quality SaaS landing page that feels premium and credible
- Keep the experience lightweight and fast to load
- Make the interface responsive across mobile, tablet, and desktop
- Use clean, readable, reusable HTML, CSS, and JavaScript
- Present the product in a human, practical tone instead of generic marketing language

## Features

- Responsive navigation with mobile menu behavior
- Smooth scrolling and subtle reveal animations
- Hero product preview with structured dashboard-style layout
- Interactive tabbed product preview section
- Pricing toggle with monthly and yearly values
- Expandable FAQ accordion
- Accessible skip link and keyboard-friendly interactions
- Lightweight custom branding using SVG assets

## Tech Stack

- HTML5
- CSS3
- Vanilla JavaScript
- SVG for brand assets and favicon

No frameworks or build tools are required.

## Folder Structure

```text
KaziFlow/
|-- assets/
|   `-- icons/
|       |-- favicon.svg
|       `-- kaziflow-mark.svg
|-- css/
|   `-- styles.css
|-- js/
|   `-- app.js
|-- index.html
`-- README.md
```

## Running Locally

Because this is a static frontend project, you can run it in any simple local server.

### Option 1: Open directly

Open `index.html` in your browser.

### Option 2: Use a local server

If you prefer a local server experience, you can use any static server you already have installed, for example:

```bash
npx serve .
```

Then open the local address shown in your terminal.

## Key Sections

- `Hero`: clear value proposition, primary CTA, product mockup
- `Platform`: problem vs solution framing
- `Workflow`: simple three-step product story
- `Built For`: audience-focused value cards
- `Product Preview`: interactive tabs for overview, requests, approvals, and reporting
- `Features`: core product modules
- `Pricing`: KSh pricing with monthly and yearly toggle
- `FAQ`: common buyer questions
- `Final CTA`: closing demo and pricing actions

## Design Notes

This project uses a calm but modern visual system built around:

- Deep cobalt blue for primary actions
- Teal and soft amber accents for product cues
- Rounded surfaces with layered shadows
- Sora for headings and Instrument Sans for body text
- Clean spacing and readable content hierarchy

The page was refined to feel more human and product-led by:

- Reducing generic SaaS filler language
- Using more believable workflow examples
- Making product cards and preview content read like real work
- Keeping motion subtle and professional

## Accessibility and UX

The page includes several accessibility-minded details:

- Skip link for keyboard users
- Focus-visible styles
- Keyboard support for preview tabs
- Mobile navigation that closes on outside click and `Escape`
- Semantic sectioning and button states

## Deployment

This project can be deployed easily on:

- GitHub Pages
- Netlify
- Vercel
- Any static hosting platform

For GitHub Pages, push the repository to GitHub and publish from the `main` branch.

## Customization

If you want to adapt KaziFlow for another product or brand later, the easiest places to update are:

- `index.html` for content and section structure
- `css/styles.css` for the visual system and layout styling
- `js/app.js` for interaction behavior

## Author

Created as part of a premium web project showcase focused on modern frontend design, product storytelling, and production-style UI execution.

