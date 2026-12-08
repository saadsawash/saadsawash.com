import styles from "./SiteFooter.module.css";

export type SiteFooterProps = {
  linkedinUrl: string;
  /** Measured page load time, e.g. "0.8s". The performance note is hidden until it's set. */
  loadTime?: string | null;
};

/** Page footer: name and location, an optional performance note, and profile links. */
export function SiteFooter({ linkedinUrl, loadTime }: SiteFooterProps) {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <p className={styles.item}>Saad Sawash · Kirkuk, Iraq</p>
        {loadTime ? <p className={styles.item}>This site loads in {loadTime} and meets WCAG AA.</p> : null}
        <a href={linkedinUrl} className={styles.link} target="_blank" rel="noopener noreferrer">
          LinkedIn<span className="visually-hidden"> (opens in a new tab)</span>
        </a>
      </div>
    </footer>
  );
}
