import { AI } from "../../data/ai"
import ToolList from "./ToolList.astro"

export default { title: "AI page/ToolList", component: ToolList }

/** No posts yet: every tool shows its status. */
export const WithoutPosts = {}
/** Once a post is out, the tool links to it. */
export const WithPost = {
  args: {
    tools: AI.en.tools.items.map((t, i) =>
      i === 1 ? { ...t, post: "/blog/fewer-tokens-per-task/" } : t
    ),
  },
}
export const Mobile = { parameters: { width: 375 } }
