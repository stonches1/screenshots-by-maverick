---
name: screenshots-by-maverick
description: >-
  Create polished App Store marketing screenshots for iPhone and iPad by framing
  raw app screens inside realistic device mockups with a styled background and
  headline text. Use this whenever the user wants App Store screenshots, iOS
  screenshots, iPhone or iPad screenshots, marketing screenshots, App Store
  Connect listing images, framed app screenshots, device mockup images, or wants
  to turn raw iOS Simulator or iPhone screenshots into submission-ready App Store
  art. Also use when the user mentions "screenshots for my app", "App Store
  screenshots", "app preview images", or asks to make their iOS app screenshots
  look professional. It can also capture raw screens from the iOS Simulator first.
license: MIT
---

# Screenshots by Maverick

Turn raw iOS app screens into submission-ready App Store screenshots for iPhone
and iPad: each raw screen is placed inside a realistic device mockup, on a styled
background, with a short marketing headline above it. The look is driven by a
small config file, so one pipeline serves any iOS app and any visual style.

The pipeline has two stages, and the order matters:

1. Get the **raw app screens first** (the actual app UI, captured from a
   iOS Simulator or iPhone).
2. Then **frame** those raws with a small Next.js generator that composites the
   device mockup, background, and headline, and exports each at the exact App
   Store pixel size.

Always do stage 1 before stage 2. The framing step needs real screens as input;
there is nothing to frame until the raws exist.

## Workflow

### Step 1: Confirm the basics

Ask the user briefly:

- Which devices? iPhone, iPad, or both. Default iPhone only.
- How will they supply raw screens? Already have PNGs, or capture from the iOS
  Simulator now, or another method. See `references/capture-methods.md`.
- One language or several? Default one (`en`).

### Step 2: Let the user choose which screens to show

The user's app has many screens; they decide which ones become screenshots and
in what order. Do not assume a fixed set. App stores allow up to ten per device;
three to five strong screens is typical. How you run this depends on where the
raws come from:

**If the user already has a folder of screenshots:** look at what is there and
show it to them. Read each PNG in the folder and display it inline (the Read tool
renders images), labeled by filename, so they can see what each screen is. Then
ask which ones to use and in what order. For example: "I found 8 screenshots,
shown above. Which should I use, and in what order?" Let them answer naturally
("use the home, the map, and the paywall, in that order").

**If capturing fresh from a simulator or device:** ask first which screens or
features they want to feature (for example home, map, tracker, paywall), and in
what order. Capture only those, in that order. There is no point capturing
screens they will not use.

Lock in the ordered list of chosen screens before moving on. This list becomes
the `SLIDES` order, and each chosen screen gets one headline in the next step.

### Step 3: Run the design Q&A

The visual style is set by a handful of choices. Ask them conversationally and
offer defaults so a user who does not care can move fast. Collect:

- Brand / accent color (hex)
- Headline text color (hex)
- Background style: gradient, solid, or blobs, plus one or two light background colors
- Font (a Google font name like Manrope or Inter, or a system font)
- Headline alignment: left or center
- A short headline for each chosen screen from Step 2 (marketing taglines, not
  the app's UI text). One per screen, in the chosen order.

Full mapping of each answer into config values is in
`references/design-options.md`. Read it before writing the config so the values
land in the right fields.

### Step 4: Scaffold the project

Create a fresh project from the bundled template:

```bash
scripts/init-project.sh <destination-dir> <skill-dir>/assets/nextjs-template
```

This copies the Next.js generator and creates the raw-screenshot input folders.

### Step 5: Get the raw screens in place

Put the chosen screens (and only those) into the input folders, named so the
order matches the choice from Step 2:
`public/screenshots/<locale>/NN-key.png` (phone) and
`public/screenshots-ipad/<locale>/NN-key.png` (tablet). The number prefix sets
the order; the stem after the number must match the slide `key` in the config.

If the user already had a folder, copy the chosen files in under the new names.
If capturing fresh from the iOS Simulator, use `scripts/ios-capture.sh` (it grabs
the current screen, so navigate to each chosen screen, then capture it to the
right filename). Details and other capture methods (existing files, physical
iPhone) are in `references/capture-methods.md`.

### Step 6: Write the config

Edit `src/app/config.js` in the new project. Fill in `THEME` from the design
Q&A, set `DEVICES` (enable iphone and/or ipad), set `LOCALES`, and write the
`SLIDES` array: one entry per chosen screen, in order, each with `key` (matching
the filename stem), `label`, and `headline`. For multiple languages, fill
`COPY[locale]` with localized label/headline pairs. This config file is the only
file that normally changes per app.

### Step 7: Build and export

```bash
cd <destination-dir>
npm install
npx playwright install chromium
npm run dev          # leave running in one shell
node scripts/capture-all.mjs          # in another shell
```

Framed PNGs land in `dist/<device>/<locale>/`, each at the App Store export size
(iPhone 1320x2868, iPad 2064x2752). To render one device or locale only:
`node scripts/capture-all.mjs --locale=en --device=iphone`.

### Step 8: Review and hand off

Open a couple of the exported PNGs and check: the device is large and centered,
the headline does not touch or overlap the device, text is in the right language,
nothing is cropped. If the device crowds the headline, reduce the device width in
`page.js` (the per-device `deviceWidthPct`) or lower its `deviceBottomPct`.

Then tell the user exactly where the finished screenshots are and how they are
organized, so they can find them and upload. The output is grouped by device,
then by language, which matches how App Store Connect accepts uploads (pick a
device, pick a language, drop in the images):

```
dist/
  iphone/
    en/  01-home-en-1320x2868.png, 02-...
    fr/  01-home-fr-1320x2868.png, ...
  ipad/
    en/  01-home-en-2064x2752.png, ...
```

Point the user at the absolute path of the `dist/` folder in their project. Each
filename carries its order, screen, language, and exact pixel size so nothing is
ambiguous. Uploading to App Store Connect is done by the user.

## Tips that save rework

- Capture raws at a consistent aspect ratio per device. The generator scales raws
  to fit the frame, so same-aspect captures of any size work; mismatched aspect
  ratios get cropped.
- Headlines are marketing taglines, not screen descriptions. Keep them to a few
  words per line and lead with the benefit.
- For localized sets, capture the raw screens with the app in that language too,
  not just translated headlines, so the framed result is fully in-language.
- Tablet devices are taller relative to their canvas; if an iPad device touches
  the headline, it usually needs a smaller width than the phone, which the
  template already accounts for.

## Device frames

iPhone slides use a realistic bezel image bundled with the template
(`assets/nextjs-template/public/mockup.png`), so the phone looks like a real
device with rounded metal edges and a dynamic island, not a flat box. The raw
screen is placed inside the bezel's screen cutout. iPad slides use a built-in
polished CSS frame. Neither needs design input. Do not replace the phone with a
plain CSS rectangle; the realistic bezel is what makes the output look premium.

## Files in this skill

- `scripts/init-project.sh` - scaffold a new framing project from the template
- `scripts/ios-capture.sh` - best-effort raw capture from the iOS Simulator
- `assets/nextjs-template/` - the Next.js + Playwright framing generator
  (includes `public/mockup.png`, the iPhone bezel)
- `references/design-options.md` - how design answers map to config
- `references/capture-methods.md` - all the ways to get raw screens
