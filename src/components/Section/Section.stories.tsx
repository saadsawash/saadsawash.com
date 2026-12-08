import preview from "#.storybook/preview";
import { expect } from "storybook/test";

import { SectionHeading } from "@/components/SectionHeading/SectionHeading";

import { Section } from "./Section";

const meta = preview.meta({
  title: "Layout/Section",
  component: Section,
  args: {
    id: "example",
    labelledBy: "example-title",
    children: <SectionHeading id="example-title" eyebrow="Example" title="A section" accent="with a heading." />,
  },
});

export const Dark = meta.story({
  play: async ({ canvas }) => {
    const region = canvas.getByRole("region", { name: "A section with a heading." });
    await expect(region).toHaveAttribute("data-tone", "dark");
  },
});

export const Light = meta.story({
  args: {
    tone: "light",
    children: (
      <SectionHeading id="example-title" tone="light" eyebrow="Example" title="A light section" accent="on paper." />
    ),
  },
});

export const Divided = meta.story({ args: { divided: true } });
