import { SAMPLE_POSTS as POSTS } from "../../stories/samples/posts"
import PostCard from "./PostCard.astro"

export default {
  title: "Blog/PostCard",
  component: PostCard,
}

/** The newest post, with the larger title. */
export const Lead = { args: { post: POSTS[0], lead: true } }
export const Live = { args: { post: POSTS[0] } }
export const Hover = { args: { post: POSTS[0], hover: true } }
/** Still to be written: dimmed, no link. */
export const Coming = { args: { post: POSTS[1] } }
export const Mobile = {
  args: { post: POSTS[0], lead: true },
  parameters: { width: 375 },
}
