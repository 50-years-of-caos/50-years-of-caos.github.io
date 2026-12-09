# Asset sources

The website uses original game art encoded as WebP. The studio logo was scaled to 480 px wide. Both logos preserve transparency.

| Website file | Source in `mojo-50-years-of-caos` | Use |
| --- | --- | --- |
| `public/images/mojo-logo.webp` | `assets/runtime/interface/title-logo.png` | Game logo |
| `public/images/memory-workshop.webp` | `assets/runtime/cutscenes/opening/memory-workshop.png` | Portal illustration and social preview. The PNG was pixel identical to the supplied reference and encoded at its original size. |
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
