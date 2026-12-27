import PostSample from "../../stories/samples/PostSample.astro"

/** Body text of a post: drop cap, subhead, code, pull quote and a list. */
export default {
  title: "Blog/Prose",
  component: PostSample,
  args: { proseOnly: true },
}

export const Default = {}
export const Night = { globals: { theme: "dark" } }
export const Mobile = { parameters: { width: 375 } }
