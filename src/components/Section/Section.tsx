import type { ReactNode } from "react";

import styles from "./Section.module.css";

export type SectionProps = {
  /** Anchor id used by in-page navigation. */
  id?: string;
  /** Dark charcoal (default) or light paper background. */
  tone?: "dark" | "light";
  /** Adds a hairline above the section, for two dark sections in a row. */
  divided?: boolean;
  /** Accessible name for the region, usually the id of its heading. */
  labelledBy?: string;
  children: ReactNode;
};

/** Full-width page band with consistent vertical rhythm and a centered content column. */
export function Section({ id, tone = "dark", divided = false, labelledBy, children }: SectionProps) {
  const className = [styles.section, styles[tone], divided ? styles.divided : ""].filter(Boolean).join(" ");
  return (
    <section id={id} className={className} aria-labelledby={labelledBy} data-tone={tone}>
      <div className={styles.inner}>{children}</div>
    </section>
  );
}
