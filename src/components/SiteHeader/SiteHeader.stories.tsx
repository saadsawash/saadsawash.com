import preview from "#.storybook/preview";
import { expect } from "storybook/test";

import { SiteHeader } from "./SiteHeader";

const meta = preview.meta({
  title: "Layout/SiteHeader",
  component: SiteHeader,
  args: {
    nav: [
      { label: "Work", href: "#work" },
      { label: "How I work", href: "#how-i-work" },
      { label: "Writing", href: "#writing" },
    ],
    cta: { label: "Start a project", href: "#contact" },
  },
});

export const Default = meta.story({
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("banner")).toBeInTheDocument();
    await expect(canvas.getByRole("link", { name: "Saad Sawash, home" })).toHaveAttribute("href", "/");
    const nav = canvas.getByRole("navigation", { name: "Main" });
    await expect(nav.querySelectorAll("a")).toHaveLength(3);
    await expect(canvas.getByRole("link", { name: "Start a project" })).toHaveAttribute("href", "#contact");
  },
});

export const Mobile = meta.story({
  globals: { viewport: { value: "mobile1" } },
});
