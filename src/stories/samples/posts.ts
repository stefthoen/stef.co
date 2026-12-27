import { COMING, type PostSummary } from "../../data/posts"

/** A post for the stories; the real ones are in src/content/blog. */
export const SAMPLE_POST: PostSummary = {
  date: "14 Dec 2026",
  title: "How I stop an agent from changing its own tests",
  excerpt:
    "A green test only means something if the agent that writes the code could not touch it.",
  read: "6 min read",
  soon: false,
  href: "/blog/how-i-stop-an-agent-from-changing-its-own-tests/",
}

export const SAMPLE_POSTS = [SAMPLE_POST, ...COMING]
