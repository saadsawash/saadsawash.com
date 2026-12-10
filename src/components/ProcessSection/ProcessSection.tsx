import { Section } from "@/components/Section/Section";
import { SectionHeading } from "@/components/SectionHeading/SectionHeading";
import type { ProcessStep } from "@/content/site";

import styles from "./ProcessSection.module.css";

export type ProcessSectionProps = { steps: ProcessStep[]; index: number };

/** "How I work": numbered working commitments, one row each so the titles scan as a list. */
export function ProcessSection({ steps, index }: ProcessSectionProps) {
  return (
    <Section id="how-i-work" index={index} label="How I work" labelledBy="how-title">
      <SectionHeading id="how-title" title="How a project runs with me" />
      <ol className={styles.steps}>
        {steps.map((step, i) => (
          <li key={step.title} className={styles.step}>
            <span className={styles.number} aria-hidden="true">
              {String(i + 1).padStart(2, "0")}
            </span>
            <h3 className={styles.title}>{step.title}</h3>
            <p className={styles.body}>{step.body}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
