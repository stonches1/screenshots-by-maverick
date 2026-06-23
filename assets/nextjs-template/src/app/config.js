// =============================================================================
// Screenshots by Maverick - project configuration
//
// This is the ONLY file you normally edit per app. The design Q&A fills it in.
// Everything else (the framing engine, the capture driver) reads from here.
//
// Raw app screenshots go in:
//   public/screenshots/<locale>/<NN-name>.png         (phone)
//   public/screenshots-ipad/<locale>/<NN-name>.png    (tablet, optional)
// The filename order (01-, 02-, ...) must match the `slides` order below.
// =============================================================================

export const THEME = {
  // Brand / accent color used for labels and the headline accent.
  primary: "#0F5238",
  // Headline text color.
  headline: "#0F2A1E",
  // Small label (eyebrow) text color. Falls back to primary if omitted.
  label: "#0F5238",
  // Background style: "gradient" | "solid" | "blobs"
  backgroundStyle: "gradient",
  // Two colors used by gradient / blobs. For "solid", only bg1 is used.
  bg1: "#E8F3EC",
  bg2: "#FBFBF4",
  // Font family applied to overlay text (must be a web-safe or Google font name).
  // The font is loaded in layout.js if it is a Google font.
  fontFamily: "Manrope",
  googleFont: "Manrope:wght@400;600;700;800",
  // Headline alignment: "left" | "center"
  headlineAlign: "left",
};
// Device frames: iPhone uses a realistic bezel image (public/mockup.png); iPad
// uses a polished CSS frame. Both are built in, no per-app choice needed.

// Devices to render. width/height are the App Store export pixel sizes.
// iPhone 6.9" = 1320x2868. iPad 13" = 2064x2752.
export const DEVICES = {
  iphone: { enabled: true, width: 1320, height: 2868, screenDir: "screenshots" },
  ipad: { enabled: false, width: 2064, height: 2752, screenDir: "screenshots-ipad" },
};

// The locales you have raw screenshots for. "en" is the default single-locale.
export const LOCALES = ["en"];

// One entry per screenshot, in order. `key` matches the raw filename stem
// after the number (e.g. key "home" -> 01-home.png). `label` is the small
// eyebrow line, `headline` is the big text (use \n for line breaks).
// To localize, make label/headline objects keyed by locale (see COPY below).
export const SLIDES = [
  { key: "home", label: "LIVE DASHBOARD", headline: "Everything at\na glance." },
  { key: "details", label: "DEEP DIVE", headline: "Understand\nthe details." },
  { key: "feature3", label: "ON THE MAP", headline: "See it\nanywhere." },
  { key: "feature4", label: "TRACK IT", headline: "Find your\npatterns." },
  { key: "feature5", label: "STAY AHEAD", headline: "Never miss\na thing." },
];

// Optional per-locale copy override. If a locale is missing here, SLIDES is used.
// Shape: COPY[locale] = [{label, headline}, ...] in the same order as SLIDES.
export const COPY = {
  // es: [{ label: "PANEL EN VIVO", headline: "Todo de\nun vistazo." }, ...],
};

// Returns the {label, headline} for a slide index in a given locale.
export function copyFor(locale, index) {
  const loc = COPY[locale];
  if (loc && loc[index]) return loc[index];
  const s = SLIDES[index];
  return { label: s.label, headline: s.headline };
}
