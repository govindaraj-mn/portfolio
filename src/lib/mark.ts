/**
 * The site mark: a labyrinth turned into a "G".
 *
 * Three rings are the layers of a business problem (people, process, data).
 * The gold line cuts straight through an opening in each ring to the gold core,
 * the direct path from a complex problem to a working solution. The outer ring's
 * wide opening, its heavier weight and the gold bar together read as a G.
 *
 * Drawn on a 40 × 40 grid centred on (20, 20). Shared by the header logo and
 * the Open Graph image; src/app/icon.svg is a simplified copy for small sizes.
 */
export const mark = {
  viewBox: "0 0 40 40",
  /** Outer ring: open from the upper right down to the bar, like a G. */
  outer: "M30.61 9.39A15 15 0 1 0 35 20",
  /** Stroke weights at full size: the outer ring is drawn heavier than the inner rings. */
  outerWidth: 2.8,
  pathWidth: 2.6,
  /** Middle ring: small opening where the gold line passes. */
  middle: "M30.19 17.46A10.5 10.5 0 1 0 30.19 22.54",
  /** Inner ring. */
  inner: "M25.64 17.95A6 6 0 1 0 25.64 22.05",
  /** Short walls between rings that make it read as a maze. */
  walls: "M17 25.2 14.75 29.09M14.75 10.91 12.5 7.01",
  /** The path to the core, which is also the bar of the G. */
  path: "M35 20H22.8",
  core: { cx: 20, cy: 20, r: 2.8 },
  gold: "#c9a96e",
  paper: "#f3efe6",
} as const;
