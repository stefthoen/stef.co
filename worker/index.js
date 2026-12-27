// Sends www and plain http to the main domain and a first visit to the
// homepage to the visitor's language. Everything else is the static site
// in dist/.
const CANONICAL_HOST = "stef.co"
const LANGS = ["en", "nl", "fr"]

export default {
  async fetch(request, env) {
    const url = new URL(request.url)
    const isWorkersDev = url.hostname.endsWith(".workers.dev")
    const isPreview = isWorkersDev || url.hostname === "localhost"
    if (
      !isPreview &&
      (url.hostname !== CANONICAL_HOST || url.protocol !== "https:")
    ) {
      url.hostname = CANONICAL_HOST
      url.protocol = "https:"
      return Response.redirect(url.toString(), 301)
    }

    // English lived at /en/ until the end of 2026.
    if (url.pathname === "/en" || url.pathname.startsWith("/en/")) {
      url.pathname = url.pathname.slice(3) || "/"
      return Response.redirect(url.toString(), 301)
    }

    if (url.pathname === "/") {
      const lang = pickLang(request, url)
      if (lang !== "en") {
        return new Response(null, {
          status: 302,
          headers: {
            Location: `/${lang}/${url.search}`,
            "Cache-Control": "private, no-store",
            Vary: "Accept-Language, Cookie",
          },
        })
      }
    }

    const response = await env.ASSETS.fetch(request)
    if (!isWorkersDev) return response
    // A preview is not for search engines.
    const copy = new Response(response.body, response)
    copy.headers.set("X-Robots-Tag", "noindex")
    return copy
  },
}

/**
 * The language for "/": the one picked before (a cookie), otherwise the
 * first one of ours in Accept-Language, otherwise English. Someone who
 * clicks "English" on the site itself stays there, also without cookies.
 */
export function pickLang(request, url) {
  const cookie = /(?:^|;\s*)lang=(\w+)/.exec(
    request.headers.get("Cookie") ?? ""
  )?.[1]
  if (LANGS.includes(cookie)) return cookie
  if ((request.headers.get("Referer") ?? "").startsWith(`${url.origin}/`))
    return "en"

  const wanted = (request.headers.get("Accept-Language") ?? "")
    .split(",")
    .map((part) => {
      const [tag, ...params] = part.trim().toLowerCase().split(";")
      const q = params.find((p) => p.trim().startsWith("q="))
      return {
        lang: tag.split("-")[0],
        q: q ? Number(q.trim().slice(2)) : 1,
      }
    })
    .filter(({ lang, q }) => LANGS.includes(lang) && q > 0)
    .sort((a, b) => b.q - a.q)
  return wanted[0]?.lang ?? "en"
}
