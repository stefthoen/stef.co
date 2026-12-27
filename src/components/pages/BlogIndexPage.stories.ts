import { SAMPLE_POSTS } from "../../stories/samples/posts"
import BlogIndexPage from "./BlogIndexPage.astro"

export default {
  title: "Pages/Blog index",
  component: BlogIndexPage,
  parameters: { bleed: true },
  args: { posts: SAMPLE_POSTS, date: new Date("2026-12-14") },
}

export const Day = {}
export const Night = {
  args: {
    posts: SAMPLE_POSTS,
    date: new Date("2026-12-14"),
    themeMode: "dark",
  },
  globals: { theme: "dark" },
}
export const Mobile = { parameters: { bleed: true, width: 375 } }
export const MobileNight = {
  args: {
    posts: SAMPLE_POSTS,
    date: new Date("2026-12-14"),
    themeMode: "dark",
  },
  parameters: { bleed: true, width: 375 },
  globals: { theme: "dark" },
}
