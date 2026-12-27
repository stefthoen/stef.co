/**
 * <site-menu>: the menu button of the header on a phone. It opens and
 * closes the drawer with the navigation; Escape closes it too. Without
 * JavaScript the drawer stays shut and the links in the footer remain.
 */
export class SiteMenu extends HTMLElement {
  #abort = new AbortController()

  connectedCallback() {
    const button = this.#button
    if (!button) return
    this.#abort = new AbortController()
    const { signal } = this.#abort
    button.hidden = false
    button.addEventListener("click", () => this.toggle(), { signal })
    this.addEventListener(
      "keydown",
      (e) => {
        if (e.key === "Escape" && this.open) {
          this.toggle()
          button.focus()
        }
      },
      { signal }
    )
  }

  disconnectedCallback() {
    this.#abort.abort()
  }

  get #button() {
    return this.querySelector<HTMLButtonElement>("button[data-menu-button]")
  }

  get open() {
    return this.#button?.getAttribute("aria-expanded") === "true"
  }

  toggle() {
    const button = this.#button
    if (!button) return
    const open = !this.open
    button.setAttribute("aria-expanded", String(open))
    button.textContent = open ? button.dataset.close! : button.dataset.open!
    this.toggleAttribute("data-open", open)
  }
}

if (!customElements.get("site-menu")) {
  customElements.define("site-menu", SiteMenu)
}
