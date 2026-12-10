import { Section } from "@/components/Section/Section";
import { SectionHeading } from "@/components/SectionHeading/SectionHeading";
import type { Testimonial } from "@/content/site";

import styles from "./TestimonialsSection.module.css";

export type TestimonialsSectionProps = { testimonials: Testimonial[]; index: number };

/** Quotes from people Saad has worked with. Renders nothing until real quotes exist. */
export function TestimonialsSection({ testimonials, index }: TestimonialsSectionProps) {
  if (testimonials.length === 0) return null;

  return (
    <Section index={index} label="References" labelledBy="testimonials-title">
      <SectionHeading id="testimonials-title" title="What people I've worked with say" />
      <div className={styles.grid}>
        {testimonials.map((t) => (
          <figure key={t.name} className={styles.quote}>
            <blockquote className={styles.text}>
              <p>{t.quote}</p>
            </blockquote>
            <figcaption className={styles.caption}>
              <span className={styles.name}>{t.name}</span>
              <span>{t.org}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </Section>
  );
}
