import preview from "#.storybook/preview";
import { expect } from "storybook/test";

import { hero, links } from "@/content/site";

import { Hero } from "./Hero";

const meta = preview.meta({
  title: "Sections/Hero",
  component: Hero,
  args: {
    ...hero,
    primaryCta: { label: "Start a project", href: "#contact" },
    secondaryCta: { label: "View LinkedIn profile", href: links.linkedin },
  },
});

export const Default = meta.story({
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("heading", { level: 1 })).toHaveTextContent(
      "Web apps, platforms and dashboards for growing businesses.",
    );
    await expect(canvas.getByRole("link", { name: "Start a project" })).toHaveAttribute("href", "#contact");
    await expect(canvas.getByRole("link", { name: "View LinkedIn profile" })).toHaveAttribute("target", "_blank");
    await expect(canvas.getByText(/Gate Training Center/)).toBeInTheDocument();
  },
});

export const WithoutFormerRole = meta.story({
  args: { formerRole: undefined },
  play: async ({ canvas }) => {
    await expect(canvas.queryByText(/Gate Training Center/)).toBeNull();
  },
});

export const Mobile = meta.story({
  globals: { viewport: { value: "mobile1" } },
});
