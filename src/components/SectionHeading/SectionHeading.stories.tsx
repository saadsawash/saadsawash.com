import preview from "#.storybook/preview";
import { expect } from "storybook/test";

import { SectionHeading } from "./SectionHeading";

const meta = preview.meta({
  title: "Components/SectionHeading",
  component: SectionHeading,
  decorators: [
    (Story, { args }) => (
      <div
        style={{
          padding: 48,
          background: args.tone === "light" ? "var(--color-paper)" : "var(--color-charcoal)",
        }}
      >
        <Story />
      </div>
    ),
  ],
  args: { eyebrow: "Selected work", title: "Real projects,", accent: "start to finish." },
});

export const OnDark = meta.story({
  play: async ({ canvas }) => {
    const heading = canvas.getByRole("heading", { level: 2 });
    await expect(heading).toHaveTextContent("Real projects, start to finish.");
    await expect(canvas.getByText("start to finish.").tagName).toBe("EM");
  },
});

export const OnLight = meta.story({
  args: { tone: "light", eyebrow: "How I work", title: "Reliable is a process,", accent: "not a promise." },
});

export const PageTitle = meta.story({
  args: {
    level: 1,
    eyebrow: "Full-Stack Software Engineer",
    title: "Web apps, platforms and dashboards",
    accent: "for growing businesses.",
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("heading", { level: 1 })).toBeInTheDocument();
  },
});

export const WithoutAccent = meta.story({
  args: { accent: undefined, title: "Writing" },
  play: async ({ canvas }) => {
    await expect(canvas.queryByRole("emphasis")).toBeNull();
  },
});

export const Centered = meta.story({
  args: { align: "center", eyebrow: "Contact", title: "Have something to build?", accent: "Let's talk." },
});
