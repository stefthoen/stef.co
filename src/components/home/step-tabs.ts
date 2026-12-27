/**
 * <step-tabs>: the steps of "How I work" as tabs. Clicking a step, or the
 * arrow keys, Home and End on the tab list, opens its panel; the steps
 * before it are marked done, the ones after it open. Nothing moves on its
 * own. Without JavaScript every panel stays visible as a list.
 */
const MARK = { done: "[✓]", busy: "[●]", open: "[ ]" } as const

export class StepTabs extends HTMLElement {
  #abort = new AbortController()

  connectedCallback() {
    this.#abort = new AbortController()
    const { signal } = this.#abort
    const tabs = this.tabs
    tabs.forEach((tab, i) =>
      tab.addEventListener("click", () => this.select(i), { signal })
    )
    this.querySelector('[role="tablist"]')?.addEventListener(
      "keydown",
      (e) => this.#onKey(e as KeyboardEvent),
      { signal }
    )
    this.select(this.selected)
  }

  disconnectedCallback() {
    this.#abort.abort()
  }

  get tabs() {
    return [...this.querySelectorAll<HTMLElement>('[role="tab"]')]
  }

  get panels() {
    return [...this.querySelectorAll<HTMLElement>('[role="tabpanel"]')]
  }

  /** The open step, 0-based. */
  get selected() {
    const i = this.tabs.findIndex(
      (tab) => tab.getAttribute("aria-selected") === "true"
    )
    return Math.max(i, 0)
  }

  select(index: number, focus = false) {
    const tabs = this.tabs
    tabs.forEach((tab, j) => {
      const state = j < index ? "done" : j === index ? "busy" : "open"
      tab.setAttribute("aria-selected", String(j === index))
      tab.tabIndex = j === index ? 0 : -1
      tab.dataset.state = state
      const mark = tab.querySelector(".mark")
      if (mark) mark.textContent = MARK[state]
    })
    this.panels.forEach((panel, j) => (panel.hidden = j !== index))
    if (focus) tabs[index]?.focus()
  }

  #onKey(e: KeyboardEvent) {
    const last = this.tabs.length - 1
    const now = this.selected
    const next: Record<string, number> = {
      ArrowDown: now === last ? 0 : now + 1,
      ArrowRight: now === last ? 0 : now + 1,
      ArrowUp: now === 0 ? last : now - 1,
      ArrowLeft: now === 0 ? last : now - 1,
      Home: 0,
      End: last,
    }
    if (!(e.key in next)) return
    e.preventDefault()
    this.select(next[e.key], true)
  }
}

if (!customElements.get("step-tabs")) {
  customElements.define("step-tabs", StepTabs)
}
