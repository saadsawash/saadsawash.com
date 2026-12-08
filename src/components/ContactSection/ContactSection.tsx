import { ButtonLink } from "@/components/ButtonLink/ButtonLink";
import { Section } from "@/components/Section/Section";
import { SectionHeading } from "@/components/SectionHeading/SectionHeading";

import styles from "./ContactSection.module.css";

export type ContactSectionProps = {
  email: string;
  /** mailto link with a prefilled subject. */
  projectHref: string;
  /** e.g. "one working day". */
  replyTime: string;
};

/** Closing call to action: one button, with the plain email address as a fallback. */
export function ContactSection({ email, projectHref, replyTime }: ContactSectionProps) {
  return (
    <Section id="contact" labelledBy="contact-title">
      <div className={styles.center}>
        <SectionHeading
          id="contact-title"
          align="center"
          eyebrow="Contact"
          title="Have something to build?"
          accent="Let's talk."
        />
        <p className={styles.copy}>Tell me about your project. I reply within {replyTime}.</p>
        <ButtonLink href={projectHref}>Start a project</ButtonLink>
        <a href={`mailto:${email}`} className={styles.email}>
          {email}
        </a>
      </div>
    </Section>
  );
}
