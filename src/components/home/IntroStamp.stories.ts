import IntroStamp from "./IntroStamp.astro"

export default {
  title: "Home/IntroStamp",
  component: IntroStamp,
  argTypes: { lang: { control: "inline-radio", options: ["en", "nl", "fr"] } },
  parameters: { width: 320 },
}

export const English = { args: { lang: "en" } }
export const Dutch = { args: { lang: "nl" } }
export const French = { args: { lang: "fr" } }
export const Night = { args: { lang: "en" }, globals: { theme: "dark" } }
