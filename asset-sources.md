# Asset sources

The website uses original game art and illustrations generated from it. The main WebP logos preserve transparency.

| Website file | Source (game paths relative to `mojo-50-years-of-caos`) | Use |
| --- | --- | --- |
| `public/images/mojo-logo.webp` | `assets/runtime/interface/title-logo.png` | Game logo |
| `public/images/mojo-console.webp` | `assets/runtime/interface/mojo-console-ident.png` | Revised MOJO logo from the first boot card (09 Dec 2026), encoded as transparent WebP at 480 × 85. Source SHA-256 `40f36e9bf942482f12f186bcaa890814d4a390734b26894a56b7c3195b3f9961`. |
| `public/images/share-logo-full.jpg` | Full 50 Years of Chaos logo supplied by the author, corresponding to `assets/runtime/interface/title-logo.png` | The complete title mark centered on a dark 1200 × 630 sharing card. |
| `public/favicon.png`, `public/favicon.ico` | `assets/runtime/interface/title-logo.png` | The isolated “50” mark on a square tile, exported at 96 px and in an ICO with 16, 32, and 48 px sizes. |
| `public/images/obsolete-red-eye.webp` | OpenAI ImageGen with `assets/runtime/cutscenes/party/core_shutdown.png` and `assets/runtime/cutscenes/opening/obsolete-alert.png` | Story illustration with the original OBSOLETE core. Generated PNG SHA-256 `f673e6d12c3fa19c2d0c036a5ed531dd6208cccfae068378b4c5f8e6b80f33a6`. |
| `public/images/rooftop-kick.webp` | OpenAI ImageGen with the kick and drone sprites in `assets/runtime/brazil/`, the Brazil rooftop environment study and `obsolete-alert.png` | Previous action illustration of the in-game capoeira kick. Generated PNG SHA-256 `62dfe6e1161079a754c588ff2ac1d01c23ec2d8f570d19d0081455d978369899`. |
| `public/images/cake-test-chamber.webp` | OpenAI ImageGen with `assets/runtime/party/cake_vanilla_lit.png` and `assets/runtime/cutscenes/party/core_shutdown.png` | The game's vanilla cake design and five candles in a new automated birthday setup inside the observatory. Generated PNG SHA-256 `b457af9f36e0093757ee1c67dd57bebaa7c9e6b5a6cb322d6bba0a927199e460`. |
| `public/images/memory-workshop.webp` | `assets/runtime/cutscenes/opening/memory-workshop.png` | Portal illustration from the previous site revision. The PNG was pixel identical to the supplied reference and encoded at its original size. |
| `public/images/workshop-return.webp` | `assets/runtime/cutscenes/party/workshop-return.png` | Restored workshop from the previous site revision |
| `public/images/roma-js-studio.webp` | `assets/runtime/interface/roma-js-studio-ident.png` | Compact footer version of the original studio ident |

The game repository’s `THIRD_PARTY_ASSETS.md` records the ImageGen artwork in the title, cutscene, and studio ident sections.

## Campaign gallery

The five OpenAI ImageGen illustrations were selected from the landing page review. Each PNG was encoded as a 1088 × 612 scene and a 240 × 135 thumbnail in `public/images/missions/`.

