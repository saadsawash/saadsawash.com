import { ButtonLink } from "@/components/ButtonLink/ButtonLink";
import { SectionHeading } from "@/components/SectionHeading/SectionHeading";

import styles from "./NotFoundSection.module.css";

export type NotFoundSectionProps = {
  /** Where the visitor can still reach Saad, shown as a plain mailto link. */
  email: string;
};

/** Body of the 404 page: what happened, and the two ways forward (home, or email). */
export function NotFoundSection({ email }: NotFoundSectionProps) {
  return (
    <section className={styles.notFound} aria-labelledby="not-found-title">
      <div className={styles.inner}>
        <SectionHeading level={1} id="not-found-title" eyebrow="404 · Page not found" title="This page doesn't exist." />
        <p className={styles.copy}>
          The link may be old or mistyped. Everything on this site lives on the homepage.
        </p>
        <div className={styles.actions}>
          <ButtonLink href="/">Go to the homepage</ButtonLink>
          <a href={`mailto:${email}`} className={styles.email}>
            {email}
          </a>
        </div>
      </div>
    </section>
  );
}
