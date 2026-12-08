import Link from "next/link";

import { ButtonLink } from "@/components/ButtonLink/ButtonLink";
import { Wordmark } from "@/components/Wordmark/Wordmark";

import styles from "./SiteHeader.module.css";

export type NavItem = { label: string; href: string };

export type SiteHeaderProps = {
  nav: NavItem[];
  cta: NavItem;
};

/** Top bar: wordmark home link, section navigation (hidden on small screens) and the main call to action. */
export function SiteHeader({ nav, cta }: SiteHeaderProps) {
  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <Link href="/" className={styles.home} aria-label="Saad Sawash, home">
          <Wordmark />
        </Link>
        <nav aria-label="Main" className={styles.nav}>
          <ul className={styles.list}>
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className={styles.link}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <ButtonLink href={cta.href} size="small">
          {cta.label}
        </ButtonLink>
      </div>
    </header>
  );
}
