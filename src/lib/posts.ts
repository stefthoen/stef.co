import { getCollection, type CollectionEntry } from "astro:content"
import type { PostSummary } from "../data/posts"

const DATE = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "short",
  year: "numeric",
  timeZone: "UTC",
})

/** All posts, newest first. */
export async function allPosts() {
  const posts = await getCollection("blog")
  return posts.sort((a, b) => +b.data.date - +a.data.date)
}

export function summary(post: CollectionEntry<"blog">): PostSummary {
  const words = (post.body ?? "").split(/\s+/).length
  return {
    date: DATE.format(post.data.date),
    title: post.data.title,
    excerpt: post.data.excerpt,
    read: `${Math.max(1, Math.round(words / 220))} min read`,
    soon: false,
    href: `/blog/${post.id}/`,
  }
}
