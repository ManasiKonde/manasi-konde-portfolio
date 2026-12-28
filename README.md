# Manasi Konde: portfolio

A personal portfolio for Manasi Konde, a Computer Engineering graduate in Pune.

## Design concept

**The Annotated Page.** Manasi has worked on labelling and evaluating images, so the site is designed as a publication that has been closely read. One device, a thin box with a label, appears throughout: around the objects in the hero drawing, on the journey timeline, on each project illustration and in the navigation. Manasi is also a reader through and through, so Beyond the Code is an open book resting on a pile of others.

- **Type:** Newsreader for reading and headlines, Instrument Sans for the interface.
- **Colour:** mist, silver, steel, graphite, and one pencil red kept for annotation boxes. All values are in `src/styles/tokens.css`.
- **Motion:** used only to point at things, never as decoration. It is switched off when a visitor prefers reduced motion.

## Technology

React, Vite, plain CSS and Lucide icons. There is no animation library, backend or tracking.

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
public/assets/        Fonts, icons, images and ASSETS.md (sources and licences)
src/content/          All the words and data. Start here to edit.
src/sections/         One component and one stylesheet per section
src/components/       Shared pieces: header, annotated plate
src/illustrations/    Original SVG drawings
src/hooks/            Active-section tracking
src/styles/           Design tokens and base styles
```

## Update your information

| To change | Edit |
|---|---|
| Name, email, links, hero, about, experience, contact | `src/content/site.js` |
| Timeline | `src/content/journey.js` |
| Projects | `src/content/projects.js` |
| Skills | `src/content/toolkit.js` |
| Books in Beyond the Code | `src/content/books.js` |
| Page title and search description | `index.html` |

In `site.js`, text in square brackets such as `[to test|testing]` is highlighted. The word after the bar is the matching note or label.

## Add your books

Fill in an entry in `src/content/books.js`. Its page stays marked as a placeholder until it has a title.

```js
{ id: 'return', label: 'The one I return to', title: 'Book title', author: 'Author', note: 'A sentence or two in your own words.' },
```

You can change the labels, and add or delete entries.

## Add or replace images

**Project screenshots.** Put the file in `public/assets/images/projects/` and add this to the project. It replaces the drawing:

```js
image: { src: '/assets/images/projects/bibliothek-home.webp', alt: 'Bibliothek home screen', width: 1600, height: 900 },
```

To show one screenshot per feature, give every entry in `parts` a `shot` instead of a `box`, as the retinopathy project does.

Record new files in `public/assets/ASSETS.md`.

## Add a project

Copy an entry in `src/content/projects.js` and give it a new `id`. Set `layout` to `wide`, `dark` or `tall`. Give it either an `image` or a `plate`, which is a drawing listed in `src/illustrations/index.js`. Each part's `box` is its left, top, width and height as percentages of the drawing.

The labels on the hero drawing are at the top of `src/sections/Hero.jsx`.

## Deploy to Vercel

1. Push the project to GitHub.
2. In Vercel, choose **Add New → Project** and import the repository.
3. Keep the detected Vite settings: build command `npm run build`, output folder `dist`.
4. Deploy.
5. In `index.html`, change `og:image` to the full address of your live site so link previews work, then push again.

## Assets and attribution

See [`public/assets/ASSETS.md`](public/assets/ASSETS.md).
