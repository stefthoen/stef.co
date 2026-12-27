import PostSample from "../../stories/samples/PostSample.astro"

export default { title: "Blog/PostArticle", component: PostSample }

export const Default = {}
export const Night = { globals: { theme: "dark" } }
export const Mobile = { parameters: { width: 375 } }
