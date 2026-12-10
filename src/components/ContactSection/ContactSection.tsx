import { ButtonLink } from "@/components/ButtonLink/ButtonLink";
import { LiveClocks } from "@/components/LiveClocks/LiveClocks";
import { Section } from "@/components/Section/Section";
import { SectionHeading } from "@/components/SectionHeading/SectionHeading";

import styles from "./ContactSection.module.css";

export type ContactSectionProps = {
  email: string;
  /** mailto link with a prefilled subject. */
  projectHref: string;
  /** e.g. "one working day". */
  replyTime: string;
  index: number;
  /** Fixed time for stories and tests; the live site uses the visitor's clock. */
  now?: Date;
};

/** Closing call to action, with the live clocks that show how Kirkuk's hours overlap with the client's. */
export function ContactSection({ email, projectHref, replyTime, index, now }: ContactSectionProps) {
  return (
    <Section id="contact" index={index} label="Contact" labelledBy="contact-title">
      <div className={styles.grid}>
        <div>
          <SectionHeading id="contact-title" title="Have something to build? Tell me about it." />
          <p className={styles.copy}>I reply within {replyTime}.</p>
          <div className={styles.actions}>
            <ButtonLink href={projectHref}>Start a project</ButtonLink>
            <a href={`mailto:${email}`} className={styles.email}>
              {email}
            </a>
          </div>
        </div>
        <div className={styles.hours}>
          <h3 className={styles.hoursTitle}>Working hours</h3>
          <LiveClocks now={now} />
          <p className={styles.note}>
            I work with teams in the US and Europe. Kirkuk is on UTC+3 all year, so my afternoon lines up with the US
            morning.
          </p>
        </div>
      </div>
    </Section>
  );
}
