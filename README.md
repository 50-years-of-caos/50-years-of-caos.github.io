# 50 Years of Chaos website

Independent GitHub Pages landing page for the game. The static Vite site displays an animated title, a launch countdown, and an illustrated gallery of the five campaign stages.

## Local development

```sh
npm ci
npm run dev
```

Build and preview the static site:

```sh
npm run build
npm run preview
```

## Launch

The countdown reads the release timestamp in `index.html`. Play in browser is available before and after the countdown.

## GitHub Pages

The Actions workflow deploys `dist` on every push to `main`. The site is served at the root of `https://50-years-of-caos.github.io/` from the organization’s `50-years-of-caos.github.io` repository.

The **Play in Browser** link opens `/play/`. The Pages workflow downloads the pinned standard Web package from `romajs/game-downloads`, verifies its SHA-256, and extracts it into `dist/play/`. The game starts when loading completes. Add `?route=extended` to start new games on the Extended route.

To update the route, build the standard edition with `make package-web` in the game repository. Once that package is approved for public distribution, upload `Oli-Web.zip` to a new versioned release and update `WEB_RELEASE` and `WEB_SHA256` in the Pages workflow. To preview locally, extract `Oli-Web.zip` into `dist/play/` after `npm run build` and run `npm run preview`.

The images in `public/images/` include original game assets and landing page illustrations based on them. `asset-sources.md` records their sources.

## Trailers

The Trailers section sits directly below the hero and offers the birthday edition’s opening and ending before and after launch. The ending carries a spoiler warning. The old `/videos/` bookmark redirects to that section. Pages downloads the two MP4s, the opening poster and the audio credits from the versioned video release and checks them against `scripts/cutscenes.sha256`.

## Portfolio synchronization

The [portfolio landing](https://www.romajs.com/games/50-years-of-chaos) and its
`/play` redirect run on Vercel. GitHub Pages serves the current player, Godot
export, trailers, and radio audio. The planned home for the large game files
and trailers is Cloudflare R2. Keep the current player origin when moving the
files to preserve access to browser saves and the leaderboard.

Apply copy, artwork, trailer, credit, radio, campaign, and shared interaction
changes to both landings in the same release, whichever repository the change
starts in. Use exactly **50 Years of Chaos** in public titles, player labels,
and share previews. Keep **Play in Browser** as the single game action and
show video and radio credits alongside their respective media. Maintainers with
portfolio repository access can read its
[hosting decision and release checks](https://github.com/romajs/portfolio/blob/main/docs/50-years-of-chaos.md).
