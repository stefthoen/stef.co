import NotFound from "./NotFound.astro"

export default { title: "Pages/Parts/NotFound", component: NotFound }

export const Default = {}
export const Night = { globals: { theme: "dark" } }
export const Mobile = { parameters: { width: 375 } }
