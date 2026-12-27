// What a post looks like in the list. The posts themselves are Markdown in
// src/content/blog, English only.
export interface PostSummary {
  date: string
  title: string
  excerpt: string
  /** "6 min read"; empty for a post that is still coming. */
  read: string
  /** Still to be written: shown dimmed, without a link. */
  soon: boolean
  href?: string
}

/** Announced at the bottom of the list. Remove one when its post is out. */
export const COMING: PostSummary[] = [
  {
    date: "Coming",
    title: "Running ten agent sessions without losing track",
    excerpt:
      "The TUI and the coordinating session I built to work on several tickets at once.",
    read: "",
    soon: true,
  },
  {
    date: "Coming",
    title: "Dictating to my agents with Whisper, for free",
    excerpt:
      "A small command that turns speech into a prompt on my own machine.",
    read: "",
    soon: true,
  },
]
