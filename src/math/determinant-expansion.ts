export type Matrix3 = readonly [
  readonly [number, number, number],
  readonly [number, number, number],
  readonly [number, number, number],
]
export type MatrixIndex = 0 | 1 | 2
export type Permutation3 = readonly [MatrixIndex, MatrixIndex, MatrixIndex]

export const matrixIndices = [0, 1, 2] as const
export const permutations: readonly Permutation3[] = [
  [0, 1, 2], [0, 2, 1], [1, 0, 2], [1, 2, 0], [2, 0, 1], [2, 1, 0],
]

export function permutationTerm(matrix: Matrix3, permutation: Permutation3) {
  const [a, b, c] = permutation
  const inversions = Number(a > b) + Number(a > c) + Number(b > c)
  const sign = inversions % 2 === 0 ? 1 : -1
  const factors = [matrix[0][a], matrix[1][b], matrix[2][c]] as const
  return { inversions, sign, factors, value: sign * factors[0] * factors[1] * factors[2] || 0 }
}

export function cofactorTerm(matrix: Matrix3, row: MatrixIndex, column: MatrixIndex) {
  const [r1, r2] = matrixIndices.filter((index) => index !== row)
  const [c1, c2] = matrixIndices.filter((index) => index !== column)
  const submatrix = [[matrix[r1][c1], matrix[r1][c2]], [matrix[r2][c1], matrix[r2][c2]]] as const
  const [[a, b], [c, d]] = submatrix
  const minor = a * d - b * c
  const sign = (row + column) % 2 === 0 ? 1 : -1
  const cofactor = sign * minor || 0
  const entry = matrix[row][column]
  return { submatrix, entry, sign, minor, cofactor, value: entry * cofactor || 0 }
}
