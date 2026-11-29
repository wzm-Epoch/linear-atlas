import assert from 'node:assert/strict'
import { test } from 'node:test'
import { course, eigenTopics, quadraticTopics, systemTopics, vectorTopics } from '../src/content/curriculum.ts'
import { questions as determinantQuestions } from '../src/content/determinant-questions.ts'
import { eigenExamReference, eigenQuestions } from '../src/content/eigen-questions.ts'
import { matrixQuestions } from '../src/content/matrix-questions.ts'
import { quadraticExamReference, quadraticQuestions } from '../src/content/quadratic-questions.ts'
import { systemExamReference, systemQuestions } from '../src/content/system-questions.ts'
import { vectorExamReference, vectorQuestions } from '../src/content/vector-questions.ts'
import { analyzeEigenvector2, analyzeSystem2, basisCoordinates, rotatedQuadratic } from '../src/math/course-labs.ts'

test('one vector keeps its endpoint across bases, and a degenerate basis has no coordinate map', () => {
  assert.deepEqual(basisCoordinates([1, 0], [0, 1], [2, 1]), [2, 1])
  assert.deepEqual(basisCoordinates([1, 1], [1, -1], [2, 1]), [1.5, 0.5])
  assert.equal(basisCoordinates([1, 1], [2, 2], [2, 1]), null)
  assert.equal(basisCoordinates([1, 1], [2, 2], [3, 3]), null)
})

test('two-variable systems distinguish intersections, coincidence and zero rows', () => {
  assert.deepEqual(analyzeSystem2([1, 1, 2], [1, -1, 0]),
    { rank: 2, augmentedRank: 2, kind: 'unique', point: [1, 1] })
  assert.deepEqual(analyzeSystem2([1, 1, 2], [2, 2, 4]), { rank: 1, augmentedRank: 1, kind: 'line' })
  assert.deepEqual(analyzeSystem2([1, 1, 2], [1, 1, -1]), { rank: 1, augmentedRank: 2, kind: 'none' })
  assert.deepEqual(analyzeSystem2([0, 0, 0], [1, 0, -1]), { rank: 1, augmentedRank: 1, kind: 'line' })
  assert.deepEqual(analyzeSystem2([0, 0, 1], [1, 0, -1]), { rank: 1, augmentedRank: 2, kind: 'none' })
  assert.deepEqual(analyzeSystem2([0, 0, 1], [0, 0, 0]), { rank: 0, augmentedRank: 1, kind: 'none' })
  assert.deepEqual(analyzeSystem2([0, 0, 0], [0, 0, 0]), { rank: 0, augmentedRank: 0, kind: 'plane' })
})

test('eigenvalues may be zero or negative, and the zero vector is excluded', () => {
  assert.deepEqual(analyzeEigenvector2([-1, 0, 0, 2], [1, 0]), { image: [-1, 0], eigenvalue: -1 })
  assert.deepEqual(analyzeEigenvector2([2, 0, 0, 0], [0, 1]), { image: [0, 0], eigenvalue: 0 })
  assert.equal(analyzeEigenvector2([1, 0, 0, 1], [0, 0]).eigenvalue, null)
  assert.equal(analyzeEigenvector2([0, -1, 1, 0], [1, 1]).eigenvalue, null)
  assert.equal(analyzeEigenvector2([1, 1, 0, 1], [0, 1]).eigenvalue, null)
})

test('rotated quadratic forms evaluate like the principal form in rotated coordinates', () => {
  const angle = Math.PI / 4
  for (const pair of [[2, 1], [2, 0], [-2, -1], [2, -1], [0, 0]] as const) {
    const [a, b, c, d] = rotatedQuadratic(pair, angle)
    const u = 3
    const v = 2
    const x = u * Math.cos(angle) - v * Math.sin(angle)
    const y = u * Math.sin(angle) + v * Math.cos(angle)
    assert.equal(b, c)
    assert.ok(Math.abs(a * x * x + 2 * b * x * y + d * y * y - (pair[0] * u * u + pair[1] * v * v)) < 1e-12)
  }
})

test('each new chapter has original practice per topic, a comprehensive exercise and a verified exam reference', () => {
  const groups = [
    { topics: vectorTopics, questions: vectorQuestions, exam: vectorExamReference },
    { topics: systemTopics, questions: systemQuestions, exam: systemExamReference },
    { topics: eigenTopics, questions: eigenQuestions, exam: eigenExamReference },
    { topics: quadraticTopics, questions: quadraticQuestions, exam: quadraticExamReference },
  ]
  const all = [...determinantQuestions, ...matrixQuestions, ...groups.flatMap(({ questions }) => questions)]
  assert.equal(new Set(all.map(({ id }) => id)).size, all.length)
  for (const { topics, questions, exam } of groups) {
    const ids = new Set<string>(topics.map(({ id }) => id))
    assert.ok(course.chapters.some(({ id }) => id === topics[0].chapterId))
    assert.ok(questions.some(({ difficulty }) => difficulty === 'comprehensive'))
    for (const topic of topics) {
      assert.ok(questions.some((question) => question.topicIds[0] === topic.id))
    }
    for (const question of questions) {
      assert.equal(question.chapterId, topics[0].chapterId)
      assert.equal(question.source.kind, 'original')
      assert.ok(question.topicIds.every((id) => ids.has(id)))
    }
    assert.equal(exam.source.sourceStatus, 'verified')
    assert.ok(exam.topicIds.every((id) => ids.has(id)))
  }
})
