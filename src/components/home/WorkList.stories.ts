import { expect } from "storybook/test"
import WorkList from "./WorkList.astro"

export default {
  title: "Home/WorkList",
  component: WorkList,
  argTypes: { lang: { control: "inline-radio", options: ["en", "nl", "fr"] } },
}

export const Closed = { args: { lang: "en" } }
/** As on the homepage in the design: Voys open. */
export const VoysOpen = { args: { open: ["voys"] } }
export const Hover = { args: { hover: "nerds" } }
export const French = { args: { lang: "fr", open: ["voys"] } }
export const Night = { args: { open: ["voys"] }, globals: { theme: "dark" } }
export const Mobile = { args: { open: ["voys"] }, parameters: { width: 375 } }

/** A client that is not named shows its sector and no logo. */
export const UnnamedClientHasNoLogo = {
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const row = [...canvasElement.querySelectorAll(".work-row")][1]
    expect(row.textContent).toContain("SaaS for financial advisers")
    expect(row.querySelector(".logo")?.children.length).toBe(0)
  },
}

/** Plain words, no magazine: the heading says "Werk", not "In dit nummer". */
export const DutchHeadingIsPlain = {
  args: { lang: "nl", open: ["voys"] },
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const heading = canvasElement.querySelector("h2")
    expect(heading?.textContent).toContain("Werk")
    expect(canvasElement.textContent).not.toMatch(/nummer|verhaal/i)
  },
}
