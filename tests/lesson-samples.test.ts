import assert from 'node:assert/strict'
import { test } from 'node:test'
import { matrixQuestions } from '../src/content/matrix-questions.ts'
import { systemQuestions } from '../src/content/system-questions.ts'
import type { ChoiceQuestion } from '../src/content/question-types.ts'
import { applyMatrix2, multiply2 } from '../src/math/matrix.ts'

const inverse = matrixQuestions.filter((question): question is ChoiceQuestion =>
  question.type === 'single-choice' && /^matrix-inverse-0[1-6]$/.test(question.id))
const kernel = systemQuestions.filter((question): question is ChoiceQuestion =>
  question.type === 'single-choice' && /^system-kernel-0[1-6]$/.test(question.id))

function answer(questions: readonly ChoiceQuestion[], id: string) {
  const question = questions.find((item) => item.id === id)!
  return question.options.find((option) => option.id === question.answer)?.label
}

function det(a: number, b: number, c: number, d: number) { return a * d - b * c }

function vectors(questionId: string, isAnswer: (vector: number[]) => boolean) {
  const question = kernel.find(({ id }) => id === questionId)!
  const valid = question.options.filter(({ label }) => {
    const vector = label.match(/−?\d+/g)?.map((item) => Number(item.replace('−', '-'))) ?? []
    return vector.length === 3 && isAnswer(vector)
  })
  assert.deepEqual(valid.map(({ id }) => id), [question.answer])
}

test('both sample lessons retain their six four-option exercises at two levels', () => {
  for (const questions of [inverse, kernel]) {
    assert.equal(questions.length, 6)
    assert.equal(questions.filter(({ difficulty }) => difficulty === 'basic').length, 2)
    for (const question of questions) {
      assert.equal(question.options.length, 4)
      assert.equal(new Set(question.options.map(({ id }) => id)).size, 4)
      assert.equal(question.options.filter(({ id }) => id === question.answer).length, 1)
      assert.equal(question.source.kind, 'original')
      assert.ok(question.solution.length >= 2)
    }
  }
})

test('the inverse exercise answers agree with multiplication, cofactors and back substitution', () => {
  const detInverse = det(2, 1, 3, 2)
  assert.equal(answer(inverse, 'matrix-inverse-01'), '−' + 1 / detInverse)
  const singularAt = det(1, 0, 2, 4) / 2
  assert.equal(det(1, singularAt, 2, 4), 0)
  assert.equal(answer(inverse, 'matrix-inverse-02'), 't ≠ ' + singularAt)

  const thirdColumn = [1 / 4, -1 / 4, 1 / 2]
  const [x, y, z] = thirdColumn
  assert.deepEqual([x + y, 2 * y + z, 2 * z], [0, 0, 1])
  assert.equal(answer(inverse, 'matrix-inverse-03'), '1/' + 1 / x)
  assert.deepEqual(multiply2([1, 2, 3, 4], [4, -2, -3, 1]), [-2, 0, 0, -2])
  assert.equal(answer(inverse, 'matrix-inverse-04'), '−2')
  assert.deepEqual(multiply2(multiply2([1, 1, 0, 1], [1 / 2, -1, 0, 1]), [2, 0, 0, 1]), [1, 0, 0, 1])
  assert.equal(answer(inverse, 'matrix-inverse-05'), '−1')
  assert.deepEqual(applyMatrix2([1, 2, 2, 4], [4, -2]), [0, 0])
  assert.equal(answer(inverse, 'matrix-inverse-06'), '(4, −2)ᵀ')
})

test('the kernel exercise answers agree with pivot counts and substitution', () => {
  assert.equal(answer(kernel, 'system-kernel-01'), String(5 - 2))
  assert.equal(det(1, 0, 0, 1), 1)
  assert.equal(answer(kernel, 'system-kernel-02'), String(2 - 2))
  vectors('system-kernel-03', ([x, y, z]) => x + y === 0 && y + z === 0 && z !== 0)
  const secondPivot = (parameter: number) => det(1, 2, 0, parameter - 2)
  assert.equal(secondPivot(2), 0)
  assert.notEqual(secondPivot(0), 0)
  assert.notEqual(secondPivot(3), 0)
  assert.equal(answer(kernel, 'system-kernel-04'), 't = 2')
  vectors('system-kernel-05', ([x, y, z]) => x + y + z === 0 && z !== 0)
  vectors('system-kernel-06', ([x, y, z]) => x === 0 && y + 2 * z === 0 && z !== 0)
})
