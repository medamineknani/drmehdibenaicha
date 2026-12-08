import localFont from "next/font/local";

/**
 * Local variable fonts — self-hosted, so the site never depends on a font
 * CDN at build time or at runtime.
 */
export const inter = localFont({
  src: [
    { path: "../fonts/inter-latin-wght-normal.woff2", weight: "100 900" },
    {
      path: "../fonts/inter-latin-ext-wght-normal.woff2",
      weight: "100 900",
      style: "normal",
    },
  ],
  variable: "--font-inter",
  display: "swap",
  fallback: ["ui-sans-serif", "system-ui", "sans-serif"],
});

export const playfair = localFont({
  src: [
    { path: "../fonts/playfair-display-latin-wght-normal.woff2", weight: "400 900" },
    {
      path: "../fonts/playfair-display-latin-ext-wght-normal.woff2",
      weight: "400 900",
    },
  ],
  variable: "--font-playfair",
  display: "swap",
  fallback: ["ui-serif", "Georgia", "serif"],
});

export const cairo = localFont({
  src: [
    { path: "../fonts/cairo-latin-wght-normal.woff2", weight: "200 1000" },
    { path: "../fonts/cairo-arabic-wght-normal.woff2", weight: "200 1000" },
  ],
  variable: "--font-cairo",
  display: "swap",
  fallback: ["ui-sans-serif", "system-ui", "sans-serif"],
});
