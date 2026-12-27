import { expect, userEvent, waitFor, within } from "storybook/test"
import LangMenu from "./LangMenu.astro"

export default {
  title: "Header/LangMenu",
  component: LangMenu,
  argTypes: {
    lang: { control: "inline-radio", options: ["en", "nl", "fr"] },
  },
  // The list opens leftwards under the button, as in the header.
  parameters: { alignEnd: true, docs: { story: { height: "260px" } } },
}

export const Closed = { args: { lang: "en" } }

export const Open = {
  args: { lang: "en", open: true },
}

export const OpenDutch = { args: { lang: "nl", open: true } }

export const OpenFrenchNight = {
  args: { lang: "fr", open: true },
  globals: { theme: "dark" },
}

export const OpensAndCloses = {
  args: { lang: "en" },
  async play({ canvasElement }: { canvasElement: HTMLElement }) {
    const canvas = within(canvasElement)
    const button = await canvas.findByRole("button", {
      name: "Language: English",
    })
    await expect(button).toHaveAttribute("aria-expanded", "false")

    await userEvent.click(button)
    await expect(button).toHaveAttribute("aria-expanded", "true")
    const french = canvas.getByRole("link", { name: /Français/ })
    // The list unfolds from transparent; wait until it is shown.
    await waitFor(() => expect(french).toBeVisible())
    await expect(french).toHaveAttribute("href", "/fr/")

    await userEvent.keyboard("{ArrowDown}")
    await expect(canvas.getByRole("link", { name: /Nederlands/ })).toHaveFocus()

    await userEvent.keyboard("{Escape}")
    await expect(button).toHaveAttribute("aria-expanded", "false")
    await expect(french).not.toBeVisible()
    await expect(button).toHaveFocus()
  },
}

/** The open list stays inside the frame: nothing sticks out on the left. */
export const OpenStaysInView = {
  args: { lang: "fr", open: true },
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const list = canvasElement.querySelector("lang-menu ul")
    await waitFor(() => expect(list).toBeVisible())
    expect(list!.getBoundingClientRect().left).toBeGreaterThanOrEqual(0)
  },
}
