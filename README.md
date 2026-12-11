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

## Launch and downloads

The countdown reads the timestamp from the release date in `index.html`. It counts down to December 12, 2026 at midnight in Brasília (UTC−03:00) and disappears once the date arrives. Download links depend on the published release.

The page watches the `mojo-latest` release tag in [`romajs/game-downloads`](https://github.com/romajs/game-downloads). Publish the packages below with those exact names to enable the matching buttons:

- `Oli-macOS.zip`
- `Oli-Windows-x86_64.zip`
- `Oli-Linux-x86_64.tar.gz`
- `Oli-Batocera-x86_64.zip`
- `Oli-Batocera-Pi5.zip`

The existing game packaging commands produce the macOS and Pi 5 ZIPs. Build/distribution automation for the game itself is deliberately left for a later release milestone; the site deployment workflow is ready now.

## GitHub Pages

The Actions workflow deploys `dist` on every push to `main`. The site is served at the root of `https://50-years-of-caos.github.io/` from the organization’s `50-years-of-caos.github.io` repository.

The **Jogar no navegador** link opens `/jogar/`. The Pages workflow downloads the pinned public Web package from `romajs/game-downloads`, verifies its SHA-256, and extracts it into `dist/jogar/`. The game starts when loading completes. Add `?route=extended` to start new games on the Extended route.

To update the route, build the approved public edition with `make package-public-web` in the game repository. Upload `Oli-Web-Public.zip` and `Oli-Web-Public.sha256` to a new versioned release, then update `WEB_RELEASE` and `WEB_SHA256` in the Pages workflow. To preview locally, extract that archive into `dist/jogar/` after `npm run build` and run `npm run preview`.

The images in `public/images/` include original game assets and landing page illustrations based on them. `asset-sources.md` records their sources.