| Name | Original game references used for generation | Selected PNG SHA-256 |
| --- | --- | --- |
| `workshop` | Workshop relay illustration revised using `assets/generated/concepts/made-in-germany-blue-screen-of-death-sprite-study.png` | `c13397ac329e5f0e24dd8076883dc107503005ed198cb3c2d6a70d2997476b21` |
| `metal` | Soundcheck illustration revised using `assets/runtime/metal/boss_idle.png` and `boss_attack.png` | `17178d64a4defb8857d30241dfbffbbff1d376a92d49ef13085b2794388eeb32` |
| `brazil` | `assets/runtime/brazil/boss_attack.png`, `boss_open.png`, `kick.png` and the relay-discovery cutscene for Oli | `ba3d4f1a1525c128da7f42f1d62c383151c8bfb04cc63b5722c29f11d0fb89fc` |
| `mines` | `assets/runtime/mines/boss_idle.png`, the Crypto Mines environment sprite study and the relay-discovery cutscene. This is the selected front-facing pose. | `183d2eabffde64553e071555f90744bc0bf143239d19e9a55afb96986e741acf` |
| `core` | `assets/runtime/cutscenes/party/core_shutdown.png`, the `assets/runtime/core/ready.png` player sprite and the relay-discovery cutscene | `80407172e30f2f17d586da276c6a84920614e423d50d1d30c5aa788e7a0223de` |

## Landing page illustration prompts

All three illustrations were generated for the landing page and encoded as WebP at 960 × 540.

**OBSOLETE and the red eye**

> Use case: illustration-story. NEW 16:9 pixel-art cutscene illustration for Oli — 50 Years of Chaos. Image 1 is the actual final shutdown frame: use that exact OBSOLETE machine design and violet observatory, including its four segmented curved steel shell plates, circular optical assembly, horizontal antenna disk on top, cables and little side indicators. The single circular eye in the exact middle of its body is now vivid alarm RED, not purple; the environment stays deep violet with red spill. Image 2 is the sole reference for Oli’s face, gray shirt, his silver bracer and upper-arm circular tattoos on his anatomical right arm, and the game's drawing style. New dramatic medium two-shot: at left, Oli reels back in sheer comic panic with BOTH of his bare human hands on his completely bald scalp, as if about to tear his hair out but having no hair, fingers splayed, wide shocked eyes and mouth open as he looks toward OBSOLETE at right. Exactly two believable hands, no other visible person; do not add any hair, stubble or helmet. At right, the real OBSOLETE from image 1 leans ominously into the frame as a large inert robotic core mounted to its console base, its red eye staring at Oli; preserve the recognizable disk and plates. No domestic appliances, no CRT casing around the machine. Crisp clustered pixels, expressive silhouette, game cutscene lighting, keep face, both hands and core eye inside 12% overscan. One finished landscape picture with no text, UI, borders or logos.

**Rooftop kick**

> Use case: illustration-story. A wide 16:9 arcade pixel-art action illustration for the new 'Fight through your memories' section of Oli — 50 Years of Chaos. Use input 1 as the actual game's capoeira jump-kick sprite and character outfit/pose reference, input 2 as the game’s courier drone shape reference, input 3 as the material and prop reference for its Brazil.exe rooftops, and input 4 for Oli’s face and anatomical right arm bracer design. Show ONE dramatic side-view instant: bald engineer Oli executes a sweeping midair capoeira kick over the gap between two tiled rooftops and knocks a puzzled little twin-rotor delivery drone with a hanging parcel out of his path. Make the aerial kick anatomically clear: two legs, lead foot extended toward the drone, rear knee bent, two real hands, eyes on the drone. Orange-tiled roofs, stucco, a blue water tank and a compact radio antenna frame the jump; Brazilian hillside homes in the sunset background, dusky petrol blue and warm coral sky. One sharply drawn character with his single correct wrist-ended metal bracer on his right forearm, one drone, readable kick arc, hard-edged large pixel clusters and the game's arcade shading. Motion is implied by a few sparse pixels and the drone's tilted silhouette. Medium wide scene with 10% safe margins and a readable action silhouette in a mobile card. Single promotional illustration, no HUD, no borders, no fake screenshot, no text, no logos.

**Cake test chamber**

