#!/usr/bin/env node
// =============================================================================
// Headless framing driver (Screenshots by Maverick)
//
// Visits the running dev server once per device + locale + slide, waits for
// images and fonts to settle, screenshots the .stage element, and writes
// App Store sized PNGs to ./dist/<device>/<locale>/NN-key.png
//
// Requires the dev server running (npm run dev) at http://localhost:3000.
//
// Usage:
//   node scripts/capture-all.mjs
//   node scripts/capture-all.mjs --locale=en --device=iphone
//   BASE_URL=http://localhost:3001 node scripts/capture-all.mjs
// =============================================================================

import { chromium } from "playwright";
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const OUT = path.join(ROOT, "dist");
const BASE_URL = process.env.BASE_URL || "http://localhost:3000";

// Load config (LOCALES, DEVICES, SLIDES) straight from the app config.
const cfg = await import(pathToFileURL(path.join(ROOT, "src/app/config.js")).href);

const args = Object.fromEntries(
  process.argv
    .slice(2)
    .map((a) => a.replace(/^--/, "").split("="))
    .filter((p) => p.length === 2)
);

const allDevices = Object.entries(cfg.DEVICES)
  .filter(([, d]) => d.enabled)
  .map(([name]) => name);
const devices = args.device ? [args.device] : allDevices;
const locales = args.locale ? [args.locale] : cfg.LOCALES;

async function ensureDir(p) {
  await fs.mkdir(p, { recursive: true });
}

async function main() {
  console.log(`[capture] base: ${BASE_URL}`);
  console.log(`[capture] devices: ${devices.join(", ")}`);
  console.log(`[capture] locales: ${locales.join(", ")}`);

  const browser = await chromium.launch();
  let total = 0;

  for (const device of devices) {
    const dev = cfg.DEVICES[device];
    const page = await browser.newPage({
      viewport: { width: dev.width, height: dev.height },
      deviceScaleFactor: 1,
    });
    page.on("pageerror", (e) => console.error(`[page error] ${e.message}`));

    for (const locale of locales) {
      const outDir = path.join(OUT, device, locale);
      await ensureDir(outDir);

      for (let i = 0; i < cfg.SLIDES.length; i++) {
        const slide = cfg.SLIDES[i];
        const url = `${BASE_URL}/?locale=${encodeURIComponent(locale)}&device=${device}&slide=${i}`;
        await page.goto(url, { waitUntil: "networkidle" });

        // Wait for the React hooks and for every image to load.
        await page.waitForFunction(() => window.__ready === true, { timeout: 15000 });
        await page
          .waitForFunction(
            () => {
              const imgs = Array.from(document.querySelectorAll("img"));
              return imgs.length > 0 && imgs.every((im) => im.complete && im.naturalWidth > 0);
            },
            { timeout: 30000 }
          )
          .catch(() => {});
        await page.evaluate(() => document.fonts && document.fonts.ready);
        await page.waitForTimeout(350);

        const stage = await page.$(".stage");
        if (!stage) {
          console.log(`    MISSING stage for ${device}/${locale}/${slide.key}`);
          continue;
        }
        const num = String(i + 1).padStart(2, "0");
        const file = path.join(outDir, `${num}-${slide.key}-${locale}-${dev.width}x${dev.height}.png`);
        await stage.screenshot({ path: file });
        const stat = await fs.stat(file);
        console.log(`    ${path.basename(file)}  ${(stat.size / 1024).toFixed(0)} KB`);
        total++;
      }
    }
    await page.close();
  }

  await browser.close();
  console.log(`\n[capture] done: ${total} files -> ${OUT}`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
