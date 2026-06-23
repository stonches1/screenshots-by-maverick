# Screenshots by Maverick

A skill that turns raw iOS app screens into polished App Store marketing
screenshots for iPhone and iPad. Each raw screen is placed inside a realistic
device mockup, on a styled background, with a short marketing headline above it.
The visual style is driven by a small config file, so one pipeline works for any
iOS app and any look.

Built by Maverick.

## What it does

1. Asks you a few design questions (brand color, background, font, headline tone).
2. Helps you get raw app screens (you supply PNGs, or capture from the iOS
   Simulator).
3. Frames those screens with a Next.js generator and exports each at the exact
   App Store pixel size (iPhone 1320x2868, iPad 2064x2752).

The result is a `dist/` folder of submission-ready screenshots per device and
language.

## How to use it

This is a skill. Point your assistant at this repository and ask it to install
the skill, then ask for App Store screenshots. For example:

```
Install the skill at https://github.com/stonches1/screenshots-by-maverick
then make App Store screenshots for my app.
```

The skill walks you through the design questions, gets your raw screens, and
produces the framed images.

## Doing it by hand

You can also run the generator directly without the skill:

```bash
# 1. Scaffold a project from the template
scripts/init-project.sh ./my-screenshots assets/nextjs-template

# 2. Put raw PNGs in my-screenshots/public/screenshots/en/01-home.png etc.

# 3. Edit my-screenshots/src/app/config.js (theme, slides, devices)

# 4. Build
cd my-screenshots
npm install
npx playwright install chromium
npm run dev                       # one shell
node scripts/capture-all.mjs      # another shell
```

Framed PNGs land in `dist/<device>/<locale>/`.

## Requirements

- Node.js 18 or newer
- For iOS Simulator capture: macOS with Xcode command line tools

## Repository layout

```
screenshots-by-maverick/
  SKILL.md                      the skill entry point
  scripts/
    init-project.sh             scaffold a framing project
    ios-capture.sh              best-effort iOS Simulator capture
  references/
    design-options.md           design answers mapped to config
    capture-methods.md          ways to get raw screens
  assets/nextjs-template/       the Next.js + Playwright generator
```

## License

MIT. See `LICENSE`.
