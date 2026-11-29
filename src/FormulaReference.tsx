import { memo, useState } from 'react'
import { Formula } from './Formula.tsx'
import { course, type ChapterId } from './content/curriculum.ts'
import { findReferences, referenceEntries, referenceKinds, type ReferenceEntry } from './content/reference-data.ts'
import { chapterReferencePath, referencePath, topicPath } from './site.ts'

const ReferenceCard = memo(function ReferenceCard({ entry }: { entry: ReferenceEntry }) {
  const { topic } = entry
  return <article className="reference-card" id={'ref-' + entry.id}>
    <p className="reference-kind">{referenceKinds[entry.kind]}</p>
    <h3>{entry.title}</h3>
    <Formula tex={entry.formula} display />
    <dl>
      <div><dt>适用条件</dt><dd>{entry.condition}</dd></div>
      <div><dt>{entry.kind === 'method' ? '操作提示' : '用法与易错点'}</dt><dd>{entry.tip}</dd></div>
    </dl>
    <a className="reference-lesson" href={topicPath(topic.chapterId, topic.id)}>阅读{topic.title} <span aria-hidden="true">→</span></a>
  </article>
})

export function FormulaReference({ chapterId }: { chapterId: ChapterId }) {
  const entries = referenceEntries.filter(({ topic }) => topic.chapterId === chapterId)
  return <section className="reading" id="formula-reference" aria-labelledby="formula-reference-title">
    <div className="reference-section-heading">
      <div><h2 id="formula-reference-title">本章工具速查</h2><p>{entries.length} 条公式、判定与解题方法</p></div>
      <a className="practice-link" href={chapterReferencePath(chapterId)}>在工具速查中搜索 <span aria-hidden="true">→</span></a>
    </div>
    <div className="formula-reference-grid">
      {entries.map((entry) => <ReferenceCard entry={entry} key={entry.id} />)}
    </div>
  </section>
}

export function ReferenceLibrary() {
  const [chapter, setChapter] = useState(() => {
    const requested = new URLSearchParams(window.location.search).get('chapter')
    return course.chapters.find(({ id }) => id === requested)?.id ?? ''
  })
  const [kind, setKind] = useState('')
  const [query, setQuery] = useState('')
  const entries = findReferences(query).filter((entry) => (!chapter || entry.topic.chapterId === chapter) && (!kind || entry.kind === kind))
  const groups = course.chapters.map(({ id, title }) => ({
    id, title, entries: entries.filter((entry) => entry.topic.chapterId === id),
  })).filter((group) => group.entries.length)
  const isFiltered = Boolean(chapter || kind || query)

  function resetFilters() {
    setChapter('')
    setKind('')
    setQuery('')
  }

  return <div className="reference-library">
    <header className="topic-header">
      <h1>工具速查</h1>
      <p>汇集六章的公式、适用条件和解题步骤。每条都能回到对应讲解。</p>
    </header>
    <div className="reference-controls">
      <div className="reference-filters" aria-label="筛选速查条目" role="group">
        <label className="reference-query">搜索考点、公式或方法
          <input type="search" value={query} placeholder="例如：伴随矩阵、基础解系、正定"
            onChange={(event) => setQuery(event.target.value)} />
        </label>
        <label>章节
          <select value={chapter} onChange={(event) => {
            setChapter(course.chapters.find(({ id }) => id === event.target.value)?.id ?? '')
          }}>
            <option value="">全部章节</option>
            {course.chapters.map(({ id, title }) => <option key={id} value={id}>{title}</option>)}
          </select>
        </label>
        <label>类型
          <select value={kind} onChange={(event) => setKind(event.target.value)}>
            <option value="">全部类型</option>
            {Object.entries(referenceKinds).map(([id, label]) => <option key={id} value={id}>{label}</option>)}
          </select>
        </label>
      </div>
      <div className="reference-actions">
        <p role="status">显示 {entries.length} / {referenceEntries.length} 条</p>
        <div>
          <button type="button" className="secondary-button" disabled={!isFiltered} onClick={resetFilters}>清除筛选</button>
          <button type="button" className="secondary-button" disabled={!entries.length} onClick={() => window.print()}>打印当前结果</button>
        </div>
      </div>
      {groups.length > 1 && <nav className="reference-jump" aria-label="跳到章节">
        {groups.map(({ id, title }) => <a href={'#reference-' + id} key={id}>{title}</a>)}
      </nav>}
    </div>
    {groups.length === 0 && <section className="reading">
      <h2>没有找到匹配条目</h2>
      <p>试试更短的关键词，或把章节和类型设为全部。</p>
    </section>}
    {groups.map(({ id, title, entries }) => <section className="reading reference-group" id={'reference-' + id}
      key={id} aria-labelledby={'reference-title-' + id}>
      <h2 id={'reference-title-' + id}>{title}</h2>
      <div className="formula-reference-grid">
        {entries.map((entry) => <ReferenceCard key={entry.id} entry={entry} />)}
      </div>
    </section>)}
    {chapter && <p className="reference-all"><a href={referencePath}>浏览全部六章</a></p>}
  </div>
}
