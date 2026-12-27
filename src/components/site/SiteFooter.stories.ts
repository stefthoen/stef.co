import SiteFooter from "./SiteFooter.astro"

export default {
  title: "Home/SiteFooter",
  component: SiteFooter,
  argTypes: { lang: { control: "inline-radio", options: ["en", "nl", "fr"] } },
  args: { year: 2026 },
  parameters: { bleed: true },
}

export const English = { args: { lang: "en" } }
export const Dutch = { args: { lang: "nl" } }
export const French = { args: { lang: "fr" } }
export const Night = { args: { lang: "en" }, globals: { theme: "dark" } }
export const Mobile = { args: { lang: "en" }, parameters: { width: 375 } }
export const MobileFrench = { args: { lang: "fr" }, parameters: { width: 375 } }
/** On the homepage: the contour map of the Morvan above "About me". */
export const WithMap = { args: { lang: "en", map: true } }
export const WithMapMobile = {
  args: { lang: "en", map: true },
  parameters: { width: 375 },
}
