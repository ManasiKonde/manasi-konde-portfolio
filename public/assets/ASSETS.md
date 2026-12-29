# Asset manifest

Every asset is stored in this project. Nothing is hotlinked.

| File | Purpose | Source | Licence or attribution |
|---|---|---|---|
| `fonts/rozha-one-latin.woff2` | Headings | Fontsource, Indian Type Foundry | SIL Open Font License 1.1 (`fonts/ROZHA-ONE-OFL.txt`) |
| `fonts/rozha-one-titles.woff2` | Marathi book titles | Same font, cut down to the letters in मृत्युंजय and युगंधर | SIL Open Font License 1.1 |
| `fonts/instrument-sans-latin.woff2` | Body and interface | Google Fonts, Instrument | SIL Open Font License 1.1 |
| `icons/favicon.svg`, `favicon-32.png`, `apple-touch-icon.png` | Browser tab and home screen icons | Original, drawn for this site | None |
| `images/social-card.png` | Link preview image | Original, drawn for this site | None |
| `images/projects/bibliothek-logo.webp` | Project mark | Cropped from `assets/splash.png` in ManasiKonde/bibliothek | Project's own logo |
| `images/projects/photographers-hub-logo.webp` | Project mark | Resized from `ic_logo_ph-playstore.png` in shutterscripter/Photographers-Hub | Project's own logo, used to identify the project |
| `images/projects/bibliothek-browse.webp`, `-listing`, `-request`, `-sell`, `-rent`, `-messages`, `-returns` | Screenshots of Bibliothek | Supplied by Manasi Konde; phone status bars cropped. Screens showing an email address were left out | Project’s own screens. Book covers belong to their publishers and appear as listed in the app |
| `images/projects/retina-image-input.webp`, `retina-questionnaire.webp`, `retina-assistant.webp` | Screenshots of the retinopathy app | Supplied by Manasi Konde; phone status bars cropped | Project's own screens |
| `images/projects/retina-specialists.webp` | Screenshot of the clinic list | Supplied by Manasi Konde; the map was cropped out because it showed a personal location | Project's own screen |
| `resume/Manasi_Konde_Resume.pdf` | Resume download | Manasi Konde; the phone number is removed in this public copy | None |
| `src/illustrations/StillLife.jsx`, `Backdrop.jsx` | Hero drawing and project backdrops | Original SVG | None |
| `src/demos/` | Animated recreation of Photographers Hub | Drawn for this site from the app’s own layouts, wording and colours; listings and people are samples | None |
| `src/stageshow/` | Stage, phone frame and cursor for the demo | Stageshow by Benji Taylor | MIT (`src/stageshow/LICENSE`) |
| Interface icons | Arrows, menu, copy | `lucide-react` package | ISC License |

To add another Marathi title, make the font file again from the full Devanagari file in the `@fontsource/rozha-one` package, for example with `pyftsubset --text="…" --layout-features=* --flavor=woff2`.

## Images still needed

| Where | What | Suggested file |
|---|---|---|
| Projects (optional) | Real screenshots of Photographers Hub | `images/projects/` |

The onboarding illustrations in the Bibliothek repository were left out, because their licence is not recorded there.
