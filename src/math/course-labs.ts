import { applyMatrix2, type Matrix2 } from './matrix.ts'

export type Point2 = readonly [number, number]
export type Equation2 = readonly [number, number, number]

export function basisCoordinates(u: Point2, v: Point2, [x, y]: Point2): Point2 | null {
  const det = u[0] * v[1] - u[1] * v[0]
  if (det === 0) return null
  return [(x * v[1] - y * v[0]) / det, (u[0] * y - u[1] * x) / det]
}

export function analyzeSystem2(first: Equation2, second: Equation2) {
  const [a, b, e] = first
  const [c, d, f] = second
  const point = basisCoordinates([a, c], [b, d], [e, f])
  if (point) return { rank: 2, augmentedRank: 2, kind: 'unique', point } as const
  if (a === 0 && b === 0 && c === 0 && d === 0) {
    return e === 0 && f === 0
      ? { rank: 0, augmentedRank: 0, kind: 'plane' } as const
      : { rank: 0, augmentedRank: 1, kind: 'none' } as const
  }
  return a * f !== c * e || b * f !== d * e
    ? { rank: 1, augmentedRank: 2, kind: 'none' } as const
    : { rank: 1, augmentedRank: 1, kind: 'line' } as const
}

export function analyzeEigenvector2(matrix: Matrix2, v: Point2) {
  const image = applyMatrix2(matrix, v)
  const [x, y] = v
  const eigenvalue = (x !== 0 || y !== 0) && x * image[1] === y * image[0]
    ? (x !== 0 ? image[0] / x : image[1] / y)
    : null
  return { image, eigenvalue }
}

export function rotatedQuadratic([first, second]: Point2, angle: number): Matrix2 {
  const c = Math.cos(angle)
  const s = Math.sin(angle)
  const offDiagonal = (first - second) * c * s
  return [first * c * c + second * s * s, offDiagonal, offDiagonal, first * s * s + second * c * c]
}
