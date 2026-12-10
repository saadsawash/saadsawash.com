import preview from "#.storybook/preview";
import { expect } from "storybook/test";

import { SectionHeading } from "./SectionHeading";

const meta = preview.meta({
  title: "Components/SectionHeading",
  component: SectionHeading,
  decorators: [
    (Story) => (
      <div style={{ padding: 48, background: "var(--color-charcoal)" }}>
        <Story />
      </div>
    ),
  ],
  args: { title: "Selected client projects" },
});

/** Section headings are plain statements, so the page can be skimmed by its headings alone. */
export const Section = meta.story({
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("heading", { level: 2 })).toHaveTextContent("Selected client projects");
    await expect(canvas.queryByRole("emphasis")).toBeNull();
  },
});

/** The page title is the one place the eyebrow and italic gold accent appear. */
export const PageTitle = meta.story({
  args: {
    level: 1,
    eyebrow: "Full-Stack Software Engineer",
    title: "Web apps, platforms and dashboards",
    accent: "for growing businesses.",
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("heading", { level: 1 })).toHaveTextContent(
      "Web apps, platforms and dashboards for growing businesses.",
    );
    await expect(canvas.getByText("for growing businesses.").tagName).toBe("EM");
  },
});
