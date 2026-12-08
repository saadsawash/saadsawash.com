import { Section } from "@/components/Section/Section";
import { SectionHeading } from "@/components/SectionHeading/SectionHeading";
import type { HourRange } from "@/lib/timezones";

import { LiveOverlap } from "./LiveOverlap";
import styles from "./TimeZoneSection.module.css";

export type TimeZoneSectionProps = {
  /** Saad's working hours in Kirkuk time. */
  workingHours: HourRange;
  /** Fixed time for stories and tests; the live site uses the visitor's clock. */
  now?: Date;
};

/** "Your morning, my afternoon": turns working from Kirkuk into a reason to hire. */
export function TimeZoneSection({ workingHours, now }: TimeZoneSectionProps) {
  return (
    <Section divided labelledBy="tz-title">
      <div className={styles.grid}>
        <div>
          <SectionHeading id="tz-title" eyebrow="Based in Kirkuk, Iraq" title="Your morning," accent="my afternoon." />
          <p className={styles.copy}>
            I work with teams in the US and Europe. My day overlaps US mornings and the full European workday, so
            questions get answered the same day.
          </p>
        </div>
        <LiveOverlap workingHours={workingHours} now={now} />
      </div>
    </Section>
  );
}
