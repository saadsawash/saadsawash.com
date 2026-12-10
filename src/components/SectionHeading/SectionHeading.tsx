import styles from "./SectionHeading.module.css";

export type SectionHeadingProps = {
  /** Plain part of the heading. */
  title: string;
  /** Italic gold phrase that ends the heading. Reserved for the page title, so it stays special. */
  accent?: string;
  /** Small label above the heading. The page title uses it; sections have the label column instead. */
  eyebrow?: string;
  /** Heading level: 1 for the page title, 2 for sections. */
  level?: 1 | 2;
  /** Id for the heading, so a section can reference it with aria-labelledby. */
  id?: string;
};

/** Serif heading, with an optional label above and an italic gold accent for the page title. */
export function SectionHeading({ title, accent, eyebrow, level = 2, id }: SectionHeadingProps) {
  const Heading = level === 1 ? "h1" : "h2";
  return (
    <div className={styles.wrap}>
      {eyebrow ? <p className={styles.eyebrow}>{eyebrow}</p> : null}
      <Heading id={id} className={level === 1 ? styles.display : styles.heading}>
        {title}
        {accent ? (
          <>
            {" "}
            <em className={styles.accent}>{accent}</em>
          </>
        ) : null}
      </Heading>
    </div>
  );
}
