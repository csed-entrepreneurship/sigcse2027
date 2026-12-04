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

The constants at the top of `src/pages/index.astro` hold every event fact: the date and
place, the schedule, the organizers, the FAQ, and the sponsorship note. Edit them there and
the page follows.

- `SPONSOR_OPEN` set to `false` hides the sponsorship section.
- Organizer photos are in `public/photos/`.

The header and footer are in `src/layouts/Base.astro`. Colors and the font stack are in
`tailwind.config.mjs`.

## Deploy

[`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) builds the site and deploys it
to GitHub Pages on every push to `main`.

In the repository's **Settings > Pages**, **Build and deployment > Source** must be
**GitHub Actions**. If it is set to **Deploy from a branch**, GitHub publishes the README
instead of the site.

The site lives at <https://csee.cs.ou.edu/>. OU IT points that name at
`csed-entrepreneurship.github.io` with a CNAME record, and the same name is entered as the
custom domain in **Settings > Pages**. The old address,
`csed-entrepreneurship.github.io/sigcse2027/`, forwards there. If the address changes, update
`site` and `base` in [`astro.config.mjs`](astro.config.mjs) and the custom domain in
**Settings > Pages**.
