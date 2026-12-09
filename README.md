# Watch from Scratch: go-live checklist

Static site: `index.html` plus `media/`. Deploys as-is to Vercel (no build step), or drop it into the Bench Index Astro repo under `public/build/`.

## 1. Site settings (top of the script in index.html)
- `benchIndexUrl`: the Bench Index domain once registered. Until then the button points to the signup form.
- `kitFormId`: the Kit form ID (the same form as the Bench Index, so one list). Until set, the form shows a preview message.
- `adsenseClient` + `adSlots`: AdSense publisher ID and three ad-unit IDs (afterMovement, inLibrary, beforeIndex). Until set, each slot shows a house ad for the newsletter.

## 2. Ads
- Apply for AdSense once the site has real content and some traffic; approval usually needs a live domain.
- Put your publisher ID in `ads.txt` at the site root.
- In AdSense > Brand safety > Blocking controls, block: watch brands you score in the Bench Index, watch dealers, grey-market sellers, and the "Jewelry & watches" sensitive categories you don't want. This is what makes the footer disclosure true.
- EEA/UK visitors need a Google-certified consent banner (AdSense > Privacy & messaging) before ads serve.
- Slots load lazily and never sit inside the interactive tools.

## 3. Before publishing
- Add your own bench photo in the "What I bought" placeholder.
- Clear the ads income with compliance (outside business activity), per the Buy-Side Rule doc.

## Media (v3, Dec 2026)
- `media/hero-loop.mp4`, `media/diy-film.mp4`, `media/{hero,flatlay,tweezers,hands,finished}.jpg` were generated with Sogni AI (images: z-image turbo; video: LTX 2.5 image-to-video; narration: Qwen3 TTS; music: MiniMax Music 3). They are labelled on the page as illustrative. Replace them with real bench footage as the build happens; keep the file names and the page picks them up.
- Responsive copies live in `media/img/` as AVIF and WebP (`-640`, `-1024`, `-1536`, and the plate sizes). The page uses `<picture>` srcset. Original JPEGs stay as the fallback.
- Source files and the film's edit parts live outside the repo in `~/Documents/wfs-assets`.
- Logo, applied: `brand/mark-light.svg`, `brand/mark-dark.svg`, `brand/favicon.svg`, `brand/apple-touch.png`. A balance staff, half a gilt rim and half still a construction line, jewel at the centre. Alternatives not in use: `brand/alt-monogram.svg` (two wheels), `brand/alt-wordmark.svg` (name, a scribe line, a ruby stop).
- Escapement lab drawings are original vector plates in `escapement.js` (Swiss lever, anchor, deadbeat, co-axial). They replace the old low-resolution Wikimedia clips.
- Fonts are self-hosted in `fonts/` (Archivo variable, Newsreader; SIL Open Font License). Layout styles are in `styles.css`.
