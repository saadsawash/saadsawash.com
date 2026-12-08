import { Section } from "@/components/Section/Section";
import { SectionHeading } from "@/components/SectionHeading/SectionHeading";
import type { Post } from "@/content/site";

import styles from "./WritingSection.module.css";

export type WritingSectionProps = { posts: Post[] };

/** "Writing": published posts link out; planned ones show as "Coming soon". */
export function WritingSection({ posts }: WritingSectionProps) {
  return (
    <Section id="writing" tone="light" labelledBy="writing-title">
      <SectionHeading id="writing-title" tone="light" eyebrow="Writing" title="Notes from" accent="the work." />
      <ul className={styles.posts}>
        {posts.map((post) => (
          <li key={post.title} className={post.href ? styles.post : `${styles.post} ${styles.soon}`}>
            <p className={styles.meta}>{post.href ? post.date : "Coming soon"}</p>
            <h3 className={styles.title}>
              {post.href ? (
                <a href={post.href} target="_blank" rel="noopener noreferrer" className={styles.link}>
                  {post.title}
                  <span className="visually-hidden"> (opens LinkedIn in a new tab)</span>
                </a>
              ) : (
                post.title
              )}
            </h3>
          </li>
        ))}
      </ul>
    </Section>
  );
}
