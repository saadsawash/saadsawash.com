import type { Metadata, Viewport } from "next";

import { SiteFooter } from "@/components/SiteFooter/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader/SiteHeader";
import { hero, links, measuredLoadTime } from "@/content/site";

import { newsreader } from "./fonts";
import "./globals.css";

const description = `${hero.eyebrow} building web apps, platforms and dashboards for growing businesses with React, Next.js, TypeScript, Node.js and Python.`;

export const metadata: Metadata = {
  metadataBase: new URL("https://saadsawash.com"),
  title: {
    default: "Saad Sawash · Web apps, platforms and dashboards for growing businesses",
    template: "%s · Saad Sawash",
  },
  description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: "Saad Sawash",
    title: "Saad Sawash · Full-Stack Software Engineer",
    description,
  },
};

export const viewport: Viewport = {
  themeColor: "#1b1a18",
  colorScheme: "dark",
};

const nav = [
  { label: "Work", href: "/#work" },
  { label: "How I work", href: "/#how-i-work" },
  { label: "Writing", href: "/#writing" },
];

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={newsreader.variable}>
      <body>
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <SiteHeader nav={nav} cta={{ label: "Start a project", href: "/#contact" }} />
        <main id="main">{children}</main>
        <SiteFooter linkedinUrl={links.linkedin} loadTime={measuredLoadTime} />
      </body>
    </html>
  );
}
