import preview from "#.storybook/preview";
import { expect } from "storybook/test";

import { projects } from "@/content/site";

import { ProjectCard } from "./ProjectCard";

const [ezcommerce, analision] = projects;

const meta = preview.meta({
  title: "Components/ProjectCard",
  component: ProjectCard,
  decorators: [
    (Story) => (
      <div style={{ padding: 48, maxWidth: 640, background: "var(--color-charcoal)" }}>
        <Story />
      </div>
    ),
  ],
  args: { project: ezcommerce },
});

export const WithoutCaseStudy = meta.story({
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("heading", { level: 3, name: "EzCommerce" })).toBeInTheDocument();
    await expect(canvas.getByRole("img", { name: "The EzCommerce website homepage" })).toBeInTheDocument();
    await expect(canvas.queryByRole("link", { name: /case study/i })).toBeNull();
    await expect(canvas.queryByRole("list")).toBeNull();
    const live = canvas.getByRole("link", { name: /Visit the live site/ });
    await expect(live).toHaveAttribute("href", "https://ezcommerce.us");
    await expect(live).toHaveAttribute("rel", "noopener noreferrer");
  },
});

export const WithCaseStudy = meta.story({
  args: { project: { ...ezcommerce, caseStudyHref: "/work/ezcommerce" } },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("link", { name: /Read the case study/ })).toHaveAttribute(
      "href",
      "/work/ezcommerce",
    );
  },
});

export const Analision = meta.story({
  args: { project: analision },
});
