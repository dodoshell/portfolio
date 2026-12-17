import { BufferAttribute, BufferGeometry } from 'three'
import { nautilus, spiralScale } from './spiral'

// The tube's surface at (theta, phi): theta walks along the spiral, phi around
// the tube. The cross-section lies in the plane of the axis and the radius,
// like the opening of a real shell.
function surface(theta: number, phi: number, out: number[]) {
  const scale = spiralScale(theta)
  const radial = scale * (1 + nautilus.tube * Math.cos(phi))
  out[0] = Math.cos(theta) * radial
  out[1] = Math.sin(theta) * radial
  out[2] = scale * nautilus.tube * nautilus.width * Math.sin(phi)
}

// Built once on the client. About 25k vertices: enough for a smooth silhouette
// at the hero's size, small enough for a phone.
export function createShellGeometry(segments = 360, sides = 64) {
  const start = -nautilus.turns * 2 * Math.PI
  const count = (segments + 1) * (sides + 1)
  const positions = new Float32Array(count * 3)
  const normals = new Float32Array(count * 3)
  // x: how far along the spiral (0 at the first chamber, 1 at the opening), y: around the tube.
  const coords = new Float32Array(count * 2)
  const p = [0, 0, 0]
  const a = [0, 0, 0]
  const b = [0, 0, 0]
  const e = 1e-3

  for (let i = 0; i <= segments; i++) {
    const theta = start + (i / segments) * -start
    for (let j = 0; j <= sides; j++) {
      const phi = (j / sides) * Math.PI * 2
      const v = i * (sides + 1) + j
      surface(theta, phi, p)
      positions.set(p, v * 3)
      coords.set([i / segments, j / sides], v * 2)

      // The normal from the two tangents, measured on the exact surface so the
      // seam at phi = 0 lines up and the shading has no visible join.
      surface(theta + e, phi, a)
      surface(theta, phi + e, b)
      const t = [a[0] - p[0], a[1] - p[1], a[2] - p[2]]
      const s = [b[0] - p[0], b[1] - p[1], b[2] - p[2]]
      const n = [t[1] * s[2] - t[2] * s[1], t[2] * s[0] - t[0] * s[2], t[0] * s[1] - t[1] * s[0]]
      const length = Math.hypot(n[0], n[1], n[2]) || 1
      normals.set([n[0] / length, n[1] / length, n[2] / length], v * 3)
    }
  }

  const indices = new Uint32Array(segments * sides * 6)
  let k = 0
  for (let i = 0; i < segments; i++) {
    for (let j = 0; j < sides; j++) {
      const v = i * (sides + 1) + j
      const next = v + sides + 1
      indices.set([v, next, v + 1, v + 1, next, next + 1], k)
      k += 6
    }
  }

  const geometry = new BufferGeometry()
  geometry.setAttribute('position', new BufferAttribute(positions, 3))
  geometry.setAttribute('normal', new BufferAttribute(normals, 3))
  geometry.setAttribute('uv', new BufferAttribute(coords, 2))
  geometry.setIndex(new BufferAttribute(indices, 1))

  // Centre the shell and fit it in a unit sphere, so it can stand in for the old pearl.
  geometry.computeBoundingBox()
  const box = geometry.boundingBox!
  geometry.translate(-(box.min.x + box.max.x) / 2, -(box.min.y + box.max.y) / 2, 0)
  geometry.computeBoundingSphere()
  const fit = 1 / geometry.boundingSphere!.radius
  geometry.scale(fit, fit, fit)
  geometry.computeBoundingSphere()
  return geometry
}
