import styles from "./SiteFooter.module.css";

export type SiteFooterProps = { linkedinUrl: string };

/** Page footer: name and location, and profile links. */
export function SiteFooter({ linkedinUrl }: SiteFooterProps) {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <p className={styles.item}>Saad Sawash · Kirkuk, Iraq</p>
        <a href={linkedinUrl} className={styles.link} target="_blank" rel="noopener noreferrer">
          LinkedIn<span className="visually-hidden"> (opens in a new tab)</span>
        </a>
      </div>
    </footer>
  );
}
