/**
 * All homepage copy and data live here, so wording changes never touch components.
 *
 * Only promises Saad has confirmed go on the page. Testimonials stay hidden until real
 * quotes are filled in, so nothing unverified ships.
 */

export const contactEmail = "saad@saadsawash.com";

export const links = {
  linkedin: "https://www.linkedin.com/in/saadsawash/",
  projectEmail: `mailto:${contactEmail}?subject=${encodeURIComponent("New project")}`,
} as const;

/** Facts about Saad for search engines (structured data). Keep in step with the hero copy. */
export const person = {
  name: "Saad Sawash",
  url: "https://saadsawash.com",
  city: "Kirkuk",
  country: "IQ",
  /** The stack named in the hero intro. */
  knowsAbout: ["React", "Next.js", "TypeScript", "Node.js", "Python"],
} as const;

export const hero = {
  eyebrow: "Full-Stack Software Engineer",
  title: "Web apps, platforms and dashboards",
  titleAccent: "for growing businesses.",
  intro:
    "I plan and build the software your business runs on, with React, Next.js, TypeScript, Node.js and Python. Clear updates, no surprises, from Kirkuk to wherever you are.",
  workedWith: ["AvoCore Group", "YURA Health", "Horizon Labs"],
  formerRole: { title: "Programming instructor at", org: "Gate Training Center" },
} as const;

export type Project = {
  slug: string;
  name: string;
  client: string;
  year: string;
  /** What Saad did on the project, in a few words. */
  role: string;
  /** Technologies used. Add once confirmed; the card shows the row only when it is set. */
  stack?: string[];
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
    client: "AvoCore Group",
    year: "2026",
    role: "Planning and development",
    summary: "Helped plan and fully developed the company website for EzCommerce, an AvoCore Group company.",
    image: { src: "/work/ezcommerce.png", alt: "The EzCommerce website homepage" },
    url: "https://ezcommerce.us",
  },
  {
    slug: "analision",
    name: "Analision",
    client: "AvoCore Group",
    year: "2026",
    role: "Development from Figma designs",
    summary:
      "Built the website for an e-commerce warehouse management and analytics platform, from Figma designs.",
    image: { src: "/work/analision.png", alt: "The Analision website homepage" },
    url: "https://analision.com",
  },
];

export type ProcessStep = { title: string; body: string };

export const process: ProcessStep[] = [
  {
    title: "Plan before code",
    body: "We agree on goals, pages and priorities in writing before I build anything.",
  },
  {
    title: "See it working early",
    body: "A live preview link from the first week, so you always see the real thing, not screenshots.",
  },
  {
    title: "Problems flagged early",
    body: "If something will take longer or cost more, you hear it from me first, with options.",
  },
];

export type Testimonial = { quote: string; name: string; org: string };

/** Verbatim excerpts from LinkedIn recommendations (Dan: Jul 6, 2025; Sinan: Jan 22, 2024). */
export const testimonials: Testimonial[] = [
  {
    quote:
      "Saad has a natural ability to bridge the gap between engineering and product. He asks the right questions, challenges assumptions thoughtfully, and brings clarity to ambiguity.",
    name: "Dan M. Lee",
    org: "YURA Health",
  },
  {
    quote:
      "Saad is a talented software engineer… We shipped 4 products together and I enjoyed his contributions as well as proactiveness.",
    name: "Sinan Sari",
    org: "Horizon Labs",
  },
];

export const replyTime = "one working day";
