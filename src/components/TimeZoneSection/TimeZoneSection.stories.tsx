import preview from "#.storybook/preview";
import { expect } from "storybook/test";

import { workingHours } from "@/content/site";

import { TimeZoneSection } from "./TimeZoneSection";

const meta = preview.meta({
  title: "Sections/TimeZoneSection",
  component: TimeZoneSection,
  args: { workingHours },
});

/** Fixed to 12:00 UTC in January: 15:00 in Kirkuk, winter offsets for London and New York. */
export const Winter = meta.story({
  args: { now: new Date("2026-01-15T12:00:00Z") },
  play: async ({ canvas }) => {
    await expect(canvas.getByText("15:00")).toBeInTheDocument();
    await expect(canvas.getByText("12:00 to 20:00 Kirkuk time")).toBeInTheDocument();
    await expect(canvas.getByText("17:00 to 01:00 Kirkuk time")).toBeInTheDocument();
  },
});

/** In July, London and New York move an hour earlier relative to Kirkuk. */
export const Summer = meta.story({
  args: { now: new Date("2026-07-15T12:00:00Z") },
  play: async ({ canvas }) => {
    await expect(canvas.getByText("11:00 to 19:00 Kirkuk time")).toBeInTheDocument();
    await expect(canvas.getByText("16:00 to 00:00 Kirkuk time")).toBeInTheDocument();
  },
});

/** Without a fixed time it shows the visitor's live clock, as on the site. */
export const Live = meta.story({
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("time")).toHaveTextContent(/^\d{2}:\d{2}$/);
  },
});

export const Mobile = meta.story({
  args: { now: new Date("2026-01-15T12:00:00Z") },
  globals: { viewport: { value: "mobile1" } },
});
