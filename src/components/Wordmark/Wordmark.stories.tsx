import preview from "#.storybook/preview";
import { expect } from "storybook/test";

import { Wordmark } from "./Wordmark";

const meta = preview.meta({
  title: "Brand/Wordmark",
  component: Wordmark,
  decorators: [
    (Story, { args }) => (
      <div style={{ padding: 48, background: args.tone === "dark" ? "var(--color-paper)" : "var(--color-charcoal)" }}>
        <Story />
      </div>
    ),
  ],
});

export const OnDark = meta.story({
  play: async ({ canvas }) => {
    const img = canvas.getByRole("img", { name: "Saad Sawash" });
    await expect(img).toHaveAttribute("src", "/brand/saad-sawash-wordmark-light.svg");
  },
});

export const OnLight = meta.story({
  args: { tone: "dark" },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("img")).toHaveAttribute("src", "/brand/saad-sawash-wordmark-dark.svg");
  },
});

export const Large = meta.story({
  args: { height: 80 },
  play: async ({ canvas }) => {
    const img = canvas.getByRole("img");
    await expect(img).toHaveAttribute("height", "80");
    await expect(img).toHaveAttribute("width", "368");
  },
});
