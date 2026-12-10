import preview from "#.storybook/preview";
import { expect } from "storybook/test";

import { projects } from "@/content/site";

import { WorkSection } from "./WorkSection";

const meta = preview.meta({
  title: "Sections/WorkSection",
  component: WorkSection,
  args: { projects, index: 1 },
});

export const Default = meta.story({
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("region", { name: "Selected client projects" })).toBeInTheDocument();
    await expect(canvas.getAllByRole("article")).toHaveLength(projects.length);
  },
});

export const Mobile = meta.story({
  globals: { viewport: { value: "mobile1" } },
});
