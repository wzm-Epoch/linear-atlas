export type Matrix2 = readonly [number, number, number, number]

export function multiply2([a, b, c, d]: Matrix2, [e, f, g, h]: Matrix2): Matrix2 {
  return [a * e + b * g, a * f + b * h, c * e + d * g, c * f + d * h]
}

export function applyMatrix2([a, b, c, d]: Matrix2, [x, y]: readonly [number, number]) {
  return [a * x + b * y, c * x + d * y] as const
}
