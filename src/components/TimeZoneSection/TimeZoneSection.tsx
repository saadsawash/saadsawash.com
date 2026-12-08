import { Section } from "@/components/Section/Section";
import { SectionHeading } from "@/components/SectionHeading/SectionHeading";

import { LiveClocks } from "./LiveClocks";
import styles from "./TimeZoneSection.module.css";

export type TimeZoneSectionProps = {
  /** Fixed time for stories and tests; the live site uses the visitor's clock. */
  now?: Date;
};

/** "Your morning, my afternoon": turns working from Kirkuk into a reason to hire. */
export function TimeZoneSection({ now }: TimeZoneSectionProps) {
  return (
    <Section divided labelledBy="tz-title">
      <div className={styles.grid}>
        <div>
          <SectionHeading id="tz-title" eyebrow="Based in Kirkuk, Iraq" title="Your morning," accent="my afternoon." />
          <p className={styles.copy}>
            I work with teams in the US and Europe. Kirkuk is on UTC+3 all year, so my afternoon lines up with the
            US morning.
          </p>
        </div>
        <LiveClocks now={now} />
      </div>
    </Section>
  );
}
