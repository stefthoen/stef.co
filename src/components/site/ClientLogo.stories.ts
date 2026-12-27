import { expect } from "storybook/test"
import ClientLogo from "./ClientLogo.astro"

export default {
  title: "Home/ClientLogo",
  component: ClientLogo,
  parameters: { width: 320 },
}

export const WithLogo = { args: { src: "/logos/voys.svg", alt: "Voys" } }
export const WithLogoLarge = {
  args: { src: "/logos/quai.svg", alt: "Quai des Notaires", size: 34 },
}
export const Night = {
  args: { src: "/logos/nerds.svg", alt: "Nerds" },
  globals: { theme: "dark" },
}

/** At night every logo sits on a light plate; by day there is none. */
export const PlateAtNight = {
  args: { src: "/logos/quai.svg", alt: "Quai des Notaires" },
  globals: { theme: "dark" },
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const logo = canvasElement.querySelector("img.logo")!
    expect(getComputedStyle(logo).backgroundColor).toBe("rgb(241, 235, 221)")
  },
}

export const NoPlateByDay = {
  args: { src: "/logos/quai.svg", alt: "Quai des Notaires" },
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const logo = canvasElement.querySelector("img.logo")!
    expect(getComputedStyle(logo).backgroundColor).toBe("rgba(0, 0, 0, 0)")
  },
}
