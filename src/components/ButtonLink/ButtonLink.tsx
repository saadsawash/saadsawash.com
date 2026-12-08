import Link from "next/link";
import type { ReactNode } from "react";

import styles from "./ButtonLink.module.css";

export type ButtonLinkProps = {
  href: string;
  children: ReactNode;
  /** `primary` is the gold call to action; `outline` is the quieter second option. */
  variant?: "primary" | "outline";
  size?: "default" | "small";
};

const isInternal = (href: string) => href.startsWith("/") || href.startsWith("#");
const isWeb = (href: string) => /^https?:\/\//.test(href);

/**
 * A link styled as a button. Internal paths use Next.js `<Link>` for client navigation;
 * web links open in a new tab with `rel="noopener noreferrer"`; mailto links open normally.
 */
export function ButtonLink({ href, children, variant = "primary", size = "default" }: ButtonLinkProps) {
  const className = `${styles.button} ${styles[variant]} ${size === "small" ? styles.small : ""}`;

  if (isInternal(href)) {
    return (
      <Link href={href} className={className}>
        {children}
      </Link>
    );
  }

  return (
    <a
      href={href}
      className={className}
      {...(isWeb(href) ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {children}
    </a>
  );
}
