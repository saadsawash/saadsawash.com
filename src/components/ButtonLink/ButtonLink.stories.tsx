import preview from "#.storybook/preview";
import { expect } from "storybook/test";

import { ButtonLink } from "./ButtonLink";

const meta = preview.meta({
  title: "Components/ButtonLink",
  component: ButtonLink,
  decorators: [
    (Story) => (
      <div style={{ padding: 48, background: "var(--color-charcoal)" }}>
        <Story />
      </div>
    ),
  ],
  args: { href: "#contact", children: "Start a project" },
});

export const Primary = meta.story({
  play: async ({ canvas }) => {
    const link = canvas.getByRole("link", { name: "Start a project" });
    await expect(link).toHaveAttribute("href", "#contact");
    await expect(link).not.toHaveAttribute("target");
  },
});

export const Outline = meta.story({
  args: { variant: "outline", children: "View my work", href: "#work" },
});

export const Small = meta.story({
  args: { size: "small" },
});

export const ExternalLink = meta.story({
  args: { variant: "outline", href: "https://www.linkedin.com/in/saadsawash/", children: "View LinkedIn profile" },
  play: async ({ canvas }) => {
    const link = canvas.getByRole("link", { name: "View LinkedIn profile" });
    await expect(link).toHaveAttribute("target", "_blank");
    await expect(link).toHaveAttribute("rel", "noopener noreferrer");
  },
});

export const EmailLink = meta.story({
  args: { href: "mailto:saad@saadsawash.com", children: "Email me" },
  play: async ({ canvas }) => {
    const link = canvas.getByRole("link", { name: "Email me" });
    await expect(link).toHaveAttribute("href", "mailto:saad@saadsawash.com");
    await expect(link).not.toHaveAttribute("target");
  },
});
