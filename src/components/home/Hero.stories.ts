import Hero from "./Hero.astro"

export default {
  title: "Home/Hero",
  component: Hero,
  argTypes: { lang: { control: "inline-radio", options: ["en", "nl", "fr"] } },
}

export const English = { args: { lang: "en" } }
export const Dutch = { args: { lang: "nl" } }
export const French = { args: { lang: "fr" } }
export const Night = { args: { lang: "en" }, globals: { theme: "dark" } }
export const ReducedMotion = {
  args: { lang: "en" },
  globals: { motion: "reduce" },
}
export const Mobile = { args: { lang: "en" }, parameters: { width: 375 } }
export const MobileDutch = { args: { lang: "nl" }, parameters: { width: 375 } }
export const MobileFrench = { args: { lang: "fr" }, parameters: { width: 375 } }
