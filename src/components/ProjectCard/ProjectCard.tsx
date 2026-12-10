import Image from "next/image";
import Link from "next/link";

import type { Project } from "@/content/site";

import styles from "./ProjectCard.module.css";

export type ProjectCardProps = {
  project: Project;
  /** Heading level inside the page outline; cards sit under a section h2 by default. */
  headingLevel?: 2 | 3;
};

/**
 * A portfolio project as one skimmable row: name, the facts (client, year, role, stack),
 * a one-line summary and links, beside a screenshot in a neutral browser frame.
 */
export function ProjectCard({ project, headingLevel = 3 }: ProjectCardProps) {
  const Heading = headingLevel === 2 ? "h2" : "h3";
  const facts: [string, string][] = [
    ["Client", project.client],
    ["Year", project.year],
    ["Role", project.role],
  ];
  if (project.stack?.length) facts.push(["Stack", project.stack.join(", ")]);

  return (
    <article className={styles.card}>
      <div className={styles.body}>
        <Heading className={styles.name}>{project.name}</Heading>
        <dl className={styles.facts}>
          {facts.map(([term, value]) => (
            <div key={term} className={styles.fact}>
              <dt>{term}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
        <p className={styles.summary}>{project.summary}</p>
        <div className={styles.links}>
          {project.caseStudyHref ? (
            <Link href={project.caseStudyHref} className={styles.link}>
              Read the case study<span className="visually-hidden">: {project.name}</span>
            </Link>
          ) : null}
          <a href={project.url} className={styles.link} target="_blank" rel="noopener noreferrer">
            Visit the live site<span className="visually-hidden">: {project.name} (opens in a new tab)</span>
            <span aria-hidden="true"> ↗</span>
          </a>
        </div>
      </div>
      <div className={styles.frame}>
        <div className={styles.bar} aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
        <Image
          className={styles.image}
          src={project.image.src}
          alt={project.image.alt}
          width={1200}
          height={628}
          sizes="(max-width: 860px) 100vw, 560px"
        />
      </div>
    </article>
  );
}
