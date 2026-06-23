"use client";

import { useEffect, useRef, useState } from "react";
import { THEME, DEVICES, LOCALES, SLIDES, copyFor } from "./config";

// -----------------------------------------------------------------------------
// Background
// -----------------------------------------------------------------------------
function Background({ w, h }) {
  if (THEME.backgroundStyle === "solid") {
    return <div style={{ position: "absolute", inset: 0, background: THEME.bg1 }} />;
  }
  if (THEME.backgroundStyle === "blobs") {
    return (
      <div style={{ position: "absolute", inset: 0, overflow: "hidden", background: THEME.bg2 }}>
        <div
          style={{
            position: "absolute",
            width: w * 1.2,
            height: w * 1.2,
            top: -w * 0.35,
            left: -w * 0.3,
            borderRadius: "50%",
            background: THEME.bg1,
            opacity: 0.9,
            filter: "blur(8px)",
          }}
        />
        <div
          style={{
            position: "absolute",
            width: w * 0.9,
            height: w * 0.9,
            bottom: -w * 0.2,
            right: -w * 0.25,
            borderRadius: "50%",
            background: THEME.primary,
            opacity: 0.18,
            filter: "blur(20px)",
          }}
        />
      </div>
    );
  }
  // gradient (default)
  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        background: `linear-gradient(160deg, ${THEME.bg1} 0%, ${THEME.bg2} 100%)`,
      }}
    />
  );
}

// -----------------------------------------------------------------------------
// Caption (eyebrow label + headline)
// -----------------------------------------------------------------------------
function Caption({ label, headline, w }) {
  const align = THEME.headlineAlign === "center" ? "center" : "left";
  return (
    <div style={{ textAlign: align, fontFamily: `"${THEME.fontFamily}", sans-serif` }}>
      <div
        style={{
          color: THEME.label || THEME.primary,
          fontSize: w * 0.032,
          fontWeight: 700,
          letterSpacing: w * 0.004,
          marginBottom: w * 0.03,
          textTransform: "uppercase",
        }}
      >
        {label}
      </div>
      <div
        style={{
          color: THEME.headline,
          fontSize: w * 0.082,
          lineHeight: 1.05,
          fontWeight: 800,
          whiteSpace: "pre-line",
        }}
      >
        {headline}
      </div>
    </div>
  );
}

// -----------------------------------------------------------------------------
// iPhone device: a realistic bezel PNG (public/mockup.png) with the raw screen
// placed inside its transparent screen cutout at fixed percentages. This reads
// as a real phone (rounded metal edges, dynamic island) rather than a flat box.
// The percentages are measured from the bundled 1022x2082 bezel.
// -----------------------------------------------------------------------------
const MK_W = 1022;
const MK_H = 2082;
const SC_L = (52 / MK_W) * 100;
const SC_T = (46 / MK_H) * 100;
const SC_W = (918 / MK_W) * 100;
const SC_H = (1990 / MK_H) * 100;
const SC_RX = (126 / 918) * 100;
const SC_RY = (126 / 1990) * 100;

function PhoneDevice({ src }) {
  return (
    <div style={{ position: "relative", aspectRatio: `${MK_W}/${MK_H}`, width: "100%" }}>
      <img src="/mockup.png" alt="" draggable={false} style={{ display: "block", width: "100%", height: "100%" }} />
      <div
        style={{
          position: "absolute",
          zIndex: 10,
          overflow: "hidden",
          left: `${SC_L}%`,
          top: `${SC_T}%`,
          width: `${SC_W}%`,
          height: `${SC_H}%`,
          borderRadius: `${SC_RX}% / ${SC_RY}%`,
        }}
      >
        <img
          src={src}
          alt=""
          draggable={false}
          style={{ display: "block", width: "100%", height: "100%", objectFit: "cover", objectPosition: "top" }}
        />
      </div>
    </div>
  );
}

