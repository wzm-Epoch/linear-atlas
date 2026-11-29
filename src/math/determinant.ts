export type MatrixTicks = readonly [number, number, number, number]
export type Point = readonly [number, number]

export const identity: MatrixTicks = [10, 0, 0, 10]
export const presets: ReadonlyArray<{ label: string; matrix: MatrixTicks }> = [
  { label: '面积放大', matrix: [15, 10, 0, 15] },
  { label: '等面积剪切', matrix: [10, 10, 0, 10] },
  { label: '定向翻转', matrix: [-10, 5, 0, 10] },
  { label: '压成线段', matrix: [10, 20, 5, 10] },
]

export const unitSquare: readonly Point[] = [[0, 0], [1, 0], [1, 1], [0, 1]]

export function analyzeTransformation([a, b, c, d]: MatrixTicks) {
  const signedHundredths = a * d - b * c
  const u: Point = [a / 10, c / 10]
  const v: Point = [b / 10, d / 10]
  const corners: readonly Point[] = [[0, 0], u, [(a + b) / 10, (c + d) / 10], v]
  const orientation = signedHundredths === 0
    ? 'degenerate'
    : signedHundredths > 0 ? 'preserved' : 'reversed'
  const shape = orientation !== 'degenerate'
    ? 'parallelogram'
    : a === 0 && b === 0 && c === 0 && d === 0 ? 'point' : 'segment'

  return {
    determinant: signedHundredths / 100,
    area: Math.abs(signedHundredths) / 100,
    orientation,
    shape,
    u,
    v,
    corners,
  } as const
}

export function determinantLatex([a, b, c, d]: MatrixTicks) {
  const factor = (tick: number) => tick < 0 ? `(${tick / 10})` : String(tick / 10)
  return String.raw`\det A = ${factor(a)} \times ${factor(d)} - ${factor(b)} \times ${factor(c)} = ${analyzeTransformation([a, b, c, d]).determinant}`
}
