import type { ReactNode } from "react";

import styles from "./Section.module.css";

export type SectionProps = {
  /** Anchor id used by in-page navigation. */
  id?: string;
  /** Position on the page, shown as "01", "02"… in the label column. */
  index: number;
  /** Short plain name for the section, e.g. "Work". */
  label: string;
  /** Accessible name for the region, usually the id of its heading. */
  labelledBy?: string;
  children: ReactNode;
};

/**
 * Page band with the site's one layout: a numbered label column on the left and the content
 * on the right. Every section uses it, so the page reads as one system and is easy to skim.
 */
export function Section({ id, index, label, labelledBy, children }: SectionProps) {
  return (
    <section id={id} className={styles.section} aria-labelledby={labelledBy}>
      <div className={styles.inner}>
        <p className={styles.rail}>
          <span className={styles.number}>{String(index).padStart(2, "0")}</span>
          <span>{label}</span>
        </p>
        <div className={styles.content}>{children}</div>
      </div>
    </section>
  );
}
