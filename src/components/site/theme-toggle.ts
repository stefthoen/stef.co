/**
 * <theme-toggle>: gives the server-rendered button its behaviour. A click
 * cycles System → Day → Night. The choice is kept in localStorage and set
 * as data-theme on the page root; System removes it, so the page follows
 * prefers-color-scheme again. Light DOM, so the site's CSS reaches it.
 */
export type ThemeMode = "system" | "light" | "dark"

const ORDER: ThemeMode[] = ["system", "light", "dark"]
export const STORAGE_KEY = "theme"

export function savedMode(): ThemeMode {
  try {
    const value = localStorage.getItem(STORAGE_KEY)
    return value === "light" || value === "dark" ? value : "system"
  } catch {
    return "system"
  }
}

export class ThemeToggle extends HTMLElement {
  #abort = new AbortController()

  connectedCallback() {
    const button = this.querySelector("button")
    if (!button) return
    this.#abort = new AbortController()
    // A story can show a fixed mode; on the site the saved one wins.
    if (!this.hasAttribute("data-fixed")) this.#show(savedMode())
    button.addEventListener("click", () => this.next(), {
      signal: this.#abort.signal,
    })
  }

  disconnectedCallback() {
    this.#abort.abort()
  }

  get mode(): ThemeMode {
    return (this.dataset.mode as ThemeMode) ?? "system"
  }

  next() {
    const mode = ORDER[(ORDER.indexOf(this.mode) + 1) % ORDER.length]
    this.#show(mode)
    this.#apply(mode)
  }

  #show(mode: ThemeMode) {
    this.dataset.mode = mode
    const button = this.querySelector("button")
    const label = this.querySelector<HTMLElement>(`[data-label="${mode}"]`)
    if (button && label)
      button.setAttribute(
        "aria-label",
        `${this.dataset.title}: ${label.textContent}`
      )
  }

  #apply(mode: ThemeMode) {
    const root =
      this.closest<HTMLElement>("[data-theme-root]") ?? document.documentElement
    if (mode === "system") root.removeAttribute("data-theme")
    else root.setAttribute("data-theme", mode)
    try {
      if (mode === "system") localStorage.removeItem(STORAGE_KEY)
      else localStorage.setItem(STORAGE_KEY, mode)
    } catch {
      // Private mode: the choice holds for this page only.
    }
  }
}

if (!customElements.get("theme-toggle")) {
  customElements.define("theme-toggle", ThemeToggle)
}