> Use case: illustration-story. Create one original 16:9 cinematic pixel-art illustration for 'The cake is waiting' on the website for Oli — 50 Years of Chaos. Image 1 is Oli’s actual game cake: preserve its unmistakable pale toasted-vanilla frosting, almonds, copper pedestal, exactly FIVE separate small birthday candles with flames, and two golden figures reading 50. Make this the central foreground subject, mounted on a circular brass experiment table with the copper pedestal resting visibly on the table. Image 2 gives the original game's laboratory language only: use the curved segmented machinery, purple night lighting, bronze rails and single circular optical sensor, but set this new scene deeper inside the observatory in a room for automated tests. The joke is that a machine with zero social skills has staged a surprise birthday: a single lopsided coral balloon is tied to a tiny articulated lab clamp, a few paper streamers hang crookedly from a conduit, and one swiveling security lens peers at the candles from the upper right. A cool cyan light leak through the thick observation window and a warm spotlight on the cake create an eerily celebratory contrast. The room feels lived-in as original retrofuturist hardware, with dark plum and graphite, amber and oil-stained brass, not a generic white tiled lab. Cake is generously sized and the main focus, crisp orange flame against cool darkness, sharp hand-placed pixel clusters, expressive arcade art consistent with the game's cutscenes. Keep the whole topper, all five flames and the copper pedestal inside the central 80% of the wide frame, with room around the edges for gentle parallax. No humans, no recreation of any other game character, room or logo, no white robot, no blue or orange portal rings, no messages, HUD, labels, watermark or lettering other than '50'.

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

## CHAOS FM

The station uses music from the public game and the verified recording of Jail Break used in the development version of Crypto Mines. The runtime sources live in the game's `assets/runtime/audio/` folder unless specified below. Sources and licenses were checked on 2026-12-11. The web copies use FFmpeg with `-map 0:a:0 -map_metadata -1 -af volume=<gain>dB -c:a libmp3lame -q:a 4`. Fixed gain matches the tracks around −16 LUFS without changing their dynamics. The party, final toast and Crypto Mines MP3s also embed their credits and license links. The full music credits are in the player and [asset-credits.txt](public/asset-credits.txt).

