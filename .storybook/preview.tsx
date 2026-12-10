import addonA11y from "@storybook/addon-a11y";
import addonDocs from "@storybook/addon-docs";
import { definePreview } from "@storybook/nextjs-vite";

import { fontVariables } from "../src/app/fonts";
import "../src/app/globals.css";

export default definePreview({
  addons: [addonA11y(), addonDocs()],
  // Every component gets an auto-generated docs page from its props and JSDoc.
  tags: ["autodocs"],
  beforeAll() {
    // The app sets the font variables on <html>; mirror that so the --font-* tokens resolve.
    document.documentElement.classList.add(...fontVariables.split(" "));
  },
  parameters: {
    layout: "fullscreen",
    // Accessibility violations fail the component tests, not just show in the panel.
    a11y: { test: "error" },
    controls: {
      matchers: { color: /(background|color)$/i, date: /Date$/i },
    },
  },
});
