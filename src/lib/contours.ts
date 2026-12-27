// Contour lines of the Morvan, generated once from real elevation data by
// scripts/contours/contour.py. Astro turns them into inline SVG at build
// time; nothing is drawn by hand.
import band from "../data/contours/band.json"
import bandMobile from "../data/contours/band_m.json"
import square from "../data/contours/square.json"

interface ContourData {
  W: number
  H: number
  paths: { d: string; major: boolean; lvl: number }[]
  top: number[]
}

const DATA: Record<ContourName, ContourData> = {
  band,
  "band-mobile": bandMobile,
  square,
}

/** band: the wide strip on the homepage; square: decoration. */
export type ContourName = "band" | "band-mobile" | "square"

export interface ContourMap {
  width: number
  height: number
  /** Every 100 m: drawn thicker, in green. */
  major: string[]
  /** The lines in between, joined into one path. */
  minor: string
  /** Highest point in view, in SVG units, and its height in metres. */
  top: { x: number; y: number; metres: number }
}

export function contourMap(name: ContourName): ContourMap {
  const { W, H, paths, top } = DATA[name]
  return {
    width: W,
    height: H,
    major: paths.filter((p) => p.major).map((p) => p.d),
    minor: paths
      .filter((p) => !p.major)
      .map((p) => p.d)
      .join(" "),
    // The peak can sit on the top edge; keep the pin inside the picture.
    top: {
      x: Math.round(top[0]),
      y: Math.max(Math.round(top[1]), 8),
      metres: Math.round(top[2]),
    },
  }
}
