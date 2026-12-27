import { SAMPLE_POSTS } from "../../stories/samples/posts"
import PostList from "./PostList.astro"

export default {
  title: "Blog/PostList",
  component: PostList,
  args: { posts: SAMPLE_POSTS },
}

export const Default = {}
export const Night = { globals: { theme: "dark" } }
export const Mobile = { parameters: { width: 375 } }
