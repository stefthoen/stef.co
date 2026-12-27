import ContourBand from "./ContourBand.astro"

export default {
  title: "Home/ContourBand",
  component: ContourBand,
  argTypes: { lang: { control: "inline-radio", options: ["en", "nl", "fr"] } },
}

export const Desktop = { args: { lang: "en" } }
export const Night = { args: { lang: "en" }, globals: { theme: "dark" } }
export const French = { args: { lang: "fr" } }
export const ReducedMotion = {
  args: { lang: "en" },
  globals: { motion: "reduce" },
}
export const Mobile = { args: { lang: "en" }, parameters: { width: 375 } }
