# Asset sources

The website uses original game art and illustrations generated from it. The main WebP logos preserve transparency.

| Website file | Source (game paths relative to `mojo-50-years-of-caos`) | Use |
| --- | --- | --- |
| `public/images/mojo-logo.webp` | `assets/runtime/interface/title-logo.png` | Game logo |
| `public/images/mojo-console.webp` | `assets/runtime/interface/mojo-console-ident.png` | Revised MOJO logo from the first boot card (09 Dec 2026), encoded as transparent WebP at 480 × 85. Source SHA-256 `40f36e9bf942482f12f186bcaa890814d4a390734b26894a56b7c3195b3f9961`. |
| `public/images/share-logo-full.jpg` | Full 50 Years of Chaos logo supplied by the author, corresponding to `assets/runtime/interface/title-logo.png` | The complete title mark centered on a dark 1200 × 630 sharing card. |
| `public/favicon.png`, `public/favicon.ico` | `assets/runtime/interface/title-logo.png` | The isolated “50” mark on a square tile, exported at 96 px and in an ICO with 16, 32, and 48 px sizes. |
| `public/images/obsolete-spin-cycle.webp` | OpenAI ImageGen, using `assets/runtime/cutscenes/opening/obsolete-alert.png` as a reference | New illustration for the story section. Generated PNG SHA-256 `d20e8f8ba2b05d28ec0d0bd86ed27a25dfc143ef9f71c58383f8fc0e4cd804f4`. Encoded at 960 × 540. |
| `public/images/cake-party-table.webp` | OpenAI ImageGen, using `assets/runtime/party/birthday_hall.png` and `assets/runtime/party/cake_vanilla_lit.png` as references | New party backdrop for the finale. Generated PNG SHA-256 `a8be98e52680df1dad024a72a05a40739a60c790fe6772758a4a6eee40c7c9f3`. Encoded at 960 × 540. |
| `public/images/oli-birthday-cake.webp` | `assets/runtime/party/cake_vanilla_lit.png` | Original game sprite layered over the party table. Source SHA-256 `27289e176837ebe47ee5be477a21ee28f8e04d04be2b5d42614a6ab6521229d0`. Lossless WebP at 540 × 670 with alpha. |
| `public/images/memory-workshop.webp` | `assets/runtime/cutscenes/opening/memory-workshop.png` | Portal illustration from the previous site revision. The PNG was pixel identical to the supplied reference and encoded at its original size. |
| `public/images/workshop-return.webp` | `assets/runtime/cutscenes/party/workshop-return.png` | Restored workshop from the previous site revision |
| `public/images/roma-js-studio.webp` | `assets/runtime/interface/roma-js-studio-ident.png` | Compact footer version of the original studio ident |

The game repository’s `THIRD_PARTY_ASSETS.md` records the ImageGen artwork in the title, cutscene, and studio ident sections.

## Landing page illustration prompts

**Obsolete spin cycle**

> Use case: illustration-story. Create a NEW wide 16:9 pixel-art illustration for the story section of the original game Oli — 50 Years of Chaos. Use the supplied in-game frame solely as the reference for Oli, OBSOLETE and the lighting and drawing style. The visual joke: OBSOLETE has taken over a battered vintage front-loading washing machine in Oli’s retro workshop, as if it were an absurd spy gadget built from spare parts. The recognizable round purple mechanical iris from the reference is looking out of the circular washer door, with just a few soap bubbles rising out of an ajar detergent drawer. Oli is seen on the left, leaning back and giving it a deadpan, deeply unimpressed sideways look. Match his bald head, gray tee, natural bare right hand and the single silver brace and circular tattoos on his anatomical right arm. Washer and eye in the center-right, all important shapes inside the central 80% of the landscape frame. Contrast warm amber workshop light with a focused violet glow, crisp intentional clusters of pixels, legible arcade cutscene shapes, restrained retro spy-comedy mood. One scene, no interface, captions, lettering, logo, watermark, or real-world character likeness. Compose with a clear silhouette at 320 CSS pixels wide.

**Birthday table backdrop**

> Use case: illustration-story. Create a new 16:9 landscape backdrop for 'The cake is waiting', the last section of the original pixel-art game Oli — 50 Years of Chaos's website. Reference 1 is the actual game’s birthday hall, for the teal wood wall panelling, amber brass trim, little warm string lights, red curtains and 1970s atmosphere. Reference 2 is the actual transparent in-game cake sprite: use it only to understand the palette, perspective and the scale of the empty space. The website will put that exact cake sprite over your artwork, so draw a wide frontal close shot of an EMPTY birthday table. Tabletop in the lower quarter, centered, with a visually clear flat landing point on the tabletop at x=50%, y=76% of the frame. A deep wine-red tablecloth and a restrained pool of amber light make a believable surface for a cake. The middle of the frame must stay EMPTY and fairly dark teal (where the cake will be overlaid), with generous negative space above the landing point. Occasional small details (a folded party hat, a few bits of confetti, half seen bunting) are kept near the edges, leaving an intimate quiet shot of the party waiting for Oli. Warm theatrical light, crisp arcade pixel art, no character or silhouettes, no cake, no candles, no text or logos. Make the depth and focal point readable at 320 CSS pixels wide.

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
