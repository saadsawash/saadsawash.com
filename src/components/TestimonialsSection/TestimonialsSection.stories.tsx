import preview from "#.storybook/preview";
import { expect } from "storybook/test";

import { testimonials } from "@/content/site";

import { TestimonialsSection } from "./TestimonialsSection";

const meta = preview.meta({
  title: "Sections/TestimonialsSection",
  component: TestimonialsSection,
  args: { index: 3 },
});

/** The quotes shown on the site, from Saad's LinkedIn recommendations. */
export const Default = meta.story({
  args: { testimonials, index: 3 },
  play: async ({ canvas }) => {
    await expect(canvas.getAllByRole("figure")).toHaveLength(testimonials.length);
    await expect(canvas.getByText("Dan M. Lee")).toBeInTheDocument();
    await expect(canvas.getByText("Sinan Sari")).toBeInTheDocument();
  },
});

export const Mobile = meta.story({
  args: { testimonials, index: 3 },
  globals: { viewport: { value: "mobile1" } },
});

export const Empty = meta.story({
  args: { testimonials: [], index: 3 },
  play: async ({ canvasElement }) => {
    await expect(canvasElement.querySelector("section")).toBeNull();
  },
});
