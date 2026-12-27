import ContourField from "./ContourField.astro"

export default {
  title: "Home/ContourField",
  component: ContourField,
}

/** Decoration, as under the featured service: no label, faded at the top. */
export const UnderService = { args: { height: 220, fade: true } }

/** As on the 404 page, with a description for screen readers. */
export const Labelled = {
  args: {
    label:
      "Contour lines of the Morvan with a marker for a place that is not on the map",
  },
  parameters: { width: 520 },
}

export const Night = {
  args: { height: 220, fade: true },
  globals: { theme: "dark" },
}
