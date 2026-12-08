import { ContactSection } from "@/components/ContactSection/ContactSection";
import { Hero } from "@/components/Hero/Hero";
import { ProcessSection } from "@/components/ProcessSection/ProcessSection";
import { TestimonialsSection } from "@/components/TestimonialsSection/TestimonialsSection";
import { TimeZoneSection } from "@/components/TimeZoneSection/TimeZoneSection";
import { WorkSection } from "@/components/WorkSection/WorkSection";
import { WritingSection } from "@/components/WritingSection/WritingSection";
import {
  contactEmail,
  hero,
  links,
  posts,
  process,
  projects,
  replyTime,
  testimonials,
  workingHours,
} from "@/content/site";

export default function HomePage() {
  return (
    <>
      <Hero
        {...hero}
        primaryCta={{ label: "Start a project", href: "#contact" }}
        secondaryCta={{ label: "View LinkedIn profile", href: links.linkedin }}
      />
      <WorkSection projects={projects} />
      <ProcessSection steps={process} />
      <TestimonialsSection testimonials={testimonials} />
      <TimeZoneSection workingHours={workingHours} />
      <WritingSection posts={posts} />
      <ContactSection email={contactEmail} projectHref={links.projectEmail} replyTime={replyTime} />
    </>
  );
}
