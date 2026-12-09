# Asset sources

The website uses original game art. The main WebP logos preserve transparency.

| Website file | Source in `mojo-50-years-of-caos` | Use |
| --- | --- | --- |
| `public/images/mojo-logo.webp` | `assets/runtime/interface/title-logo.png` | Game logo |
| `public/images/mojo-console.webp` | `assets/runtime/interface/mojo-console-ident.png` | Revised MOJO logo from the first boot card (09 Dec 2026), encoded as transparent WebP at 480 × 85. Source SHA-256 `40f36e9bf942482f12f186bcaa890814d4a390734b26894a56b7c3195b3f9961`. |
| `public/images/share-logo-full.jpg` | Full 50 Years of Chaos logo supplied by the author, corresponding to `assets/runtime/interface/title-logo.png` | The complete title mark centered on a dark 1200 × 630 sharing card. |
| `public/favicon.png`, `public/favicon.ico` | `assets/runtime/interface/title-logo.png` | The isolated “50” mark on a square tile, exported at 96 px and in an ICO with 16, 32, and 48 px sizes. |
| `public/images/memory-workshop.webp` | `assets/runtime/cutscenes/opening/memory-workshop.png` | Portal illustration. The PNG was pixel identical to the supplied reference and encoded at its original size. |
| `public/images/workshop-return.webp` | `assets/runtime/cutscenes/party/workshop-return.png` | Restored workshop, also used in the first site revision |
| `public/images/roma-js-studio.webp` | `assets/runtime/interface/roma-js-studio-ident.png` | Compact footer version of the original studio ident |

The game repository’s `THIRD_PARTY_ASSETS.md` records the ImageGen artwork in the title, cutscene, and studio ident sections.

## Typography and platform icons

Sources checked on 2026-12-08. License and attribution notices ship in [asset-credits.txt](public/asset-credits.txt).

| Files | Source and treatment | SHA-256 |
| --- | --- | --- |
| `src/fonts/barlow-regular.woff2`, `src/fonts/barlow-bold.woff2` | Barlow Project Authors, [Fontsource 5.3.1](https://registry.npmjs.org/@fontsource/barlow-semi-condensed/-/barlow-semi-condensed-5.3.1.tgz), Latin normal weights 400 and 700, extracted unchanged. [OFL 1.1](public/licenses/OFL-Barlow.txt). | `d03a7a5f6b74534c80699289d4f6495fdb09a7596774a4ede79129d2f8bb67b1` · `fb958c8c20a05552ac8a85d925d96028d52565792650e941a5fe96b6997aa5cb` |
| `public/icons/apple.svg` | [Simple Icons contributors](https://github.com/simple-icons/simple-icons/blob/190fe16760025093e7500181a188d59e2702a321/icons/apple.svg), CC0 1.0. File unchanged and inverted in CSS. | `2a1509dccd25e6d2bc7a11a8e52941077e1a48555e192ce638699b9f083c2a7c` |
| `public/icons/batocera.png` | [Batocera contributors](https://github.com/Hew-ux/batocera-assets/blob/240b30da5353f88b117ea5727722f2cd642cf664/logos/joystick-white-outlined-icon.png), CC BY 4.0. File unchanged and scaled in CSS. | `eb799f6b9a04cf050b36fc8584fab4b69d4c43b888ded1716dec469ae1c30f41` |
| `public/images/memory-workshop.webp` | PNG from the game, encoded with `cwebp -q 92`. Source SHA-256 `9356c13c1ce94b380eeb6a227c9f518b9abe13fd5c8d3e4768557f4b6b523431`. | `0dfd6c7674108ab07d4391a00e9c25c8528e67caa730cb7c4a25a5ba4d17e816` |
| `src/fonts/dseg7-classic-bold.woff2` | DSEG7 Classic Bold by keshikan, [DSEG 0.46.0](https://registry.npmjs.org/dseg/-/dseg-0.46.0.tgz), extracted unchanged. [OFL 1.1](public/licenses/OFL-DSEG.txt). | `ec2e7499bc8ac8f8225e1fb6a5d45ff6083c6e2b0efbaf99d37fa7b42a5767ff` |
| `public/icons/windows.svg`, `public/icons/linux.svg` | [Devicon Windows](https://github.com/devicons/devicon/blob/32fe1d3b3f36ad11f90ab94f7db59738139c2bf6/icons/windows11/windows11-original.svg) and [Devicon Linux](https://github.com/devicons/devicon/blob/32fe1d3b3f36ad11f90ab94f7db59738139c2bf6/icons/linux/linux-original.svg), extracted unchanged. [MIT notice](public/licenses/MIT-Devicon.txt). | `11ac9b1e84c8c36c21629d03f26ce699b7d2e56bf702ea2e8eb2637cd2271c56` · `cf50ae4a263c6142963fad3561f7cb0311d0d41cc6189eadfb34f81a8a36acb0` |
