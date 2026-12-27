import WorkflowStepsLong from "./WorkflowStepsLong.astro"

export default {
  title: "AI page/WorkflowStepsLong",
  component: WorkflowStepsLong,
}

export const Default = {}
export const Night = { globals: { theme: "dark" } }
export const Mobile = { parameters: { width: 375 } }
