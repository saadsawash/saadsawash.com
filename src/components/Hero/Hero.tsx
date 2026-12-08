import { ButtonLink } from "@/components/ButtonLink/ButtonLink";
import { SectionHeading } from "@/components/SectionHeading/SectionHeading";

import styles from "./Hero.module.css";

export type HeroProps = {
  eyebrow: string;
  title: string;
  titleAccent: string;
  intro: string;
  primaryCta: { label: string; href: string };
  secondaryCta: { label: string; href: string };
  workedWith: readonly string[];
  formerRole?: { title: string; org: string };
};

/** Page opener: positioning headline, one-paragraph pitch, client and recruiter paths, and credibility line. */
export function Hero({ eyebrow, title, titleAccent, intro, primaryCta, secondaryCta, workedWith, formerRole }: HeroProps) {
  return (
    <section className={styles.hero} aria-labelledby="hero-title">
      <div className={styles.inner}>
        <SectionHeading level={1} id="hero-title" eyebrow={eyebrow} title={title} accent={titleAccent} />
        <p className={styles.intro}>{intro}</p>
        <div className={styles.ctas}>
          <ButtonLink href={primaryCta.href}>{primaryCta.label}</ButtonLink>
          <ButtonLink href={secondaryCta.href} variant="outline">
            {secondaryCta.label}
          </ButtonLink>
        </div>
        <p className={styles.credits}>
          <span className={styles.label}>Worked with</span>
          {workedWith.map((org) => (
            <span key={org} className={styles.org}>
              {org}
            </span>
          ))}
          {formerRole ? (
            <span className={styles.former}>
              {formerRole.title} <span className={styles.orgName}>{formerRole.org}</span>
            </span>
          ) : null}
        </p>
      </div>
    </section>
  );
}
