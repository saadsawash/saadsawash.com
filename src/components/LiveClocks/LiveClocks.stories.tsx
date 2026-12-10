import preview from "#.storybook/preview";
import { expect } from "storybook/test";

import { LiveClocks } from "./LiveClocks";

const meta = preview.meta({
  title: "Components/LiveClocks",
  component: LiveClocks,
  decorators: [
    (Story) => (
      <div style={{ padding: 48, maxWidth: 480, background: "var(--color-charcoal)" }}>
        <Story />
      </div>
    ),
  ],
});

/** Fixed to 12:00 UTC in January: 15:00 in Kirkuk, London and New York on winter time. */
export const Winter = meta.story({
  args: { now: new Date("2026-01-15T12:00:00Z") },
  play: async ({ canvas }) => {
    await expect(canvas.getAllByRole("time").map((t) => t.textContent)).toEqual(["15:00", "12:00", "07:00"]);
    await expect(canvas.getByText("3 hours behind")).toBeInTheDocument();
    await expect(canvas.getByText("8 hours behind")).toBeInTheDocument();
  },
});

/** In July, London and New York are an hour closer to Kirkuk. */
export const Summer = meta.story({
  args: { now: new Date("2026-07-15T12:00:00Z") },
  play: async ({ canvas }) => {
    await expect(canvas.getAllByRole("time").map((t) => t.textContent)).toEqual(["15:00", "13:00", "08:00"]);
    await expect(canvas.getByText("2 hours behind")).toBeInTheDocument();
    await expect(canvas.getByText("7 hours behind")).toBeInTheDocument();
  },
});

/** Without a fixed time it shows the visitor's live clock, as on the site. */
export const Live = meta.story({
  play: async ({ canvas }) => {
    for (const time of canvas.getAllByRole("time")) await expect(time).toHaveTextContent(/^\d{2}:\d{2}$/);
  },
});

export const Mobile = meta.story({
  args: { now: new Date("2026-01-15T12:00:00Z") },
  globals: { viewport: { value: "mobile1" } },
});
