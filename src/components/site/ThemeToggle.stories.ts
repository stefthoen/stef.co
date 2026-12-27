import { expect, userEvent, within } from "storybook/test"
import ThemeToggle from "./ThemeToggle.astro"

export default {
  title: "Header/ThemeToggle",
  component: ThemeToggle,
  argTypes: {
    lang: { control: "inline-radio", options: ["en", "nl", "fr"] },
    mode: { control: "inline-radio", options: ["system", "light", "dark"] },
  },
}

export const System = { args: { mode: "system" } }
export const Day = { args: { mode: "light" } }
export const Night = { args: { mode: "dark" }, globals: { theme: "dark" } }
export const French = { args: { mode: "light", lang: "fr" } }
export const ReducedMotion = {
  args: { mode: "light" },
  globals: { motion: "reduce" },
}

export const CyclesThroughModes = {
  args: { mode: "system" },
  async play({ canvasElement }: { canvasElement: HTMLElement }) {
    const canvas = within(canvasElement)
    const button = await canvas.findByRole("button", { name: "Theme: System" })
    const root = canvasElement.querySelector("[data-theme-root]")!

    await userEvent.click(button)
    await expect(button).toHaveAccessibleName("Theme: Day")
    await expect(root).toHaveAttribute("data-theme", "light")

    await userEvent.click(button)
    await expect(button).toHaveAccessibleName("Theme: Night")
    await expect(root).toHaveAttribute("data-theme", "dark")

    await userEvent.click(button)
    await expect(button).toHaveAccessibleName("Theme: System")
    await expect(root).not.toHaveAttribute("data-theme")
    localStorage.removeItem("theme")
  },
}
