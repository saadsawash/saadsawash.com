import preview from "#.storybook/preview";
import { expect } from "storybook/test";

import { process } from "@/content/site";

import { ProcessSection } from "./ProcessSection";

const meta = preview.meta({
  title: "Sections/ProcessSection",
  component: ProcessSection,
  args: { steps: process, index: 2 },
});

export const Default = meta.story({
  play: async ({ canvas }) => {
    const list = canvas.getByRole("list");
    await expect(list.tagName).toBe("OL");
    await expect(canvas.getAllByRole("listitem")).toHaveLength(process.length);
    await expect(canvas.getByRole("heading", { level: 3, name: "Plan before code" })).toBeInTheDocument();
  },
});

export const Mobile = meta.story({
  globals: { viewport: { value: "mobile1" } },
});
