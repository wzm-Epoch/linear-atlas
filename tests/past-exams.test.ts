import assert from 'node:assert/strict'
import { test } from 'node:test'
import katex from 'katex'
import { allQuestions, chapters } from '../src/chapters/chapters.ts'
import { course } from '../src/content/curriculum.ts'
import { pastExamQuestions, pastExamYears, vectorExamReference } from '../src/content/past-exams.ts'
import { newRecord, readProgress, recordKey, studyQueue } from '../src/study-progress.ts'

test('every year from 2007 to 2026 is represented by traceable inline math-one practice', () => {
  assert.deepEqual(pastExamYears, Array.from({ length: 20 }, (_, index) => 2026 - index))
  assert.equal(new Set(allQuestions.map(({ id }) => id)).size, allQuestions.length)

  for (const { id } of course.chapters) {
    const chapter = chapters[id]
    assert.ok(chapter.exams.length > 0)
    const topics = new Set<string>(chapter.practiceTopics.map((topic) => topic.id))
    for (const question of chapter.exams) {
      assert.equal(question.chapterId, id)
      assert.equal(question.source.sourceStatus, 'verified')
      assert.equal(question.source.subject, 'math-1')
      assert.ok(question.topicIds.every((topicId) => topics.has(topicId)))
      assert.match(question.source.url, /^https:\/\//)
      assert.equal(question.options.filter(({ id: optionId }) => optionId === question.answer).length, 1)
      assert.equal(new Set(question.options.map(({ label }) => label)).size, question.options.length)
      assert.ok(question.solution.length > 0)
      for (const formula of [question.expression, question.solutionExpression]) {
        if (formula) assert.doesNotThrow(() => katex.renderToString(formula, { throwOnError: true }), question.id)
      }
    }
  }
})

test('2011 question 20 uses the scanned columns and corrected representation coefficients', () => {
  const a = [[1, 0, 1], [0, 1, 3], [1, 1, 5]]
  const b = [[1, 1, 3], [1, 2, 4], [1, 3, 5]]
  const c = [[2, 1, 5], [4, 2, 10], [-1, 0, -2]]
  assert.deepEqual(b.map(([first, second]) => 2 * first + second), b.map((row) => row[2]))
  assert.deepEqual(a.map((row) => c[0].map((_, j) => row.reduce((sum, entry, k) => sum + entry * c[k][j], 0))), b)
  const answer = vectorExamReference.options.find(({ id }) => id === vectorExamReference.answer)
  assert.equal(answer?.label, 'a = 5，坐标为 (5,10,−2)ᵀ')
})

test('wrong past-exam submissions restore and enter the same review queue as other practice', () => {
  const question = pastExamQuestions[0]
  const wrong = question.options.find(({ id }) => id !== question.answer)!
  const record = newRecord(question, wrong.id, 100)
  const storage = { getItem: (key: string) => key === recordKey(question.id) ? JSON.stringify(record) : null }
  const progress = readProgress(storage, allQuestions)
  assert.equal(progress[question.id]?.answer, wrong.id)
  assert.deepEqual(studyQueue(allQuestions, progress, 100).wrong.map(({ id }) => id), [question.id])
})
