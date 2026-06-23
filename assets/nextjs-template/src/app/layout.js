import "./globals.css";
import { THEME } from "./config";

export const metadata = {
  title: "App Store Screenshots",
  description: "Screenshot framing generator by Maverick",
};

export default function RootLayout({ children }) {
  const fontHref = THEME.googleFont
    ? `https://fonts.googleapis.com/css2?family=${THEME.googleFont}&display=swap`
    : null;
  return (
    <html lang="en">
      <head>
        {fontHref && <link rel="preconnect" href="https://fonts.googleapis.com" />}
        {fontHref && (
          <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        )}
        {fontHref && <link rel="stylesheet" href={fontHref} />}
      </head>
      <body>{children}</body>
    </html>
  );
}
