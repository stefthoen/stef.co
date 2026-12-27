import ContactBlock from "./ContactBlock.astro"

export default {
  title: "Home/ContactBlock",
  component: ContactBlock,
  argTypes: { lang: { control: "inline-radio", options: ["en", "nl", "fr"] } },
}

/** The words in terracotta differ per language. */
export const English = { args: { lang: "en" } }
export const Dutch = { args: { lang: "nl" } }
export const French = { args: { lang: "fr" } }
export const Night = { globals: { theme: "dark" } }
export const Mobile = { args: { lang: "fr" }, parameters: { width: 375 } }
