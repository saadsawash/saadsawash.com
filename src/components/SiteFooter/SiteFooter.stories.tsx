import preview from "#.storybook/preview";
import { expect } from "storybook/test";

import { links } from "@/content/site";

import { SiteFooter } from "./SiteFooter";

const meta = preview.meta({
  title: "Layout/SiteFooter",
  component: SiteFooter,
  args: { linkedinUrl: links.linkedin },
});

export const Default = meta.story({
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("contentinfo")).toBeInTheDocument();
    await expect(canvas.getByRole("link", { name: /LinkedIn/ })).toHaveAttribute("href", links.linkedin);
  },
});
