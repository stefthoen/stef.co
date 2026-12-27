import { expect, userEvent, waitFor, within } from "storybook/test"
import SiteHeader from "./SiteHeader.astro"

export default {
  title: "Header/SiteHeader",
  component: SiteHeader,
  argTypes: {
    lang: { control: "inline-radio", options: ["en", "nl", "fr"] },
    active: {
      control: "inline-radio",
      options: [undefined, "services", "how", "work", "blog"],
    },
    themeMode: {
      control: "inline-radio",
      options: ["system", "light", "dark"],
    },
  },
  parameters: { bleed: true },
}

export const Default = { args: { themeMode: "system" } }
export const ActiveServices = {
  args: { active: "services", themeMode: "system" },
}
export const ActiveHowIWork = { args: { active: "how", themeMode: "system" } }
export const ActiveWork = { args: { active: "work", themeMode: "light" } }
export const ActiveBlog = { args: { active: "blog", themeMode: "system" } }

export const NightThemeNight = {
  args: { active: "work", themeMode: "dark" },
  globals: { theme: "dark" },
}

export const LanguageMenuOpen = {
  args: { active: "services", themeMode: "system", langOpen: true },
  parameters: { docs: { story: { height: "300px" } } },
}

export const Dutch = { args: { lang: "nl", themeMode: "system" } }

/** Where I live, in plain words: no issue number or season. */
export const PlaceInsteadOfIssue = {
  args: { lang: "nl", themeMode: "system" },
  async play({ canvasElement }: { canvasElement: HTMLElement }) {
    const canvas = within(canvasElement)
    await expect(canvas.getByText("Morvan, Frankrijk")).toBeInTheDocument()
    await expect(canvasElement.textContent).not.toMatch(/Nr\. 01|Winter/)
  },
}
export const French = { args: { lang: "fr", themeMode: "system" } }

export const MobileClosed = {
  args: { themeMode: "system" },
  parameters: { width: 375 },
}

export const MobileMenuOpen = {
  args: { active: "work", themeMode: "light", menuOpen: true },
  parameters: { width: 375 },
}

export const MobileMenuOpenNight = {
  args: { active: "work", themeMode: "dark", menuOpen: true },
  parameters: { width: 375 },
  globals: { theme: "dark" },
}

export const MobileMenuFrench = {
  args: { lang: "fr", active: "work", themeMode: "light", menuOpen: true },
  parameters: { width: 375 },
}

export const MobileMenuOpensAndCloses = {
  args: { themeMode: "system" },
  parameters: { width: 375 },
  async play({ canvasElement }: { canvasElement: HTMLElement }) {
    const canvas = within(canvasElement)
    const button = await canvas.findByRole("button", { name: "Menu" })
    await expect(canvas.queryByRole("link", { name: /Services/ })).toBeNull()

    await userEvent.click(button)
    await expect(button).toHaveAttribute("aria-expanded", "true")
    await expect(button).toHaveTextContent("Close")
    const services = canvas.getByRole("link", { name: /Services/ })
    // The drawer unfolds from transparent; wait until it is shown.
    await waitFor(() => expect(services).toBeVisible())

    await userEvent.keyboard("{Escape}")
    await expect(button).toHaveAttribute("aria-expanded", "false")
  },
}
