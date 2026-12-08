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
    await expect(canvas.queryByText(/This site loads in/)).toBeNull();
    await expect(canvas.getByRole("link", { name: /LinkedIn/ })).toHaveAttribute("href", links.linkedin);
  },
});

export const WithLoadTime = meta.story({
  args: { loadTime: "0.8s" },
  play: async ({ canvas }) => {
    await expect(canvas.getByText("This site loads in 0.8s and meets WCAG AA.")).toBeInTheDocument();
  },
});
