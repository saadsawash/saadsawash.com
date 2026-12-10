import preview from "#.storybook/preview";
import { expect } from "storybook/test";

import { contactEmail } from "@/content/site";

import { NotFoundSection } from "./NotFoundSection";

const meta = preview.meta({
  title: "Sections/NotFoundSection",
  component: NotFoundSection,
  args: { email: contactEmail },
});

export const Default = meta.story({
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("heading", { level: 1 })).toHaveTextContent("This page doesn't exist.");
    await expect(canvas.getByRole("link", { name: "Go to the homepage" })).toHaveAttribute("href", "/");
    await expect(canvas.getByRole("link", { name: contactEmail })).toHaveAttribute("href", `mailto:${contactEmail}`);
  },
});

export const Mobile = meta.story({
  globals: { viewport: { value: "mobile1" } },
});
