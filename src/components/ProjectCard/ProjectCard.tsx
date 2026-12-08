import Image from "next/image";
import Link from "next/link";

import type { Project } from "@/content/site";

import styles from "./ProjectCard.module.css";

export type ProjectCardProps = {
  project: Project;
  /** Heading level inside the page outline; cards sit under a section h2 by default. */
  headingLevel?: 2 | 3;
};

const PROCESS = ["Brief", "Plan", "Build", "Result"] as const;

/** A portfolio project: screenshot, client line, summary, and links to the live site and case study. */
export function ProjectCard({ project, headingLevel = 3 }: ProjectCardProps) {
  const Heading = headingLevel === 2 ? "h2" : "h3";
  return (
    <article className={styles.card}>
      <Image
        className={styles.image}
        src={project.image.src}
        alt={project.image.alt}
        width={1200}
        height={628}
        sizes="(max-width: 860px) 100vw, 560px"
      />
      <div className={styles.body}>
        <p className={styles.tag}>{project.tag}</p>
        <Heading className={styles.name}>{project.name}</Heading>
        <p className={styles.summary}>{project.summary}</p>
        <ul className={styles.steps} aria-label="Case study covers">
          {PROCESS.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ul>
        <div className={styles.links}>
          {project.caseStudyHref ? (
            <Link href={project.caseStudyHref} className={styles.link}>
              Read the case study<span className="visually-hidden">: {project.name}</span>
            </Link>
          ) : null}
          <a href={project.url} className={styles.link} target="_blank" rel="noopener noreferrer">
            Visit the live site<span className="visually-hidden">: {project.name} (opens in a new tab)</span>
          </a>
        </div>
      </div>
    </article>
  );
}
