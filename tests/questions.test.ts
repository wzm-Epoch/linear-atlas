import assert from 'node:assert/strict'
import { test } from 'node:test'
import katex from 'katex'
import { allQuestions, chapters, topicQuestions } from '../src/chapters/chapters.ts'
import { course, courseTopics, determinantLesson, determinantTopics } from '../src/content/curriculum.ts'
import { isCorrect, isValidSubmission } from '../src/content/question-grading.ts'
import { questions } from '../src/content/determinant-questions.ts'
import { analyzeTransformation } from '../src/math/determinant.ts'

test('all original exercises have valid answers, worked solutions and renderable formulas', () => {
  assert.equal(course.subject, 'math-1')
  assert.equal(course.chapters.length, 6)
  assert.equal(new Set(allQuestions.map(({ id }) => id)).size, allQuestions.length)
  for (const question of Object.values(chapters).flatMap(({ questions }) => questions)) {
    assert.equal(question.subject, 'math-1')
    assert.equal(question.source.kind, 'original')
    if (question.type === 'single-choice') {
      assert.equal(question.options.filter(({ id }) => id === question.answer).length, 1, question.id)
      assert.equal(new Set(question.options.map(({ label }) => label)).size, question.options.length, question.id)
    } else if (question.type === 'numeric-fill') {
      assert.ok(isValidSubmission(question, question.answer), question.id)
      assert.ok(isCorrect(question, question.answer), question.id)
    } else {
      assert.ok(question.parts.length >= 2 && question.referenceAnswer.trim(), question.id)
    }
    assert.ok(question.solution.length >= 2)
    for (const tex of [question.expression, question.solutionExpression]) {
      if (tex) assert.doesNotThrow(() => katex.renderToString(tex, { throwOnError: true }), question.id)
    }
  }
})

test('all 30 topic pages have four primary exercises or more and multiple question types', () => {
  assert.equal(courseTopics.length, 30)
  for (const topic of courseTopics) {
    const items = topicQuestions(topic)
    assert.ok(items.length >= 4, topic.id)
    assert.ok(new Set(items.map(({ type }) => type)).size >= 2, topic.id)
  }
  for (const chapter of Object.values(chapters)) {
    assert.ok(chapter.questions.some(({ type }) => type === 'written'))
    assert.ok(chapter.questions.some(({ type }) => type === 'numeric-fill'))
  }
})

test('lesson and question identifiers connect the chapter and its practice', () => {
  const topics = [determinantLesson, ...determinantTopics]
  const ids = new Set<string>(topics.map(({ id }) => id))
  assert.equal(ids.size, topics.length)
  for (const { id, prerequisiteIds } of topics) {
    assert.ok(prerequisiteIds.every((prerequisite) => ids.has(prerequisite)))
    assert.ok(questions.filter(({ topicIds }) => topicIds[0] === id).length >= 4)
  }
  assert.ok(questions.every(({ topicIds }) => topicIds.length > 0 && topicIds.every((id) => ids.has(id))))
  assert.ok(questions.some(({ difficulty }) => difficulty === 'comprehensive'))
})

test('the three marked correct choices match recomputed results', () => {
  const answerText = (index: number) => questions[index].options.find(({ id }) => id === questions[index].answer)?.label
  assert.equal(answerText(0), String(analyzeTransformation([30, 10, 10, 20]).area))
  const reflection = analyzeTransformation([-10, 0, 0, 30])
  assert.equal(reflection.orientation, 'reversed')
  assert.equal(answerText(1), `面积为 ${reflection.area}，定向翻转`)
  const parameter = 6 / 2
  assert.equal(answerText(2), `t = ${parameter}`)
  assert.equal(analyzeTransformation([10, 10 * parameter, 20, 60]).shape, 'segment')
})
