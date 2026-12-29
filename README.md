# Manasi Konde: portfolio

**Live site:** https://manasi-konde-portfolio.vercel.app

A personal portfolio for Manasi Konde, a Computer Engineering graduate in Pune.

## Design concept

A colourful editorial portfolio. Manasi has worked on labelling and evaluating images, so labels and highlights do the pointing: boxes name the objects in the hero drawing, and marked words in About match the notes beside them. Each featured project owns one colour and one tone-on-tone drawing, used wherever it appears.

- **Type:** Rozha One for headings and Marathi book titles, Instrument Sans for everything else.
- **Colour:** coral for making and work, lavender for looking and learning, sage for foundations, navy ink for text and dark sections, cream for paper. All values are in `src/styles/tokens.css`. Coral, lavender and sage are backgrounds for ink text. They are too pale to be text on paper.
- **Layout:** no two projects share a composition. The timeline in Experience is drawn to scale.
- **Motion:** screenshots slide when a visitor swipes or chooses one. One short demo shows how Photographers Hub works; it loads only when scrolled to, can be stopped, and stays still when a visitor prefers reduced motion.

## Technology

React, Vite, plain CSS and Lucide icons. The product demo uses a few files from [Stageshow](src/stageshow/LICENSE) (MIT), copied into `src/stageshow/`. There is no backend or tracking.

## Run it

You need [Node.js](https://nodejs.org) 22.12 or newer.

```bash
npm install
npm run dev
```

Open http://localhost:5173.

To make and check a production build:

```bash
npm run build
npm run preview
```

The finished site is written to `dist/`.

## Folder structure

```
index.html            Page title, SEO and social metadata
public/assets/        Fonts, icons, images, resume and ASSETS.md (sources and licences)
src/content/          All the words and data. Start here to edit.
src/sections/         One component and one stylesheet per section
src/components/       Shared pieces: header, buttons, screenshots, demo frame
src/demos/            Animated recreation of Photographers Hub
src/stageshow/        The parts of Stageshow the demo uses, unchanged
src/illustrations/    Original SVG drawings
src/hooks/            Active-section tracking
src/styles/           Design tokens and base styles
```

## Update your information

| To change | Edit |
|---|---|
| Name, email, links, hero, about, experience, contact | `src/content/site.js` |
| Education, training and the timeline | `src/content/journey.js` |
| Resume | Replace `public/assets/resume/Manasi_Konde_Resume.pdf`. This copy is public, so leave the phone number out |
| Projects | `src/content/projects.js` |
| Skills | `src/content/skills.js` |
| Books in Beyond the Code | `src/content/books.js` |
| Page title and search description | `index.html` |

In `site.js`, text in square brackets such as `[to test|testing]` is highlighted. The word after the bar is the `id` of the matching note, which sets the colour.

## Add your books

Add an entry to `src/content/books.js`.

```js
{ id: 'return', label: 'The one I return to', title: 'Book title', author: 'Author', note: 'A sentence or two in your own words.' },
```

An optional `original` shows the title in Marathi. The font file holds only the letters of the current titles, so see `ASSETS.md` before adding another.

## Add or replace images

**Project screenshots.** Put the file in `public/assets/images/projects/` and add this to the project in place of `demo`:

```js
image: { src: '/assets/images/projects/bibliothek-home.webp', alt: 'Bibliothek home screen', width: 1600, height: 900 },
```

To show one screenshot per feature, give every entry in `parts` a `shot`, as the retinopathy project does.

Record new files in `public/assets/ASSETS.md`.

## Add a project

Copy an entry in `src/content/projects.js`, then give it a new `id` and `color`. Give it an `image`, a `shot` for every part, or a `demo`. Add `layout: 'wide'` to run the screens across the page, and a drawing for it in `src/illustrations/Backdrop.jsx`. A demo is a component in `src/demos/` that is listed in `src/components/ProductDemo.jsx`.

The labels on the hero drawing are at the top of `src/sections/Hero.jsx`.

## Deployment

The site is live at https://manasi-konde-portfolio.vercel.app. Vercel is connected to this repository, so every push to `main` updates it automatically.

If the address changes, update the canonical, `og:url` and `og:image` lines in `index.html`.

## Assets and attribution

See [`public/assets/ASSETS.md`](public/assets/ASSETS.md).
