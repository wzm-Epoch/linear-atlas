import assert from 'node:assert/strict'
import { test } from 'node:test'
import { matrixTopics } from '../src/content/curriculum.ts'
import { questions } from '../src/content/determinant-questions.ts'
import { matrixExamReference, matrixQuestions } from '../src/content/matrix-questions.ts'
import { applyMatrix2, multiply2 } from '../src/math/matrix.ts'

test('swapping matrix order changes the product and the unit square corner', () => {
  const a = [1, 1, 0, 1] as const
  const b = [2, 0, 0, 1] as const
  const corner = [1, 1] as const
  const ab = multiply2(a, b)
  const ba = multiply2(b, a)
  assert.deepEqual(ab, [2, 1, 0, 1])
  assert.deepEqual(ba, [2, 2, 0, 1])
  assert.deepEqual(applyMatrix2(ab, corner), applyMatrix2(a, applyMatrix2(b, corner)))
  assert.deepEqual(applyMatrix2(ba, corner), applyMatrix2(b, applyMatrix2(a, corner)))
  assert.deepEqual(applyMatrix2(ab, corner), [3, 1])
  assert.deepEqual(applyMatrix2(ba, corner), [4, 1])
})

test('the worked inverse examples multiply to the identity on either side', () => {
  assert.deepEqual(multiply2([1, 2, 1, 3], [3, -2, -1, 1]), [1, 0, 0, 1])
  assert.deepEqual(multiply2([3, -2, -1, 1], [1, 2, 1, 3]), [1, 0, 0, 1])
  assert.deepEqual(multiply2([2, 1, 3, 2], [2, -1, -3, 2]), [1, 0, 0, 1])
  assert.deepEqual(multiply2([2, -1, -3, 2], [2, 1, 3, 2]), [1, 0, 0, 1])
})

test('matrix practice covers every topic with stable chapter-specific exercise IDs', () => {
  const topicIds = new Set<string>(matrixTopics.map(({ id }) => id))
  const combined = [...questions, ...matrixQuestions]
  assert.equal(new Set(combined.map(({ id }) => id)).size, combined.length)
  for (const topic of matrixTopics) {
    assert.ok(matrixQuestions.filter(({ topicIds }) => topicIds[0] === topic.id).length >= 4)
  }
  for (const question of matrixQuestions) {
    assert.equal(question.chapterId, 'matrices')
    assert.ok(question.topicIds.every((id) => topicIds.has(id)))
    assert.equal(question.source.kind, 'original')
  }
  assert.ok(matrixExamReference.topicIds.every((id) => topicIds.has(id)))
  assert.equal(matrixExamReference.source.sourceStatus, 'verified')
})
