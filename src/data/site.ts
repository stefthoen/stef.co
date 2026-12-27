export const SITE_TITLE = "Stef Thoen"
export const TWITTER_HANDLE = "@stefthoen"

/**
 * The quiet version of the site: a short homepage, the theme switch in the
 * footer and more room between the sections. VARIANT=full in a local .env
 * builds the fuller version, to compare the two.
 */
export const CALM = import.meta.env.VARIANT !== "full"
