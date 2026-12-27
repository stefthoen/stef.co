import { expect, userEvent, within } from "storybook/test"
import WorkflowSteps from "./WorkflowSteps.astro"

export default {
  title: "Home/WorkflowSteps",
  component: WorkflowSteps,
  argTypes: {
    lang: { control: "inline-radio", options: ["en", "nl", "fr"] },
    active: { control: { type: "range", min: 0, max: 4 } },
  },
}

type Ctx = { canvasElement: HTMLElement }

/** Three steps done, local review open and busy, the PR still to come. */
export const English = { args: { lang: "en" } }
export const Dutch = { args: { lang: "nl" } }
/** The commands stay English; only the explanations are French. */
export const French = { args: { lang: "fr" } }
export const Night = { globals: { theme: "dark" } }
export const FirstStep = { args: { active: 0 } }
/** The last step: everything before it done. */
export const LastStep = { args: { active: 4 } }
export const ReducedMotion = { globals: { motion: "reduce" } }
export const Mobile = { parameters: { width: 375 } }
export const MobileNight = {
  args: { lang: "nl", active: 1 },
  parameters: { width: 375 },
  globals: { theme: "dark" },
}

const ready = async (canvasElement: HTMLElement) => {
  await customElements.whenDefined("step-tabs")
  return within(canvasElement)
}

const visiblePanels = (canvasElement: HTMLElement) =>
  [...canvasElement.querySelectorAll<HTMLElement>('[role="tabpanel"]')].filter(
    (panel) => !panel.hidden
  )

/** A click opens that step; the ones before it are done, after it open. */
export const ClickThroughSteps = {
  play: async ({ canvasElement }: Ctx) => {
    const canvas = await ready(canvasElement)
    const tabs = canvas.getAllByRole("tab")
    await expect(tabs).toHaveLength(5)
    await expect(visiblePanels(canvasElement)).toHaveLength(1)

    await userEvent.click(tabs[1])
    await expect(tabs[1]).toHaveAttribute("aria-selected", "true")
    await expect(tabs[3]).toHaveAttribute("aria-selected", "false")
    const [panel] = visiblePanels(canvasElement)
    await expect(panel).toHaveAttribute("aria-labelledby", tabs[1].id)
    await expect(panel).toHaveTextContent("the-grill")
    await expect(tabs.map((tab) => tab.dataset.state)).toEqual([
      "done",
      "busy",
      "open",
      "open",
      "open",
    ])
    await expect(tabs[0]).toHaveTextContent("[✓]")
  },
}

/** Arrow keys move and wrap; Home and End jump; one tab stop. */
export const KeyboardThroughSteps = {
  args: { active: 0 },
  play: async ({ canvasElement }: Ctx) => {
    const canvas = await ready(canvasElement)
    const tabs = canvas.getAllByRole("tab")
    await expect(tabs.filter((tab) => tab.tabIndex === 0)).toHaveLength(1)

    tabs[0].focus()
    await userEvent.keyboard("{ArrowDown}")
    await expect(tabs[1]).toHaveFocus()
    await expect(tabs[1]).toHaveAttribute("aria-selected", "true")
    await userEvent.keyboard("{End}")
    await expect(tabs[4]).toHaveFocus()
    await userEvent.keyboard("{ArrowDown}")
    await expect(tabs[0]).toHaveFocus()
    await userEvent.keyboard("{ArrowUp}")
    await expect(tabs[4]).toHaveFocus()
    await userEvent.keyboard("{Home}")
    await expect(tabs[0]).toHaveFocus()
    await expect(visiblePanels(canvasElement)[0]).toHaveTextContent(
      "plan-in-the-ticket"
    )
  },
}

/** The tab list and the decide steps have a name in every language. */
export const FrenchTabsHaveNames = {
  args: { lang: "fr" },
  play: async ({ canvasElement }: Ctx) => {
    const canvas = await ready(canvasElement)
    await expect(
      canvas.getByRole("tablist", { name: "Les étapes d’un ticket" })
    ).toBeInTheDocument()
    await expect(
      canvas.getByRole("tab", { name: /the-grill.*je décide/ })
    ).toBeInTheDocument()
  },
}

/** Reduced motion: no step opens on its own and the bar stands still. */
export const ReducedMotionStaysPut = {
  globals: { motion: "reduce" },
  play: async ({ canvasElement }: Ctx) => {
    const canvas = await ready(canvasElement)
    const tabs = canvas.getAllByRole("tab")
    const bar = visiblePanels(canvasElement)[0].querySelector(".bar")!
    await expect(getComputedStyle(bar).animationName).toBe("none")
    await new Promise((r) => setTimeout(r, 1500))
    await expect(tabs[3]).toHaveAttribute("aria-selected", "true")
  },
}
