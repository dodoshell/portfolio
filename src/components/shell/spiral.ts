// The shell is a nautilus: a tube that winds around an axis and grows by the
// same factor on every turn, so each whorl wraps the one before it. The 3D
// geometry, the CSS fallback and the small glyphs all read these numbers.
export const nautilus = {
  // How many times the tube winds around the axis.
  turns: 3.2,
  // How much the tube grows in one full turn.
  growth: 3.1,
  // Radius of the tube as a share of its distance from the axis. Above
  // (growth - 1) / (growth + 1) each whorl overlaps the previous one.
  tube: 0.66,
  // The tube is a little flatter sideways than it is deep.
  width: 0.8,
}

export const spiralRate = Math.log(nautilus.growth) / (2 * Math.PI)

// Distance of the tube's centre from the axis at angle theta. theta runs from
// -turns * 2π at the tiny first chamber to 0 at the opening.
export const spiralScale = (theta: number) => Math.exp(spiralRate * theta)

// The outer edge of the shell seen from the side, as an SVG path centred on the
// origin and scaled so the whole spiral fits inside a circle of the given radius.
export function spiralPath(radius: number, steps = 160) {
  const start = -nautilus.turns * 2 * Math.PI
  const outer = (theta: number) => spiralScale(theta) * (1 + nautilus.tube)
  const fit = radius / outer(0)
  const points: string[] = []
  for (let index = 0; index <= steps; index++) {
    const theta = start + (index / steps) * -start
    const r = outer(theta) * fit
    points.push(`${(Math.cos(theta) * r).toFixed(2)} ${(Math.sin(theta) * r).toFixed(2)}`)
  }
  // Close the opening with a straight lip back to its inner edge.
  const lip = spiralScale(0) * (1 - nautilus.tube) * fit
  return `M${points.join('L')}L${lip.toFixed(2)} 0`
}
