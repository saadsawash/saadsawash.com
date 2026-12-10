import preview from "#.storybook/preview";
import { expect } from "storybook/test";

import { contactEmail, links, replyTime } from "@/content/site";

import { ContactSection } from "./ContactSection";

const meta = preview.meta({
  title: "Sections/ContactSection",
  component: ContactSection,
  args: { email: contactEmail, projectHref: links.projectEmail, replyTime, index: 4 },
});

export const Default = meta.story({
  play: async ({ canvas }) => {
    const cta = canvas.getByRole("link", { name: "Start a project" });
    await expect(cta.getAttribute("href")).toMatch(/^mailto:saad@saadsawash\.com\?subject=New%20project$/);
    await expect(canvas.getByRole("link", { name: "saad@saadsawash.com" })).toHaveAttribute(
      "href",
      "mailto:saad@saadsawash.com",
    );
    await expect(canvas.getByText(/I reply within one working day/)).toBeInTheDocument();
    await expect(canvas.getByRole("list", { name: /Current time in Kirkuk/ })).toBeInTheDocument();
  },
});

export const Mobile = meta.story({
  args: { now: new Date("2026-01-15T12:00:00Z") },
  globals: { viewport: { value: "mobile1" } },
});
