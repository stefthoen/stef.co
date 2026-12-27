import AiPage from "./AiPage.astro"

export default {
  title: "Pages/AI page",
  component: AiPage,
  parameters: { bleed: true },
  args: { date: new Date("2026-12-14") },
}

export const Day = {}
export const Dutch = { args: { lang: "nl" } }
export const French = { args: { lang: "fr" } }
export const Night = {
  args: { date: new Date("2026-12-14"), themeMode: "dark" },
  globals: { theme: "dark" },
}
export const Mobile = { parameters: { bleed: true, width: 375 } }
export const MobileNight = {
  args: { date: new Date("2026-12-14"), themeMode: "dark" },
  parameters: { bleed: true, width: 375 },
  globals: { theme: "dark" },
}
