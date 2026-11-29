import assert from 'node:assert/strict'
import { test } from 'node:test'
import { analyzeTransformation, determinantLatex, identity, presets } from '../src/math/determinant.ts'

test('identity preserves the unit square and its orientation', () => {
  const result = analyzeTransformation(identity)
  assert.equal(result.determinant, 1)
  assert.equal(result.orientation, 'preserved')
  assert.deepEqual(result.corners, [[0, 0], [1, 0], [1, 1], [0, 1]])
})

test('the four presets have the intended determinant and shape', () => {
  assert.deepEqual(presets.map(({ matrix }) => {
    const { determinant, area, orientation, shape } = analyzeTransformation(matrix)
    return [determinant, area, orientation, shape]
  }), [
    [2.25, 2.25, 'preserved', 'parallelogram'],
    [1, 1, 'preserved', 'parallelogram'],
    [-1, 1, 'reversed', 'parallelogram'],
    [0, 0, 'degenerate', 'segment'],
  ])
})

test('fractional proportional columns produce exact zero', () => {
  const result = analyzeTransformation([1, 3, 3, 9])
  assert.equal(result.determinant, 0)
  assert.deepEqual(result.u, [0.1, 0.3])
  assert.deepEqual(result.v, [0.3, 0.9])
  assert.deepEqual(result.corners[2], [0.4, 1.2])
  assert.equal(result.shape, 'segment')
})

test('the zero matrix maps the square to a point', () => {
  const result = analyzeTransformation([0, 0, 0, 0])
  assert.equal(result.shape, 'point')
  assert.ok(result.corners.every(([x, y]) => x === 0 && y === 0))
})

test('swapping two columns flips only the determinant sign', () => {
  const initial = analyzeTransformation([7, -6, 3, 2])
  const swapped = analyzeTransformation([-6, 7, 2, 3])
  assert.equal(initial.determinant, 0.32)
  assert.equal(swapped.determinant, -0.32)
  assert.equal(swapped.area, initial.area)
})

test('live formula accounts for negative factors', () => {
  assert.equal(determinantLatex([-10, -5, 5, 10]), String.raw`\det A = (-1) \times 1 - (-0.5) \times 0.5 = -0.75`)
})
