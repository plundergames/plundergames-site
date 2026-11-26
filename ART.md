# Site art

All painted art on the site (`public/art/`) uses the **Lebendig** ("playful") style of the Habit Streak project. The style reference and its guide live there only — link to them, do not copy them into this repo.

- **Style image:** [`mood-4-playful.png`](https://github.com/plundergames/habit-streak-app/blob/main/assets/references/style/mood-4-playful.png) (habit-streak-app, `main`). Saturated, slightly greyed cobalt-blue surroundings, warm brass/amber focal accents, teal lamp glow, blue rim light, crisp near-white highlights.
- **Guide:** [DESIGN.md → "Creating painted tower floors"](https://github.com/plundergames/habit-streak-app/blob/main/docs/DESIGN.md#creating-painted-tower-floors) (how mood images are used: one style image per generation, describe the subject in text, never feed earlier renders back in) and the [style guide](https://github.com/plundergames/habit-streak-app/blob/main/assets/references/style/making-of/style-guide.md) (section "Mood 4" = Lebendig).

The style image only sets the look; what is painted comes from the prompt.

## Generating

1. Get the style image as a local file (the image tool needs a path, not a URL):
   `git -C <habit-streak-app> show main:assets/references/style/mood-4-playful.png > <scratch>/mood-4-playful.png`
2. Generate through the local Codex app (`codex-images` MCP / codex-image skill, ChatGPT subscription). Prompt = subject text + this style tail:

   > Paint it as a polished, stylized digital fantasy illustration (painted game key art) in the style of the attached style image: use the style image for brushwork, shape simplification, palette and lighting: a saturated, slightly greyed cobalt-blue environment with warm brass and amber focal accents, teal lamp glow, cool blue rim light, crisp near-white highlights, deep navy shadows. Do not copy the subject or composition of the style image. No text, letters, logos or watermarks.
   >
   > Reference images: load the local file and pass it to the image generation tool as an input image.
   > - Style image: `<scratch>/mood-4-playful.png`

   UI pieces (buttons, ribbons, icons) ask for a fully transparent background and a plain, evenly lit middle so HTML text can sit on top. Scenes ask for a calm, dark area where text goes and a bottom edge fading into the page color `#0E1132`.
3. Export to `public/art/` as WebP, sized for 2× the CSS size, plus an AVIF twin with the same name (Pillow, quality 50; about half the size). `<img>` goes through `components/Pic.tsx` (`<picture>` with the AVIF source), CSS images get an `image-set()` override in the `@supports` block at the end of `globals.css`; browsers without AVIF keep the WebP.

## Pieces

| File | Subject (prompt core) |
|---|---|
| `hero/scene.webp` | hero painting (below) |
| `band.webp` | 4:1 harbor skyline from the water, mostly dark, for the inner-page header |
| `card-lootbeard.webp` | 4:5 red-bearded pirate captain on the bow with a heap of loot; bottom third dark sea for text |
| `card-grim-swordsman.webp` | 4:5 weary swordsman from behind facing a gothic castle, nervous skeleton with lantern behind a gravestone; bottom third dark |
| `card-habit-tower.webp` | 4:5 stone tower under construction at night with scaffolding and a wooden crane, the Habit Tower flame mascot with a ticked checklist scroll, a rhino worker carrying a stone up a ramp; bottom third dark |
| `logo.webp` (+ `app/icon.png`) | pirate skull with bandana and crossed cutlasses on a round cobalt badge with brass rim (also the favicon) |
| `flag.webp` | jolly-roger flag on a short pole (section icon) |
| `btn-amber.webp` / `btn-blue.webp` | blank 4:1 pill buttons: amber-brass (primary) and cobalt enamel with brass rim (nav) |
| `ribbon-warm.webp` / `ribbon-cool.webp` | blank swallowtail ribbons for card badges |

## Hero (`public/art/hero/scene.webp`, `components/HeroScene.tsx`)

One still 16:9 painting (pirate harbor at night: left 45 % calm sky/sea for the headline; right: moon, lighthouse on a cliff, crooked town and pier, anchored pirate ship, pirate with a teal lantern on a jetty with a treasure chest), exported from `art-source/hero-first-original.png`. The stage keeps 16:9 and covers the section like `background-size: cover`, anchored at 72 % horizontally; vertically it crops 15 % from the top and 85 % from the bottom so moon and lighthouse stay visible on wide screens (the hero is at least half the viewport width tall). An earlier layered, animated version (sky, moon, clouds, ship, waves, land, foreground, pirate sprite) was dropped on 26 Nov 2026 to keep it simple; it is in git history.

## Share image

`app/opengraph-image.jpg` and `app/twitter-image.jpg` (1200 × 630, Next.js file convention → `og:image` / `twitter:image`) are a headless-browser screenshot of the home page hero at 1200 × 630 with the nav, the button and everything below the hero hidden. Retake it when the hero or the headline changes.

## Archive

`art-source/hero-first-original.png` is the very first complete hero painting (full-resolution original of the 15 Nov 2026 generation, pirate harbor at night with the lantern pirate, ship, lighthouse and treasure chest). It is not part of the site build (outside `public/`). `public/art/hero/scene.webp` is exported from it.
