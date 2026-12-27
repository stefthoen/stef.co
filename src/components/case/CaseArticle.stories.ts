import CaseArticle from "./CaseArticle.astro"

export default {
  title: "Case page/CaseArticle",
  component: CaseArticle,
  argTypes: {
    current: {
      control: "select",
      options: [
        "chessout",
        "saas-for-financial-advisers",
        "nerds",
        "voys",
        "quai",
        "sdu",
      ],
    },
  },
}

export const ChessOut = { args: { current: "chessout" } }
/** Shown by its sector, without a logo. */
export const UnnamedClient = {
  args: { current: "saas-for-financial-advisers" },
}
export const Nerds = { args: { current: "nerds" } }
export const Voys = { args: { current: "voys" } }
export const QuaiDesNotaires = { args: { current: "quai" } }
export const LefebvreSdu = { args: { current: "sdu" } }
export const VoysNight = {
  args: { current: "voys" },
  globals: { theme: "dark" },
}
export const VoysMobile = {
  args: { current: "voys" },
  parameters: { width: 375 },
}

export const UnnamedClientMobile = {
  args: { current: "saas-for-financial-advisers" },
  parameters: { width: 375 },
}
export const VoysDutch = { args: { current: "voys", lang: "nl" } }
export const VoysFrench = { args: { current: "voys", lang: "fr" } }
