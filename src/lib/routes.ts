// Paths per language. English sits at the root, Dutch and French under
// their own prefix. The blog is English only.
import { LANGS, type Lang } from "../i18n/ui"

export const HOME_PATH: Record<Lang, string> = {
  en: "/",
  nl: "/nl/",
  fr: "/fr/",
}

export type NavItem = "services" | "how" | "work" | "blog"

export const NAV_ITEMS: NavItem[] = ["services", "how", "work", "blog"]

export function navHref(item: NavItem, lang: Lang): string {
  const home = HOME_PATH[lang]
  switch (item) {
    case "services":
      return `${home}#services`
    case "how":
      return `${home}ai/`
    case "work":
      return `${home}#work`
    case "blog":
      return "/blog/"
  }
}

export const CONTACT_EMAIL = "hi@stef.co"

/** A mail that already says what it is about. */
export const CALL_HREF = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("30-minute call")}`

export function caseHref(key: string, lang: Lang): string {
  return `${HOME_PATH[lang]}work/${key}/`
}

/** The same page in every language, for the menus and hreflang. */
export function inAllLangs(path: string): Record<Lang, string> {
  return {
    en: HOME_PATH.en + path,
    nl: HOME_PATH.nl + path,
    fr: HOME_PATH.fr + path,
  }
}

/** Paths for [...lang] routes: undefined is English, at the root. */
export const LANG_PATHS = LANGS.map((lang) => ({
  params: { lang: lang === "en" ? undefined : lang },
  props: { lang },
}))

export const LINKS = {
  linkedin: "https://www.linkedin.com/in/stefthoen/",
  github: "https://github.com/stefthoen",
  source: "https://github.com/stefthoen/stef.co",
}
