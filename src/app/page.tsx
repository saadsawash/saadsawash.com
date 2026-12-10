import { ContactSection } from "@/components/ContactSection/ContactSection";
import { Hero } from "@/components/Hero/Hero";
import { ProcessSection } from "@/components/ProcessSection/ProcessSection";
import { TestimonialsSection } from "@/components/TestimonialsSection/TestimonialsSection";
import { WorkSection } from "@/components/WorkSection/WorkSection";
import {
  contactEmail,
  hero,
  links,
  person,
  process,
  projects,
  replyTime,
  testimonials,
} from "@/content/site";
import { personJsonLd, serializeJsonLd } from "@/lib/structured-data";

const jsonLd = personJsonLd({
  ...person,
  jobTitle: hero.eyebrow,
  email: contactEmail,
  sameAs: [links.linkedin],
});

export default function HomePage() {
  // Sections are numbered in order; testimonials drop out (and the count closes up) when there are none.
  const hasTestimonials = testimonials.length > 0;

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }} />
      <Hero
        {...hero}
        primaryCta={{ label: "Start a project", href: "#contact" }}
        secondaryCta={{ label: "View LinkedIn profile", href: links.linkedin }}
      />
      <WorkSection index={1} projects={projects} />
      <ProcessSection index={2} steps={process} />
      <TestimonialsSection index={3} testimonials={testimonials} />
      <ContactSection
        index={hasTestimonials ? 4 : 3}
        email={contactEmail}
        projectHref={links.projectEmail}
        replyTime={replyTime}
      />
    </>
  );
}
