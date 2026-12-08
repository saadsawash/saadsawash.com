import { Newsreader } from "next/font/google";

/**
 * Brand serif for headlines. Sitka (used in the logo) is a Windows system font that
 * can't be licensed for the web, so Newsreader stands in: it has optical sizes and a
 * refined italic, like Sitka. Body text uses the visitor's system sans (no download).
 */
export const newsreader = Newsreader({
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["opsz"],
  variable: "--font-newsreader",
  display: "swap",
});
