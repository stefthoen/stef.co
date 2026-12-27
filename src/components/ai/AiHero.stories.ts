import AiHero from "./AiHero.astro"

export default { title: "AI page/AiHero", component: AiHero }

export const Default = {}
export const Night = { globals: { theme: "dark" } }
/** The whole log at once, no cursor. */
export const ReducedMotion = { globals: { motion: "reduce" } }
/** Only the build pane on a phone. */
export const Mobile = { parameters: { width: 375 } }
