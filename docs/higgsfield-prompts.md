# Higgsfield prompts: Stella landing page

**Status (28 Nov 2026):** all 4 generated with GPT Image 2.6 (high quality, 2k) for 8 credits in total, saved in `public/media/` and wired in. `ink-texture` was compressed to JPEG because it loads as a CSS background.

**Round 2 (28 Nov 2026):** 6 more for 12 credits (20 of 40 used in total): abstract stand-ins for the five real-photo spots (`solution-art`, `system-owner-art`, `value-art`, `team-art`, `closing-art`) and a cover for the co-founder video (`video-poster`). Each photo stand-in keeps its [OPEN] badge on the page. When a real photo arrives, set its `src` in `src/content/assets.ts` and delete `open`.

Abstract visuals only. No people, faces or hands, no offices, classrooms or schools, no logos, no text.
Budget: up to 40 credits. Suggested model: **GPT Image 2.6** (Higgsfield's default image model, `gpt_image_2_6`), quality *medium*, resolution *2k*.
Brand colours: ink navy `#0E1E30`, star gold `#F2B04B`, cream `#FBF4E8`.

After generating, save each file into `public/media/` with the file name below. Then set `src` for that slot in `src/content/assets.ts`, or ask Claude to do it.

| # | File name | Slot in `assets.ts` | Aspect | Where it shows |
|---|---|---|---|---|
| 1 | `hero-art.webp` | `heroArt` | 1:1 | Hero, right side |
| 2 | `constellation-sky.webp` | `constellationSky` | 16:9 | Behind the pinned constellation animation |
| 3 | `no-template-art.webp` | `noTemplateArt` | 4:3 | Section "Không áp một khuôn mẫu cho tất cả" |
| 4 | `ink-texture.webp` | `inkTexture` | 16:9 | Subtle background of the dark cards (pain, system owner, closing) |

Optional: one retry for whichever image you like least.

## 1. Hero art (1:1)
> Abstract minimal illustration on a deep ink-navy background (#0E1E30). A single bright four-pointed golden star (#F2B04B) glows softly in the centre. Around it, faint concentric orbit rings and a few scattered small light points; five of the points are joined by a thin golden dotted line that rises gently from lower left to upper right like a growth path. A few soft rounded speech-bubble shapes with no text float near the path. Flat vector style with subtle grain and a soft glow, calm and credible, lots of negative space. No people, no text, no logos.

## 2. Constellation sky (16:9)
> Very subtle night-sky texture for a website background: deep ink navy (#0E1E30) with an even darker vignette, a faint warm golden haze (#F2B04B at very low intensity) on the left third, and tiny scattered stars of different sizes. Fine film grain. Quiet and minimal, low contrast so white text stays readable on top. No constellations drawn, no planets, no people, no text.

## 3. "No template" art (4:3)
> Abstract flat illustration on a warm cream background (#FBF4E8): a neat grid of identical thin-outlined rounded squares in light beige, and in the middle one larger, solid ink-navy (#0E1E30) rounded square holding a golden four-pointed star (#F2B04B), standing out from the uniform grid. Clean vector style, soft shadows, plenty of space. No people, no text.

## 4. Ink texture (16:9)
> Seamless dark background texture: ink navy (#0E1E30) with very soft, slow diagonal light streaks and faint golden dust specks (#F2B04B), fine grain, extremely subtle and low contrast, suitable behind white text. Abstract only. No shapes, no people, no text.
