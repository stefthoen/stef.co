import StoryFrame from "./StoryFrame.astro"

type Globals = { theme?: "light" | "dark"; motion?: "full" | "reduce" }
type Parameters = { width?: number; bleed?: boolean; alignEnd?: boolean }

const preview = {
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    options: {
      storySort: {
        order: [
          "Foundations",
          "Header",
          "Home",
          "AI page",
          "Case page",
          "Blog",
          "Pages",
        ],
      },
    },
  },
  globalTypes: {
    theme: {
      description: "Day or night",
      toolbar: {
        title: "Theme",
        icon: "mirror",
        items: [
          { value: "light", title: "Day" },
          { value: "dark", title: "Night" },
        ],
        dynamicTitle: true,
      },
    },
    motion: {
      description: "Motion or reduced motion",
      toolbar: {
        title: "Motion",
        icon: "play",
        items: [
          { value: "full", title: "Motion" },
          { value: "reduce", title: "Reduced motion" },
        ],
        dynamicTitle: true,
      },
    },
  },
  initialGlobals: { theme: "light", motion: "full" },
  decorators: [
    (
      _Story: unknown,
      { globals, parameters }: { globals: Globals; parameters: Parameters }
    ) => ({
      component: StoryFrame,
      props: {
        theme: globals.theme ?? "light",
        motion: globals.motion ?? "full",
        width: parameters.width,
        bleed: parameters.bleed,
        alignEnd: parameters.alignEnd,
      },
    }),
  ],
}

export default preview
