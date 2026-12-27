import { expect } from "storybook/test"
import HomePage from "./HomePage.astro"

// The quiet homepage, as it is on the site.
export default {
  title: "Pages/Homepage (calm)",
  component: HomePage,
  parameters: { bleed: true },
  args: { date: new Date("2026-12-14"), calm: true },
  argTypes: { lang: { control: "inline-radio", options: ["en", "nl", "fr"] } },
}

export const English = {
  args: { lang: "en" },
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    // Fewer things: no place line, no stamps, no open case, and the theme
    // switch in the footer instead of the header.
    const q = (sel: string) => canvasElement.querySelectorAll(sel).length
    await expect(q(".site-header .place")).toBe(0)
    await expect(q(".services .stamp")).toBe(0)
    await expect(q(".site-header .bar theme-toggle")).toBe(0)
    await expect(q(".site-footer theme-toggle")).toBe(1)
    await expect(q("details[open]")).toBe(0)
  },
}
export const Dutch = { args: { lang: "nl" } }
export const French = { args: { lang: "fr" } }
export const EnglishNight = {
  args: { lang: "en", themeMode: "dark" },
  globals: { theme: "dark" },
}
export const EnglishMobile = {
  args: { lang: "en" },
  parameters: { bleed: true, width: 375 },
}
export const EnglishMobileNight = {
  args: { lang: "en", themeMode: "dark" },
  parameters: { bleed: true, width: 375 },
  globals: { theme: "dark" },
}
