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

/** Page opener: positioning headline, one-paragraph pitch, client and recruiter paths, and credibility facts. */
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
        <dl className={styles.credits}>
          <div className={styles.credit}>
            <dt>Worked with</dt>
            <dd>{workedWith.join(" · ")}</dd>
          </div>
          {formerRole ? (
            <div className={styles.credit}>
              <dt>Previously</dt>
              <dd>
                {formerRole.title} {formerRole.org}
              </dd>
            </div>
          ) : null}
        </dl>
      </div>
    </section>
  );
}
