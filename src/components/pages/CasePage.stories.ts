import CasePage from "./CasePage.astro"

export default {
  title: "Pages/Case page",
  component: CasePage,
  parameters: { bleed: true },
  args: { date: new Date("2026-12-14"), current: "voys" },
}

export const Day = {}
export const Night = { args: { themeMode: "dark" }, globals: { theme: "dark" } }
export const Mobile = { parameters: { bleed: true, width: 375 } }
export const MobileNight = {
  args: { themeMode: "dark" },
  parameters: { bleed: true, width: 375 },
  globals: { theme: "dark" },
}
export const French = { args: { lang: "fr" } }
