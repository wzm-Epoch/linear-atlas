import assert from 'node:assert/strict'
import { test } from 'node:test'
import katex from 'katex'
import { course, courseTopics } from '../src/content/curriculum.ts'
import { findReferences, referenceEntries, referenceKinds } from '../src/content/reference-data.ts'
import { chapterReferencePath, referencePath, resolveRoute, topicPath } from '../src/site.ts'

test('the reference library covers all course topics with valid lesson links and unique cards', () => {
  assert.equal(new Set(referenceEntries.map(({ id }) => id)).size, referenceEntries.length)
  for (const chapter of course.chapters) {
    const kinds = new Set(referenceEntries.filter(({ topic }) => topic.chapterId === chapter.id).map(({ kind }) => kind))
    assert.deepEqual([...kinds].sort(), Object.keys(referenceKinds).sort(), chapter.id)
    const url = new URL(chapterReferencePath(chapter.id), 'http://localhost')
    assert.equal(url.searchParams.get('chapter'), chapter.id)
    assert.deepEqual(resolveRoute(url.pathname, url.search, ''), { page: 'reference' })
  }
  for (const topic of courseTopics) {
    assert.ok(referenceEntries.filter((entry) => entry.topic.id === topic.id).length >= 2, topic.id)
    assert.deepEqual(resolveRoute(topicPath(topic.chapterId, topic.id), '', ''), { page: 'topic', topic })
  }
  assert.deepEqual(resolveRoute(referencePath, '', ''), { page: 'reference' })
  assert.deepEqual(resolveRoute('/', '?chapter=determinants', '#formula-reference'), { page: 'legacy', chapterId: 'determinants' })
})

test('every card supplies a formula, a condition and a usage note, and KaTeX renders its formula', () => {
  for (const { id, title, formula, condition, tip } of referenceEntries) {
    assert.match(id, /^[a-z][a-z0-9-]+$/)
    for (const field of [title, formula, condition, tip]) assert.ok(field.trim(), id)
    assert.doesNotThrow(() => katex.renderToString(formula, { displayMode: true, throwOnError: true }), id)
  }
})

test('search accepts Chinese terms, aliases, formula fragments and combined keywords', () => {
  assert.deepEqual(findReferences(''), referenceEntries)
  const cases = [
    ['逆序数', 'permutation'], ['分块 求逆', 'block-inverse'], ['极大无关组', 'maximal-independent'],
    ['基础解系 自由变量', 'kernel-basis'], ['RREF', 'augmented-elimination'], ['Ａ＾−１', 'adjugate-inverse'],
    ['相似 合同', 'compare-transformations'], ['SPD', 'positive-definite'], ['半正定', 'semidefinite'],
  ]
  for (const [query, expected] of cases) {
    assert.ok(findReferences(query).some(({ id }) => id === expected), query)
  }
  assert.deepEqual(findReferences('本库不存在明确指定的考点'), [])
})
