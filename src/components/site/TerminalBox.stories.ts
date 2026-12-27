import TerminalSample from "../../stories/samples/TerminalSample.astro"

// The stories show TerminalBox with a short log in it; the box itself
// only draws the window and the status bar around its slot.
export default {
  title: "Home/TerminalBox",
  component: TerminalSample,
  args: { title: "~/how-i-work" },
}

export const WithStatusBar = { args: { stamp: "17:12 14-Dec" } }
export const WithoutStatusBar = { args: { status: false } }
export const OtherTitle = {
  args: {
    title: "0:coordinator 1:build* 2:grill 3:review",
    stamp: "17:12 14-Dec",
  },
}
export const Night = {
  args: { stamp: "17:12 14-Dec" },
  globals: { theme: "dark" },
}
export const Mobile = {
  args: { stamp: "17:12 14-Dec" },
  parameters: { width: 375 },
}
