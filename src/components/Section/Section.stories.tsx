import preview from "#.storybook/preview";
import { expect } from "storybook/test";

import { SectionHeading } from "@/components/SectionHeading/SectionHeading";

import { Section } from "./Section";

const meta = preview.meta({
  title: "Layout/Section",
  component: Section,
  args: {
    id: "example",
    index: 1,
    label: "Example",
    labelledBy: "example-title",
    children: <SectionHeading id="example-title" title="A section heading" />,
  },
});

export const Default = meta.story({
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("region", { name: "A section heading" })).toBeInTheDocument();
    await expect(canvas.getByText("01")).toBeInTheDocument();
    await expect(canvas.getByText("Example")).toBeInTheDocument();
  },
});

export const DoubleDigits = meta.story({
  args: { index: 12, label: "Twelfth" },
  play: async ({ canvas }) => {
    await expect(canvas.getByText("12")).toBeInTheDocument();
  },
});

export const Mobile = meta.story({
  globals: { viewport: { value: "mobile1" } },
});
