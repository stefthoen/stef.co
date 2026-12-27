/**
 * <lang-menu>: an HTML web component. It renders nothing itself; it gives
 * behaviour to the markup inside it (a button and a list of links), so the
 * links are there without JavaScript. Light DOM, no shadow root.
 *
 * The document remembers the choice in a cookie (Document.astro).
 */
export class LangMenu extends HTMLElement {
  #button: HTMLButtonElement | null = null
  #list: HTMLElement | null = null
  #abort = new AbortController()

  connectedCallback() {
    this.#button = this.querySelector("button")
    this.#list = this.querySelector("ul")
    if (!this.#button || !this.#list) return

    this.#abort = new AbortController()
    const { signal } = this.#abort
    const startOpen = this.hasAttribute("data-open")
    this.#button.hidden = false
    this.#button.setAttribute("aria-expanded", String(startOpen))
    this.#list.hidden = !startOpen

    this.#button.addEventListener("click", () => this.toggle(), { signal })
    this.addEventListener("keydown", (e) => this.#onKey(e), { signal })
    document.addEventListener(
      "click",
      (e) => {
        if (!this.contains(e.target as Node)) this.close()
      },
      { signal }
    )
  }

  disconnectedCallback() {
    this.#abort.abort()
  }

  get open() {
    return this.#button?.getAttribute("aria-expanded") === "true"
  }

  toggle() {
    if (this.open) this.close()
    else this.show()
  }

  show() {
    if (!this.#button || !this.#list) return
    this.#button.setAttribute("aria-expanded", "true")
    this.#list.hidden = false
    this.#links()[0]?.focus()
  }

  close() {
    if (!this.#button || !this.#list || !this.open) return
    this.#button.setAttribute("aria-expanded", "false")
    this.#list.hidden = true
  }

  #links() {
    return [...(this.#list?.querySelectorAll("a") ?? [])]
  }

  #onKey(e: KeyboardEvent) {
    if (e.key === "Escape" && this.open) {
      this.close()
      this.#button?.focus()
      return
    }
    if (!this.open || (e.key !== "ArrowDown" && e.key !== "ArrowUp")) return
    e.preventDefault()
    const links = this.#links()
    const i = links.indexOf(document.activeElement as HTMLAnchorElement)
    const step = e.key === "ArrowDown" ? 1 : -1
    links[(i + step + links.length) % links.length]?.focus()
  }
}

if (!customElements.get("lang-menu")) {
  customElements.define("lang-menu", LangMenu)
}
