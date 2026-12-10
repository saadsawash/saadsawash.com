import { ProjectCard } from "@/components/ProjectCard/ProjectCard";
import { Section } from "@/components/Section/Section";
import { SectionHeading } from "@/components/SectionHeading/SectionHeading";
import type { Project } from "@/content/site";

import styles from "./WorkSection.module.css";

export type WorkSectionProps = { projects: Project[]; index: number };

/** "Work": the portfolio projects, one row each. */
export function WorkSection({ projects, index }: WorkSectionProps) {
  return (
    <Section id="work" index={index} label="Work" labelledBy="work-title">
      <SectionHeading id="work-title" title="Selected client projects" />
      <div className={styles.list}>
        {projects.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>
    </Section>
  );
}
