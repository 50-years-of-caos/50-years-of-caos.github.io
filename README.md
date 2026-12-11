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

The countdown reads the timestamp from the release date in `index.html`. It counts down to December 12, 2026 at 16:00 in Brasília (19:00 UTC). At launch it disappears and reveals Play in browser. Before launch, the hosted game launcher returns direct visits to the countdown. Download links depend on the published release.

The page watches the `mojo-latest` release tag in [`romajs/game-downloads`](https://github.com/romajs/game-downloads). Publish the packages below with those exact names to enable the matching buttons:

- `Oli-macOS.zip`
- `Oli-Windows-x86_64.zip`
- `Oli-Linux-x86_64.tar.gz`
- `Oli-Batocera-x86_64.zip`
- `Oli-Batocera-Pi5.zip`
- `Oli-RetroBat-x86_64.zip`

The existing game packaging commands produce the macOS and Pi 5 ZIPs. Build/distribution automation for the game itself is deliberately left for a later release milestone; the site deployment workflow is ready now.

## GitHub Pages

The Actions workflow deploys `dist` on every push to `main`. The site is served at the root of `https://50-years-of-caos.github.io/` from the organization’s `50-years-of-caos.github.io` repository.

The **Play in browser** link opens `/play/`. The Pages workflow downloads the pinned standard Web package from `romajs/game-downloads`, verifies its SHA-256, and extracts it into `dist/play/`. The game starts when loading completes. Add `?route=extended` to start new games on the Extended route. **Get the game** links to `#downloads`.

To update the route, build the standard edition with `make package-web` in the game repository. Once that package is approved for public distribution, upload `Oli-Web.zip` to a new versioned release and update `WEB_RELEASE` and `WEB_SHA256` in the Pages workflow. To preview locally, extract `Oli-Web.zip` into `dist/play/` after `npm run build`, run `node scripts/prepare-play.mjs` to apply the landing countdown to the launcher, and run `npm run preview`.

The images in `public/images/` include original game assets and landing page illustrations based on them. `asset-sources.md` records their sources.

## Cutscenes

`/videos/` hosts the opening and the ending from the birthday edition. The ending is behind a spoiler disclosure. Pages downloads the two MP4s, the opening poster and the audio credits from the versioned video release and checks them against `scripts/cutscenes.sha256`.
