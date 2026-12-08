# Oli — 50 Years of Chaos website

Independent GitHub Pages landing page for the game. It follows the structure of the Void0 site: static Vite build, GitHub Pages deployment, and release cards populated from a public GitHub Release.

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

## Release downloads

The page watches the `mojo-latest` release tag in [`romajs/game-downloads`](https://github.com/romajs/game-downloads). Publish the packages below with those exact names to enable the matching buttons:

- `Oli-macOS.zip`
- `Oli-Batocera-x86_64.zip`
- `Oli-Batocera-Pi5.zip`

The existing game packaging commands produce the macOS and Pi 5 ZIPs. Build/distribution automation for the game itself is deliberately left for a later release milestone; the site deployment workflow is ready now.

## GitHub Pages

The Actions workflow deploys `dist` on every push to `main`. The Vite base path matches the repository Pages URL: `https://romajs.github.io/mojo-50-years-of-caos-site/`.

The images in `public/images/` are original game assets copied from the Mojo project. `asset-sources.md` records their source paths.
