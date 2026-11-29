import assert from 'node:assert/strict'
import { test } from 'node:test'
import {
  cofactorTerm, matrixIndices, permutations, permutationTerm,
  type Matrix3,
} from '../src/math/determinant-expansion.ts'

function determinant(matrix: Matrix3) {
  return permutations.reduce((sum, order) => sum + permutationTerm(matrix, order).value, 0)
}

test('three-element permutations have the expected signs and inversions', () => {
  const allOnes: Matrix3 = [[1, 1, 1], [1, 1, 1], [1, 1, 1]]
  assert.deepEqual(permutations.map((order) => permutationTerm(allOnes, order).inversions), [0, 1, 1, 2, 2, 3])
  assert.deepEqual(permutations.map((order) => permutationTerm(allOnes, order).value), [1, -1, -1, 1, 1, -1])
})

test('all rows and columns expand to the same independently checked determinant', () => {
  const examples: readonly [Matrix3, number][] = [
    [[[1, 2, 0], [3, 0, 4], [0, 5, 6]], -56],
    [[[2, 0, 1], [3, 4, 0], [0, 5, 6]], 63],
    [[[1, 2, 3], [-2, -4, -6], [1, 0, 1]], 0],
    [[[-2, 9, 7], [0, 3, 4], [0, 0, 5]], -30],
    [[[0, 2, 1], [1, 1, 0], [2, 3, 0.5]], 0],
    [[[0, 2, 1], [1, 1, 0], [2, 3, -2]], 5],
    [[[1, 2, 3], [4, 5, 6], [7, 8, 10]], -3],
  ]
  for (const [matrix, expected] of examples) {
    assert.equal(determinant(matrix), expected)
    for (const index of matrixIndices) {
      assert.equal(matrixIndices.reduce((sum, j) => sum + cofactorTerm(matrix, index, j).value, 0), expected)
      assert.equal(matrixIndices.reduce((sum, i) => sum + cofactorTerm(matrix, i, index).value, 0), expected)
    }
  }
})

test('cofactor keeps the sign of the minor separate from the position sign and entry', () => {
  const matrix: Matrix3 = [[2, 0, 1], [3, 4, 0], [0, 5, 6]]
  assert.deepEqual(cofactorTerm(matrix, 1, 0), {
    submatrix: [[0, 1], [5, 6]], entry: 3, sign: -1, minor: -5, cofactor: 5, value: 15,
  })
  assert.deepEqual(cofactorTerm(matrix, 0, 1), {
    submatrix: [[3, 0], [0, 6]], entry: 0, sign: -1, minor: 18, cofactor: -18, value: 0,
  })
})
