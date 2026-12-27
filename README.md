# stef.co

The site of Stef Thoen, a static [Astro](https://astro.build) site on Cloudflare.
English, Dutch and French.

## Working on it

```
npm install
npm run dev             # http://localhost:4321
npm run check           # check types and build to dist/
npm run storybook       # every component on its own, http://localhost:6006
npm run test-storybook  # the stories as browser tests
npm run test-worker     # the redirects of the Worker
npm run format          # prettier
```

Needs Node 22.12 or newer. On NixOS, point `CHROMIUM_PATH` at the system's Chromium
for `test-storybook`.

## Where things are

| Path                    | What                                                        |
| ----------------------- | ----------------------------------------------------------- |
| `src/pages/`            | The routes; `[...lang]` builds each page in three languages |
| `src/layouts/`          | The document around every page: head, theme, hreflang       |
| `src/components/pages/` | Whole pages, put together from the other components         |
| `src/i18n/home.ts`      | The text of the homepage and the footer                     |
| `src/i18n/ui.ts`        | Menus, page descriptions and labels                         |
| `src/data/ai.ts`        | The text of `/ai/`                                          |
| `src/data/work.ts`      | The rows of "Work"                                          |
| `src/data/cases.ts`     | The text of the case pages                                  |
| `src/content/blog/`     | The posts, in Markdown, English only                        |
| `src/data/posts.ts`     | Posts that are announced but not written yet                |
| `src/styles/`           | The design tokens (day and night) and a few global rules    |
| `worker/index.js`       | Redirects: www, http, `/en/` and the visitor's language     |

The types make sure that a text that is missing in one language fails the check.

## Languages

English sits at `/`, Dutch at `/nl/`, French at `/fr/`. On a first visit to `/` the
Worker follows the browser's languages. A language picked in the menu goes in a cookie
and wins after that. `npm run dev` doesn't run the Worker; for that, build and run
`npx wrangler dev --local-upstream localhost`.

## Local settings

These go in a `.env` file, which is not in git.

| Setting         | What                                                               |
| --------------- | ------------------------------------------------------------------ |
| `VARIANT=full`  | Builds the fuller version of the site instead of the quiet one     |
| `ADVISERS_NAME` | Shows a client by name that the site otherwise shows by its sector |

Photos in `src/assets/photos/private/` are not in git either; the footer shows them
when they are there.

## Whitespace in templates

Astro 7 treats whitespace like JSX: a line break between text and a tag is dropped.
Where a space is needed across a line break, write `{" "}`. Prettier keeps these in
place.

## Deploying

The site runs as a Worker with static assets (`wrangler.jsonc`). `wrangler` has to be
logged in to the Cloudflare account that holds the stef.co zone.

```
npm run preview-upload   # a preview at its own address, live stays as it is
npm run deploy           # check, build and put it live
```

stef.co and www.stef.co are routes on the Worker; each needs a proxied DNS record in
Cloudflare. The component catalogue has its own Worker, see `wrangler.storybook.jsonc`.
