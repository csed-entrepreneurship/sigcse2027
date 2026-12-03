# Entrepreneurship in Computing Curricula

The website for The First Annual Working Group on Building Entrepreneurship Into Computing
Curricula, a SIGCSE TS 2027 affiliated event in Sacramento on February 17, 2027.

A static site built with [Astro](https://astro.build/) and
[Tailwind CSS](https://tailwindcss.com/). It is a single page:
[`src/pages/index.astro`](src/pages/index.astro).

## Run it

Requires [Node.js](https://nodejs.org/) 18.20+, 20.3+, or 22+.

```sh
npm install
npm run dev      # dev server at http://localhost:4321
npm run build    # static site in dist/
npm run check    # type checking
```

## Edit the event

The constants at the top of `src/pages/index.astro` hold every event fact: the name and
date, the agenda, the organizers, the FAQ, and the sponsorship section. Edit them there and
the page follows.

- `STATUS_NOTE` shows a notice under the title. Set it to `''` to hide it.
- `SPONSOR_OPEN` set to `false` hides the sponsorship section.
- Organizer photos are in `public/photos/`.

The header and footer are in `src/layouts/Base.astro`. Colors for the light and dark themes
are in `src/styles/tokens.css`.

## Deploy

[`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) builds the site and deploys it
to GitHub Pages on every push to `main`. In the repository settings, set **Settings > Pages >
Build and deployment > Source** to **GitHub Actions**.

The site lives at <https://csed-entrepreneurship.github.io/sigcse2027/>. If the repository
is renamed or moved, update `site` and `base` in [`astro.config.mjs`](astro.config.mjs) to
match the new address.
