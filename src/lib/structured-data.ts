/**
 * Schema.org data that tells search engines who the site is about, so results can show
 * Saad's name, role and profiles correctly. Rendered as JSON-LD on the homepage.
 */

export type PersonInput = {
  name: string;
  url: string;
  jobTitle: string;
  email: string;
  city: string;
  country: string;
  /** Profile URLs elsewhere (LinkedIn and so on). */
  sameAs: readonly string[];
  knowsAbout: readonly string[];
};

export function personJsonLd(person: PersonInput) {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: person.name,
    url: person.url,
    jobTitle: person.jobTitle,
    email: `mailto:${person.email}`,
    address: { "@type": "PostalAddress", addressLocality: person.city, addressCountry: person.country },
    sameAs: [...person.sameAs],
    knowsAbout: [...person.knowsAbout],
  };
}

/**
 * Serializes data for a `<script type="application/ld+json">` tag. `<` is escaped so a value can
 * never close the script tag early (the XSS guard the Next.js JSON-LD guide recommends).
 */
export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
