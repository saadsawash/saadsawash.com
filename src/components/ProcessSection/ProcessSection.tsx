import { Section } from "@/components/Section/Section";
import { SectionHeading } from "@/components/SectionHeading/SectionHeading";
import type { ProcessStep } from "@/content/site";

import styles from "./ProcessSection.module.css";

export type ProcessSectionProps = { steps: ProcessStep[] };

/** "How I work": numbered, concrete working commitments on a light band. */
export function ProcessSection({ steps }: ProcessSectionProps) {
  return (
    <Section id="how-i-work" tone="light" labelledBy="how-title">
      <SectionHeading
        id="how-title"
        tone="light"
        eyebrow="How I work"
        title="Reliable is a process,"
        accent="not a promise."
      />
      <ol className={styles.steps}>
        {steps.map((step, index) => (
          <li key={step.title} className={styles.step}>
            <span className={styles.number} aria-hidden="true">
              {String(index + 1).padStart(2, "0")}
            </span>
            <h3 className={styles.title}>{step.title}</h3>
            <p className={styles.body}>{step.body}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