// -----------------------------------------------------------------------------
// iPad device: a polished CSS frame (gradient metal body, front camera dot,
// inner screen). No asset needed, and it reads as a real tablet.
// -----------------------------------------------------------------------------
function TabletDevice({ src }) {
  return (
    <div style={{ position: "relative", aspectRatio: "770/1000", width: "100%" }}>
      <div
        style={{
          width: "100%",
          height: "100%",
          borderRadius: "5% / 3.6%",
          background: "linear-gradient(180deg, #2C2C2E 0%, #1C1C1E 100%)",
          position: "relative",
          overflow: "hidden",
          boxShadow: "inset 0 0 0 1px rgba(255,255,255,0.1), 0 8px 40px rgba(0,0,0,0.35)",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: "1.2%",
            left: "50%",
            transform: "translateX(-50%)",
            width: "0.9%",
            height: "0.65%",
            borderRadius: "50%",
            background: "#111113",
            border: "1px solid rgba(255,255,255,0.08)",
            zIndex: 20,
          }}
        />
        <div
          style={{
            position: "absolute",
            left: "4%",
            top: "2.8%",
            width: "92%",
            height: "94.4%",
            borderRadius: "2.2% / 1.6%",
            overflow: "hidden",
            background: "#000",
          }}
        >
          <img
            src={src}
            alt=""
            draggable={false}
            style={{ display: "block", width: "100%", height: "100%", objectFit: "cover", objectPosition: "top" }}
          />
        </div>
      </div>
    </div>
  );
}

function Device({ src, deviceType }) {
  return deviceType === "ipad" ? <TabletDevice src={src} /> : <PhoneDevice src={src} />;
}

// -----------------------------------------------------------------------------
// One slide = background + caption (top) + device (bottom, enlarged)
// -----------------------------------------------------------------------------
function Slide({ device, locale, index }) {
  const dev = DEVICES[device];
  const w = dev.width;
  const h = dev.height;
  const { label, headline } = copyFor(locale, index);
  const slide = SLIDES[index];
  const src = `/${dev.screenDir}/${locale}/${String(index + 1).padStart(2, "0")}-${slide.key}.png`;

  // Phone sits larger and lower; tablet is wider but kept clear of the headline.
  const isTablet = device === "ipad";
  const deviceWidthPct = isTablet ? 76 : 92;
  const deviceBottomPct = isTablet ? -5 : -10;
  const captionLeftPct = THEME.headlineAlign === "center" ? 8 : 8;

  return (
    <div
      className="stage"
      style={{ width: w, height: h, position: "relative", overflow: "hidden" }}
    >
      <Background w={w} h={h} />
      <div
        style={{
          position: "absolute",
          top: w * 0.12,
          left: `${captionLeftPct}%`,
          right: `${captionLeftPct}%`,
        }}
      >
        <Caption label={label} headline={headline} w={w} />
      </div>
      <div
        style={{
          position: "absolute",
          left: "50%",
          bottom: `${deviceBottomPct}%`,
          width: `${deviceWidthPct}%`,
          transform: "translateX(-50%)",
        }}
      >
        <Device src={src} deviceType={device} />
      </div>
    </div>
  );
}

// -----------------------------------------------------------------------------
// Page: reads ?locale=&device=&slide= and exposes capture hooks for Playwright
// -----------------------------------------------------------------------------
export default function Page() {
  const [params, setParams] = useState(null);
  const stageRef = useRef(null);

  useEffect(() => {
    const sp = new URLSearchParams(window.location.search);
    const locale = sp.get("locale") || LOCALES[0] || "en";
    const device = sp.get("device") || "iphone";
    setParams({ locale, device });

    // Hooks for the headless capture driver. Rendering is driven by the URL
    // ?slide= param; Playwright screenshots the .stage element directly, which
    // is far more reliable than canvas rasterization (fonts and shadows render
    // exactly as the browser draws them).
    window.__slideKeys = SLIDES.map((s) => s.key);
    window.__slideCount = SLIDES.length;
    window.__ready = true;
  }, []);

  if (!params) return null;

  const sp = typeof window !== "undefined" ? new URLSearchParams(window.location.search) : null;
  const index = sp ? parseInt(sp.get("slide") || "0", 10) : 0;

  return (
    <div ref={stageRef}>
      <Slide device={params.device} locale={params.locale} index={index} />
    </div>
  );
}
