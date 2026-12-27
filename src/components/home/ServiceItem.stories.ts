import ServiceItem from "./ServiceItem.astro"

export default {
  title: "Home/ServiceItem",
  component: ServiceItem,
  argTypes: { lang: { control: "inline-radio", options: ["en", "nl", "fr"] } },
  parameters: { width: 520 },
}

/** I. Hire me, on the paper panel with contour lines. */
export const Featured = { args: { index: 0, featured: true } }
/** II. Audit, with the introductory-price stamp. */
export const WithIntroductoryPrice = { args: { index: 1 } }
export const WithIntroductoryPriceFrench = { args: { index: 1, lang: "fr" } }
/** I. Hire me, as a plain item: no stamp, no panel. */
export const Plain = { args: { index: 0 } }
export const FeaturedNight = {
  args: { index: 0, featured: true },
  globals: { theme: "dark" },
}
export const FeaturedMobile = {
  args: { index: 0, featured: true },
  parameters: { width: 375 },
}
