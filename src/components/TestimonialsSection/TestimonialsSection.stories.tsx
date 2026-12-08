import preview from "#.storybook/preview";
import { expect } from "storybook/test";

import { TestimonialsSection } from "./TestimonialsSection";

const meta = preview.meta({
  title: "Sections/TestimonialsSection",
  component: TestimonialsSection,
});

/** Layout preview only. The live site shows real quotes from Saad's LinkedIn recommendations. */
export const WithQuotes = meta.story({
  args: {
    testimonials: [
      { quote: "Sample quote for layout review. Replace with real recommendation text.", name: "First Person", org: "Company A" },
      { quote: "Second sample quote, a little longer, to check how two quotes of different lengths sit side by side.", name: "Second Person", org: "Company B" },
    ],
  },
  play: async ({ canvas }) => {
    await expect(canvas.getAllByRole("figure")).toHaveLength(2);
    await expect(canvas.getByText("First Person")).toBeInTheDocument();
  },
});

export const Empty = meta.story({
  args: { testimonials: [] },
  play: async ({ canvasElement }) => {
    await expect(canvasElement.querySelector("section")).toBeNull();
  },
});