| Web file | Game file and gain | Creator and license | SHA-256 (game → web) |
| --- | --- | --- | --- |
| `public/audio/level-3.mp3` | `chiptune-level-3.wav`, −8.9 dB | Juhani Junkala, CC0 1.0. [5 Chiptunes (Action)](https://opengameart.org/content/5-chiptunes-action) | `c30ae8521119deefd0e22224310e45c07ca726c20760dd93e64e02b9b59a8e6c` → `33e0907290b4cbda4cfe7938164de4a62e16e96c8c9f3ea3b63dcc600c3ddc88` |
| `public/audio/megasong.mp3` | `megasong.mp3`, −9.3 dB | Emma_MA, CC0 1.0. [Megasong](https://opengameart.org/content/megasong) | `13ac89fa8e5b12b78c872f981376315d0b9d33829ab85f259972be54913f8239` → `c96c4d61c0cfbe433292f218acdd1352e692c40543d4c6baf75ce59532ed43d0` |
| `public/audio/lagoa-v2.mp3` | `lagoa-v2.mp3`, −4.5 dB | Kevin MacLeod (incompetech.com), CC BY 4.0. [Lagoa v2](https://incompetech.com/music/royalty-free/index.html?Search=Search&isrc=USUAN1100865) | `0ea342a884aa05149b92a96989e1226c069ce3f04c94b60253d571ee20841e5a` → `c0133919d144028b5299ec5cf1828e41c62a5e583ebce01ae911e65c201ef6c2` |
| `public/audio/opening.mp3` | `chiptune-title-screen.wav`, −7.7 dB | Juhani Junkala, CC0 1.0. [Title Screen](https://opengameart.org/content/5-chiptunes-action) | `d1590ec1b4a9e0ff948437c8e1d7f416ee382600af6e454fa0452903d8de1964` → `0632a2e282634a0004615de0cd597afb0f0cab7b6d123edf35a74492ade68685` |
| `public/audio/dark-intro.mp3` | `dark-intro.ogg`, +2.1 dB | Nikke, CC0 1.0. [Dark Intro](https://opengameart.org/content/dark-intro) | `7bfe029fcc5cc73688e4b6ca13b8845fe80a4c73d775e5d2c52af30e7a5d75b0` → `bfda2a914a7f7fe5bf57d6c793d5707cf703760e6f91a3433ddc3028fd5fb0ea` |
| `public/audio/level-1.mp3` | `chiptune-level-1.wav`, −8.9 dB | Juhani Junkala, CC0 1.0. [Level 1](https://opengameart.org/content/5-chiptunes-action) | `6f79ae4c6f2b59baa62c46bcd264c9d157f5dca2c30845fabc3c5be4e2b64a43` → `842a937d8c24084d85a7cea4cfb7ee76a703eec37d671adac4c00d479f21bb4a` |
| `public/audio/jail-break.mp3` | Official `Szymat - Bonus - Jail Break.mp3`, −6.6 dB | Szymon Matuszewski (Szymat), CC BY 3.0. [Little Game Music Pack](https://opengameart.org/content/little-game-music-pack). [Author’s MP3](https://opengameart.org/sites/default/files/Szymat%20-%20Bonus%20-%20Jail%20Break.mp3) matches the game’s local file byte for byte. Verified on 2026-12-11. | `a7aead819129d13b7a019464ab1d9acd34cd13bb48448ca711fea1842755004e` → `21798ca4de258e0ec3770aa45d29352f26d10ac895637e1b83885cabace68af5` |
| `public/audio/level-2.mp3` | `chiptune-level-2.wav`, −9.1 dB | Juhani Junkala, CC0 1.0. [Level 2](https://opengameart.org/content/5-chiptunes-action) | `c782eccc0634db2818feee4b1f01360dd355505df036732359f2bedb7c772758` → `dd4621630df7eefda12c3f185bb92e0b2aa3e5d46fe743601ef9b294172d97a4` |
| `public/audio/birthday-cake.mp3` | `birthday.mp3`, −3.4 dB | Viktor Kraus, CC BY 3.0. [Birthday Cake](https://opengameart.org/content/birthday-cake). Includes orchestral samples from the Vienna Symphonic Library. | `f34da58f40db0cf088ead1409b3bc9957f02d606d1716291771e49c6db366496` → `46c2d94a4d186664fd19412429f96dd65b4ebe0188865d46f8780262a4d5ac78` |
| `public/audio/final-toast.mp3` | `ending.mp3`, −1.2 dB | SOUND AIRYLUVS by ISAo, OGA-BY 3.0. [A Second a Day From Birth](https://opengameart.org/content/funny-and-cute-acoustic-ending-theme) | `17cf39998cd93db988a4d128e8ecea1dd1bd77a7c20deb8b370553af244e1918` → `a5cc2dbc5932f7c253e0f57a59d844a6b9ed856bbb0a35ffcefd5b19861a2cac` |
| `public/audio/game-over.mp3` | `8bit-bossa.mp3`, −0.4 dB | Joth, CC0 1.0. [Bossa Nova](https://opengameart.org/content/bossa-nova) | `0ee835fd279ac5fa15f9346744cbafc2ba800c1c0671b78ca9abe2b4353402f7` → `de5623186153b248fffc9e476fda20f320f820d04530c0d51349ee4e480d450f` |

## Cutscene recordings

The opening is a 720p, 60 fps capture of birthday Web revision `a03f167`,
including its original Dr. Evil and Austin audio cues. The approved ending
and opening poster are from revision `c9de2b8`. The
[credits edition](https://github.com/romajs/game-downloads/releases/tag/mojo-videos-credits-20261214-r2)
appends the black-and-white end credits to each recording after a fade to black.
The ending transitions after the score screen, before returning to the title.
The videos and audio credits are served under `/media/cutscenes/`. See
`scripts/cutscenes.sha256` for their hashes.
