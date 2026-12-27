// Runs every story as a browser test, play functions included:
// npm run test-storybook
import { storybookTest } from "@storybook/addon-vitest/vitest-plugin"
import { playwright } from "@vitest/browser-playwright"
import { defineConfig } from "vitest/config"

export default defineConfig({
  plugins: [storybookTest({ configDir: ".storybook" })],
  test: {
    browser: {
      enabled: true,
      headless: true,
      // On NixOS Playwright's own Chromium doesn't run; point
      // CHROMIUM_PATH at the system one. CI leaves it unset.
      provider: playwright({
        launchOptions: { executablePath: process.env.CHROMIUM_PATH },
      }),
      instances: [{ browser: "chromium" }],
    },
  },
})
