import { defineMain } from "@storybook/nextjs-vite/node";

// React/Next directives ("use client", "use server", "use turbopack: ...") only mean
// something to Next's server-components bundler. Storybook bundles everything for the
// browser, so the bundler dropping them is expected, not a problem.
const NEXT_DIRECTIVE = /directive "use (client|server|turbopack[^"]*)"/;

export default defineMain({
  stories: ["../src/**/*.mdx", "../src/**/*.stories.@(ts|tsx)"],
  addons: ["@storybook/addon-vitest", "@storybook/addon-a11y", "@storybook/addon-docs"],
  framework: "@storybook/nextjs-vite",
  staticDirs: ["../public"],
  core: { disableTelemetry: true },
  async viteFinal(config) {
    const { mergeConfig } = await import("vite");
    return mergeConfig(config, {
      build: {
        // Budget for Storybook's own preview runtime (React, docs, axe). This bundle is a
        // dev tool and never ships to site visitors; the budget still flags real growth.
        chunkSizeWarningLimit: 3000,
        rolldownOptions: {
          onwarn(warning: { code?: string; message: string }, warn: (w: unknown) => void) {
            if (warning.code === "MODULE_LEVEL_DIRECTIVE" && NEXT_DIRECTIVE.test(warning.message)) return;
            warn(warning);
          },
        },
      },
    });
  },
});
