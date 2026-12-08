import { ProjectCard } from "@/components/ProjectCard/ProjectCard";
import { Section } from "@/components/Section/Section";
import { SectionHeading } from "@/components/SectionHeading/SectionHeading";
import type { Project } from "@/content/site";

import styles from "./WorkSection.module.css";

export type WorkSectionProps = { projects: Project[] };

/** "Selected work": the portfolio projects as large cards. */
export function WorkSection({ projects }: WorkSectionProps) {
  return (
    <Section id="work" labelledBy="work-title">
      <SectionHeading id="work-title" eyebrow="Selected work" title="Real projects," accent="start to finish." />
      <div className={styles.grid}>
        {projects.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>
    </Section>
  );
}
