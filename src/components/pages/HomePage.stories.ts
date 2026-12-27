import HomePage from "./HomePage.astro"

// The fuller variant, next to the quiet one that is on the site.
export default {
  title: "Pages/Homepage",
  component: HomePage,
  parameters: { bleed: true },
  args: { date: new Date("2026-12-14"), calm: false },
  argTypes: { lang: { control: "inline-radio", options: ["en", "nl", "fr"] } },
}

export const English = { args: { lang: "en" } }
export const Dutch = { args: { lang: "nl" } }
export const French = { args: { lang: "fr" } }
export const EnglishNight = {
  args: { lang: "en", themeMode: "dark" },
  globals: { theme: "dark" },
}
export const DutchNight = {
  args: { lang: "nl", themeMode: "dark" },
  globals: { theme: "dark" },
}
export const FrenchNight = {
  args: { lang: "fr", themeMode: "dark" },
  globals: { theme: "dark" },
}
export const EnglishMobile = {
  args: { lang: "en" },
  parameters: { bleed: true, width: 375 },
}
export const DutchMobile = {
  args: { lang: "nl" },
  parameters: { bleed: true, width: 375 },
}
export const FrenchMobile = {
  args: { lang: "fr" },
  parameters: { bleed: true, width: 375 },
}
export const EnglishMobileNight = {
  args: { lang: "en", themeMode: "dark" },
  parameters: { bleed: true, width: 375 },
  globals: { theme: "dark" },
}
