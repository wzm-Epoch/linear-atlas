import assert from 'node:assert/strict'
import { test } from 'node:test'
import { courseTopics } from '../src/content/curriculum.ts'
import { matrixQuestions } from '../src/content/matrix-questions.ts'
import { systemQuestions } from '../src/content/system-questions.ts'
import { vectorQuestions } from '../src/content/vector-questions.ts'
import { isCorrect, isValidSubmission } from '../src/content/question-grading.ts'
import { chapterPath, resolveRoute, topicPath } from '../src/site.ts'
import { answerKey, newRecord, readProgress, recordKey, studyQueue } from '../src/study-progress.ts'

const inverse = matrixQuestions.find(({ id }) => id === 'matrix-inverse-01')!
const kernel = systemQuestions.find(({ id }) => id === 'system-kernel-01')!
const questions = [inverse, kernel]
const day = 86_400_000

test('every topic has a stable scoped route and valid prerequisites', () => {
  assert.equal(courseTopics.length, 30)
  const ids = new Set(courseTopics.map(({ id }) => id))
  assert.equal(ids.size, courseTopics.length)
  for (const topic of courseTopics) {
    assert.deepEqual(resolveRoute(topicPath(topic.chapterId, topic.id), '', ''), { page: 'topic', topic })
    assert.deepEqual(resolveRoute(chapterPath(topic.chapterId), '', ''), { page: 'overview', chapterId: topic.chapterId })
    assert.ok(topic.prerequisiteIds.every((id) => ids.has(id)))
  }
  assert.deepEqual(resolveRoute('/', '?chapter=matrices', '#matrix-inverse'), { page: 'legacy', chapterId: 'matrices' })
  assert.deepEqual(resolveRoute('/', '', '#det-calculation'), { page: 'legacy', chapterId: 'determinants' })
  assert.deepEqual(resolveRoute('/course/matrices/system-kernel', '', ''), { page: 'missing' })
  assert.deepEqual(resolveRoute('/', '?chapter=typo', ''), { page: 'missing' })
})

test('legacy answers contribute to the cross-chapter review and v2 records take precedence', () => {
  const values = new Map([
    [answerKey(inverse.chapterId), JSON.stringify({ [inverse.id]: 'a' })],
    [answerKey(kernel.chapterId), JSON.stringify({ [kernel.id]: 'a' })],
    [recordKey(kernel.id), 'invalid JSON'],
  ])
  const storage = { getItem: (key: string) => values.get(key) ?? null }
  const progress = readProgress(storage, questions)
  assert.deepEqual(studyQueue(questions, progress, 0).wrong, questions)
  assert.deepEqual(studyQueue(questions, progress, 0).due, questions)

  const corrected = { ...newRecord(inverse, inverse.answer, 0, progress[inverse.id]), reason: '计算失误' }
  values.set(recordKey(inverse.id), JSON.stringify(corrected))
  assert.deepEqual(readProgress(storage, questions)[inverse.id], corrected)
  assert.deepEqual(studyQueue(questions, readProgress(storage, questions), 0).wrong, [kernel])
})

test('correct reviews advance only at their due dates, wrong answers restart the sequence', () => {
  let time = 0
  let record = newRecord(kernel, 'a', time)
  assert.equal(record.dueAt, time)
  const plannedDays = [1, 3, 7, 21]
  for (const delay of plannedDays) {
    record = newRecord(kernel, kernel.answer, time, record)
    assert.equal(record.dueAt, time + delay * day)
    assert.deepEqual(newRecord(kernel, kernel.answer, time + 1, record), record)
    assert.deepEqual(studyQueue([kernel], { [kernel.id]: record }, time).due, [])
    time += delay * day
    assert.deepEqual(studyQueue([kernel], { [kernel.id]: record }, time).due, [kernel])
  }
  record = newRecord(kernel, kernel.answer, time, record)
  assert.equal(record.dueAt, null)
  const wrong = newRecord(kernel, 'a', time, record)
  assert.equal(wrong.stage, -1)
  assert.equal(newRecord(kernel, kernel.answer, time, wrong).dueAt, time + day)
  assert.equal(newRecord(inverse, inverse.answer, time).dueAt, null)
})

test('numeric answers compare exactly and written self-assessments share the review schedule', () => {
  const fill = vectorQuestions.find(({ id }) => id === 'vector-orthogonal-practice-01')!
  const written = matrixQuestions.find(({ id }) => id === 'matrix-inverse-practice-02')!
  for (const answer of ['3/2', '6 / 4', '1.50', '−6／−4']) assert.ok(isCorrect(fill, answer))
  assert.equal(isCorrect(fill, '1.4999999999999999999'), false)
  for (const invalid of ['1/0', ' ', '1 2', '3+1/2', 'abc']) assert.equal(isValidSubmission(fill, invalid), false)
  assert.equal(isValidSubmission(written, 'a'), false)

  const saved = new Map([
    [recordKey(fill.id), JSON.stringify(newRecord(fill, '1.50', 0))],
    [recordKey(written.id), JSON.stringify(newRecord(written, 'retry', 0))],
  ])
  const storage = { getItem: (key: string) => saved.get(key) ?? null }
  const progress = readProgress(storage, [fill, written])
  assert.equal(progress[fill.id]?.answer, '1.50')
  assert.deepEqual(studyQueue([fill, written], progress, 0).wrong, [written])
  assert.deepEqual(studyQueue([fill, written], progress, 0).due, [written])
  const corrected = newRecord(written, 'correct', 0, progress[written.id])
  assert.equal(corrected.dueAt, day)
  assert.deepEqual(studyQueue([written], { [written.id]: corrected }, 0).wrong, [])
})
