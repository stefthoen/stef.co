import { expect } from "storybook/test"
import CasePager from "./CasePager.astro"

export default { title: "Case page/CasePager", component: CasePager }

export const Middle = { args: { current: "voys" } }
/** The first case has no previous one. */
export const First = { args: { current: "chessout" } }
export const Last = { args: { current: "sdu" } }
export const Hover = { args: { current: "voys", hover: true } }
/** A client that is not named shows its sector, in the name and the path. */
export const NextToUnnamedClient = {
  args: { current: "chessout" },
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    expect(canvasElement.textContent).toContain("SaaS for financial advisers")
    expect(
      canvasElement.querySelector('a[rel="next"]')?.getAttribute("href")
    ).toBe("/work/saas-for-financial-advisers/")
  },
}
