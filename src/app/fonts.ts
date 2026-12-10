import { IBM_Plex_Mono, IBM_Plex_Sans, Newsreader } from "next/font/google";

/**
 * Brand serif for headlines. Sitka (used in the logo) is a Windows system font that
 * can't be licensed for the web, so Newsreader stands in: it has optical sizes and a
 * refined italic, like Sitka.
 */
export const newsreader = Newsreader({
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["opsz"],
  variable: "--font-newsreader",
  display: "swap",
});

/** Body text. Plex's humanist shapes sit well beside the serif and stay legible at small sizes. */
export const plexSans = IBM_Plex_Sans({
  subsets: ["latin"],
  variable: "--font-plex-sans",
  display: "swap",
});

/** Labels and facts (section numbers, client, year, clocks): the engineer's voice. */
export const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-plex-mono",
  display: "swap",
});

/** All font variables, for the root element. */
export const fontVariables = [newsreader.variable, plexSans.variable, plexMono.variable].join(" ");
