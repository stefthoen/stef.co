import assert from "node:assert/strict"
import { test } from "node:test"
import worker from "./index.js"

const env = { ASSETS: { fetch: async () => new Response("page") } }
const get = (url, headers = {}) =>
  worker.fetch(new Request(url, { headers }), env)
const goesTo = async (headers) => {
  const res = await get("https://stef.co/", headers)
  return res.status === 302 ? res.headers.get("Location") : "/"
}

test("www and plain http go to https://stef.co", async () => {
  for (const url of ["https://www.stef.co/ai/", "http://stef.co/ai/"]) {
    const res = await get(url)
    assert.equal(res.status, 301)
    assert.equal(res.headers.get("Location"), "https://stef.co/ai/")
  }
})

test("the old English address keeps working", async () => {
  const at = async (path) =>
    (await get(`https://stef.co${path}`)).headers.get("Location")
  assert.equal(await at("/en/"), "https://stef.co/")
  assert.equal(await at("/en"), "https://stef.co/")
})

test("a first visit follows the browser's languages", async () => {
  assert.equal(await goesTo({ "Accept-Language": "nl-NL,nl;q=0.9" }), "/nl/")
  assert.equal(await goesTo({ "Accept-Language": "fr" }), "/fr/")
  assert.equal(await goesTo({ "Accept-Language": "de,fr;q=0.5" }), "/fr/")
  assert.equal(await goesTo({ "Accept-Language": "nl;q=0.3,en;q=0.8" }), "/")
  assert.equal(await goesTo({ "Accept-Language": "de" }), "/")
  assert.equal(await goesTo({}), "/")
})

test("a language picked before goes first", async () => {
  const nl = { "Accept-Language": "nl" }
  assert.equal(await goesTo({ ...nl, Cookie: "a=b; lang=en" }), "/")
  assert.equal(await goesTo({ ...nl, Cookie: "lang=fr" }), "/fr/")
  assert.equal(await goesTo({ ...nl, Cookie: "lang=xx" }), "/nl/")
})

test("English picked on the site itself stays English", async () => {
  const nl = { "Accept-Language": "nl" }
  assert.equal(await goesTo({ ...nl, Referer: "https://stef.co/nl/" }), "/")
  assert.equal(await goesTo({ ...nl, Referer: "https://x.com/" }), "/nl/")
})

test("only the homepage is redirected", async () => {
  const res = await get("https://stef.co/ai/", { "Accept-Language": "nl" })
  assert.equal(res.status, 200)
})

test("a preview is not indexed, the site is", async () => {
  const robots = async (host) =>
    (await get(`https://${host}/ai/`)).headers.get("X-Robots-Tag")
  assert.equal(await robots("x-stef-co.example.workers.dev"), "noindex")
  assert.equal(await robots("stef.co"), null)
})
