import ServiceList from "./ServiceList.astro"

export default {
  title: "Home/ServiceList",
  component: ServiceList,
  argTypes: { lang: { control: "inline-radio", options: ["en", "nl", "fr"] } },
}

export const English = { args: { lang: "en" } }
export const French = { args: { lang: "fr" } }
export const Night = { args: { lang: "en" }, globals: { theme: "dark" } }
export const Mobile = { args: { lang: "en" }, parameters: { width: 375 } }
export const MobileFrench = { args: { lang: "fr" }, parameters: { width: 375 } }
