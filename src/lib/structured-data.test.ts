import { describe, expect, it } from "vitest";

import { personJsonLd, serializeJsonLd } from "./structured-data";

const input = {
  name: "Saad Sawash",
  url: "https://saadsawash.com",
  jobTitle: "Full-Stack Software Engineer",
  email: "saad@saadsawash.com",
  city: "Kirkuk",
  country: "IQ",
  sameAs: ["https://www.linkedin.com/in/saadsawash/"],
  knowsAbout: ["React", "Next.js"],
};

describe("personJsonLd", () => {
  it("builds a schema.org Person", () => {
    expect(personJsonLd(input)).toEqual({
      "@context": "https://schema.org",
      "@type": "Person",
      name: "Saad Sawash",
      url: "https://saadsawash.com",
      jobTitle: "Full-Stack Software Engineer",
      email: "mailto:saad@saadsawash.com",
      address: { "@type": "PostalAddress", addressLocality: "Kirkuk", addressCountry: "IQ" },
      sameAs: ["https://www.linkedin.com/in/saadsawash/"],
      knowsAbout: ["React", "Next.js"],
    });
  });
});

describe("serializeJsonLd", () => {
  it("escapes < so a value cannot close the script tag", () => {
    const out = serializeJsonLd({ name: "</script><script>alert(1)</script>" });
    expect(out).not.toContain("<");
    expect(JSON.parse(out)).toEqual({ name: "</script><script>alert(1)</script>" });
  });
});
