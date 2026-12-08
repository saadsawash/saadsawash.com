/**
 * All homepage copy and data live here, so wording changes never touch components.
 *
 * Items marked "CONFIRM" are working assumptions from the approved mockup that Saad
 * still has to confirm before launch. Optional sections (testimonials, performance
 * note) stay hidden until real content is filled in, so nothing unverified ships.
 */

export const contactEmail = "saad@saadsawash.com";

export const links = {
  linkedin: "https://www.linkedin.com/in/saadsawash/",
  projectEmail: `mailto:${contactEmail}?subject=${encodeURIComponent("New project")}`,
} as const;

export const hero = {
  eyebrow: "Full-Stack Software Engineer",
  title: "Web apps, platforms and dashboards",
  titleAccent: "for growing businesses.",
  intro:
    "I plan and build the software your business runs on, with React, Next.js, TypeScript, Node.js and Python. Clear updates, no surprises, from Kirkuk to wherever you are.",
  workedWith: ["AvoCore Group", "YURA Health", "Horizon Labs"],
  formerRole: { title: "Former programming instructor at", org: "Gate Training Center" },
} as const;

export type Project = {
  slug: string;
  name: string;
  tag: string;
  summary: string;
  image: { src: string; alt: string };
  url: string;
  /** Set once the case study page exists; the card hides the link until then. */
  caseStudyHref?: string;
};

export const projects: Project[] = [
  {
    slug: "ezcommerce",
    name: "EzCommerce",
    tag: "AvoCore Group · 2026",
    summary: "Helped plan and fully developed the company website for EzCommerce, an AvoCore Group company.",
    image: { src: "/work/ezcommerce.png", alt: "The EzCommerce website homepage" },
    url: "https://ezcommerce.us",
  },
  {
    slug: "analision",
    name: "Analision",
    tag: "AvoCore Group · 2026",
    summary:
      "Built the website for an e-commerce warehouse management and analytics platform, from Figma designs.",
    image: { src: "/work/analision.png", alt: "The Analision website homepage" },
    url: "https://analision.com",
  },
];

export type ProcessStep = { title: string; body: string };

// CONFIRM: update rhythm (twice a week) and demo day (Friday), plus steps 1 and 4.
export const process: ProcessStep[] = [
  {
    title: "Plan before code",
    body: "We agree on goals, pages and priorities in writing before I build anything.",
  },
  {
    title: "Updates you can count on",
    body: "A short written update twice a week, in plain English, with what's done and what's next.",
  },
  {
    title: "See it working early",
    body: "A live preview link from the first week, plus a demo every Friday.",
  },
  {
    title: "Problems flagged early",
    body: "If something will take longer or cost more, you hear it from me first, with options.",
  },
];

export type Testimonial = { quote: string; name: string; org: string };

// Empty until Saad picks real quotes from his LinkedIn recommendations (Dan M. Lee, Sinan Sari).
export const testimonials: Testimonial[] = [];

/** Working hours in Kirkuk local time, 24-hour clock. CONFIRM: assumed 11:00–20:00. */
export const workingHours = { start: 11, end: 20 } as const;

export type Post = { title: string; date?: string; href?: string };

export const posts: Post[] = [
  {
    title: "What it really costs to get paid in Iraq",
    date: "Dec 2026",
    href: "https://www.linkedin.com/feed/update/urn:li:activity:7536093387519660032/",
  },
  { title: "Advice from my first tech-day talk, revisited" },
  { title: "Building the EzCommerce website" },
];

// CONFIRM: reply time.
export const replyTime = "one working day";

/** Measured load time, e.g. "0.8s". Hidden until measured on the live site. */
export const measuredLoadTime: string | null = null;
