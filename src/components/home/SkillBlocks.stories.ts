import SkillBlocks from "./SkillBlocks.astro"

export default {
  title: "Home/SkillBlocks",
  component: SkillBlocks,
  argTypes: { lang: { control: "inline-radio", options: ["en", "nl", "fr"] } },
}

export const English = { args: { lang: "en" } }
export const French = { args: { lang: "fr" } }
export const Night = { globals: { theme: "dark" } }
export const Mobile = { parameters: { width: 375 } }
