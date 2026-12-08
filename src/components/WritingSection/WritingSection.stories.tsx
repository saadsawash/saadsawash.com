import preview from "#.storybook/preview";
import { expect } from "storybook/test";

import { posts } from "@/content/site";

import { WritingSection } from "./WritingSection";

const meta = preview.meta({
  title: "Sections/WritingSection",
  component: WritingSection,
  args: { posts },
});

export const Default = meta.story({
  play: async ({ canvas }) => {
    const published = canvas.getByRole("link", { name: /What it really costs to get paid in Iraq/ });
    await expect(published).toHaveAttribute("target", "_blank");
    await expect(canvas.getAllByText("Coming soon")).toHaveLength(2);
    await expect(canvas.getAllByRole("link")).toHaveLength(1);
  },
});

export const Mobile = meta.story({
  globals: { viewport: { value: "mobile1" } },
});
