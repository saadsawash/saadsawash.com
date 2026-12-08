import styles from "./SectionHeading.module.css";

export type SectionHeadingProps = {
  /** Small uppercase label above the heading, with a gold rule. */
  eyebrow: string;
  /** Plain part of the heading. */
  title: string;
  /** Italic gold phrase that ends the heading. */
  accent?: string;
  /** Heading level: 1 for the page title, 2 for sections. */
  level?: 1 | 2;
  /** Id for the heading, so a section can reference it with aria-labelledby. */
  id?: string;
  /** Matches the background the heading sits on. */
  tone?: "dark" | "light";
  align?: "start" | "center";
};

/** Eyebrow label plus serif heading with an optional italic gold accent, the brand's signature pattern. */
export function SectionHeading({
  eyebrow,
  title,
  accent,
  level = 2,
  id,
  tone = "dark",
  align = "start",
}: SectionHeadingProps) {
  const Heading = level === 1 ? "h1" : "h2";
  return (
    <div className={`${styles.wrap} ${styles[tone]} ${styles[align]}`}>
      <p className={styles.eyebrow}>{eyebrow}</p>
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
