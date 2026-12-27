import { AI } from "../../data/ai"
import AudienceList from "./AudienceList.astro"

export default { title: "AI page/AudienceList", component: AudienceList }

export const Default = {}
export const Night = { globals: { theme: "dark" } }
export const Mobile = { parameters: { width: 375 } }
/** About a third longer, as a French translation tends to be. */
export const LongerText = {
  args: {
    audiences: Object.fromEntries(
      Object.entries(AI.en.audiences).map(([k, a]) => [
        k,
        {
          ...a,
          title: `${a.title} ${a.title.split(" ").slice(0, 4).join(" ")}`,
          text: `${a.text} ${a.text.slice(0, a.text.length / 3)}`,
        },
      ])
    ),
  },
}
