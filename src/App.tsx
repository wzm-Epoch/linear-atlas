import { lazy, Suspense, useEffect, useState } from 'react'
import { course, courseTopics, depthLabels, practiceAnchor, topicDepth, type ChapterId, type CourseTopic } from './content/curriculum.ts'
import { chapters, topicQuestions } from './chapters/chapters.ts'
import { Formula } from './Formula.tsx'
import { Practice, TopicPractice } from './Practice.tsx'
import { Home } from './Home.tsx'
import { Review } from './Review.tsx'
import { chapterPath, chapterReferencePath, homePath, referencePath, resolveRoute, reviewPath, siteName, topicPath } from './site.ts'
import { useStudyProgress } from './use-study-progress.ts'

const FormulaReference = lazy(() => import('./FormulaReference.tsx').then(({ FormulaReference }) => ({ default: FormulaReference })))
const ReferenceLibrary = lazy(() => import('./FormulaReference.tsx').then(({ ReferenceLibrary }) => ({ default: ReferenceLibrary })))

function InitialAnchor() {
  useEffect(() => {
    // The initial fragment may be resolved before a lazily imported chapter has rendered.
    const id = window.location.hash.slice(1)
    if (id) document.getElementById(id)?.scrollIntoView({ behavior: 'instant' })
  }, [])
  return null
}

export function App() {
  const [fragment, setFragment] = useState(() => window.location.hash)
  useEffect(() => {
    const updateFragment = () => setFragment(window.location.hash)
    window.addEventListener('hashchange', updateFragment)
    return () => window.removeEventListener('hashchange', updateFragment)
  }, [])
  const route = resolveRoute(window.location.pathname, window.location.search, fragment)
  switch (route.page) {
    case 'home': return <><Home /><InitialAnchor /></>
    case 'review': return <UtilityPage title="错题与复习"><Review /></UtilityPage>
    case 'reference': return <UtilityPage title="工具速查">
      <Suspense fallback={<p className="reading" role="status">正在载入工具速查…</p>}>
        <ReferenceLibrary />
        <InitialAnchor />
      </Suspense>
    </UtilityPage>
    case 'missing': return <UtilityPage title="页面不存在"><section className="reading">
      <h1>页面不存在</h1>
      <p>请检查章节或小节地址，也可以从课程地图重新进入。</p>
      <a className="practice-link" href={homePath + '#course-map'}>返回课程地图</a>
    </section></UtilityPage>
    case 'legacy': return <ChapterPage chapterId={route.chapterId} legacy />
    case 'overview': return <ChapterPage chapterId={route.chapterId} />
    case 'topic': return <TopicPage topic={route.topic} />
  }
}

function usePageTitle(title: string, description?: string) {
  useEffect(() => {
    document.title = title + ' · ' + siteName
    if (description) document.querySelector('meta[name="description"]')?.setAttribute('content', description)
  }, [title, description])
}

function SiteHeader({ chapterId, legacy = false }: { chapterId?: ChapterId; legacy?: boolean }) {
  return <>
    <a className="skip" href="#main">跳转到正文</a>
    <header className="site-header">
      <div className="topbar">
        <a className="brand" href={homePath} aria-label={siteName + '首页'}><span className="brand-icon" aria-hidden="true">λ</span><span>{siteName}</span></a>
        <nav aria-label="学习导航">
          <a href={chapterId ? chapterPath(chapterId) + '#chapter-index' : homePath + '#course-map'}>学习路线</a>
          {chapterId && <a href={legacy ? '#experiment' : chapterPath(chapterId, '#experiment')}>互动实验</a>}
          <a href={legacy ? '#formula-reference' : chapterId ? chapterReferencePath(chapterId) : referencePath}>工具速查</a>
          <a href={reviewPath}>错题与复习</a>
        </nav>
        <details className="course-menu">
          <summary>课程目录</summary>
          <nav className="chapter-menu-panel" aria-label="课程目录">
            <ol>
              {course.chapters.map(({ id, title }, index) => {
                const number = String(index + 1).padStart(2, '0')
                const current = id === chapterId
                return <li key={id}>
                  <a className={current ? 'current-chapter' : 'published-chapter'} href={chapterPath(id)}>
                    <span>{number}</span>{title}{current && <small>当前章节</small>}</a>
                </li>
              })}
            </ol>
          </nav>
        </details>
      </div>
    </header>
  </>
}

function UtilityPage({ title, children }: { title: string; children: React.ReactNode }) {
  usePageTitle(title)
  return <><SiteHeader /><main id="main" className="lesson" tabIndex={-1}>{children}</main></>
}

function ChapterPage({ chapterId, legacy = false }: { chapterId: ChapterId; legacy?: boolean }) {
  const currentIndex = course.chapters.findIndex(({ id }) => id === chapterId)
  const { title } = course.chapters[currentIndex]
  const chapter = chapters[chapterId]
  const { Content } = chapter
  const previous = course.chapters[currentIndex - 1]
  const next = course.chapters[currentIndex + 1]
  const chapterLinks = [...chapter.topics, { id: 'practice', title: '章末训练' }]
  usePageTitle(title, chapter.description)

  return <>
    <SiteHeader chapterId={chapterId} legacy={legacy} />
    <main id="main" tabIndex={-1}>
      <article className="lesson">
        <header className="hero">
          <div className="hero-copy">
            <p className="eyebrow">考研数学一 <span aria-hidden="true">/</span> {chapter.number}</p>
            <h1>{title}</h1>
            <p className="hero-description">{chapter.description}</p>
            <div className="hero-actions">
              <a className="primary-button" href={legacy ? '#experiment' : '#chapter-index'}>{legacy ? '开始实验' : '查看本章小节'} <span aria-hidden="true">↘</span></a>
              <a className="text-button" href={legacy ? '#chapter-index' : chapterPath(chapterId, '#practice')}>{legacy ? '浏览学习路线' : '章末训练'} <span aria-hidden="true">↓</span></a>
            </div>
          </div>
          <div className="hero-formula">
            <div className="formula-motif" aria-hidden="true"><i /><i /></div>
            <div className="hero-formula-copy">
              <p>{chapter.formulaTitle}</p>
              <Formula tex={chapter.formula} display />
              <p>{chapter.formulaNote}</p>
            </div>
          </div>
        </header>
        {legacy ? <><nav id="chapter-index" className="chapter-index" aria-label={title + '小节'}>
          <h2>学习路线</h2>
          <ol className={chapterLinks.length === 7 ? 'seven-links' : undefined}>
            {chapterLinks.map(({ id, title }, index) => <li key={id}>
              <a href={'#' + id}><span aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>{title}</a>
            </li>)}
          </ol>
        </nav>
        <Suspense fallback={<p className="reading" role="status">正在载入课程内容…</p>}>
          <Content />
          <FormulaReference chapterId={chapterId} />
          <Practice chapterId={chapterId} topics={chapter.practiceTopics} questions={chapter.questions} examQuestions={chapter.exams} />
          <InitialAnchor />
        </Suspense></> : <ChapterTopics chapterId={chapterId} />}
        <footer className="lesson-footer">
          {previous && <a href={chapterPath(previous.id)}><span aria-hidden="true">←</span> 上一章 · {previous.title}</a>}
          <a href="#main">返回章节顶部 <span aria-hidden="true">↑</span></a>
          {next && <a href={chapterPath(next.id)}>下一章 · {next.title} <span aria-hidden="true">→</span></a>}
        </footer>
      </article>
    </main>
  </>
}

function ChapterTopics({ chapterId }: { chapterId: ChapterId }) {
  const { progress } = useStudyProgress()
  const topics = courseTopics.filter((topic) => topic.chapterId === chapterId)
  return <nav id="chapter-index" className="reading" aria-labelledby="chapter-topics-title">
    <h2 id="chapter-topics-title">本章小节</h2>
    <ol className="topic-list">
      {topics.map((topic) => {
        const questions = topicQuestions(topic)
        return <li key={topic.id}><a href={topicPath(chapterId, topic.id)}>
          <span>{topic.number} · {topic.title}</span>
          <small>{depthLabels[topicDepth(topic)]} · 已答 {questions.filter(({ id }) => progress[id]).length} / {questions.length}</small>
        </a></li>
      })}
    </ol>
    <a className="practice-link" href={chapterReferencePath(chapterId)}>本章工具速查 <span aria-hidden="true">→</span></a>
    <InitialAnchor />
  </nav>
}

function TopicPage({ topic }: { topic: CourseTopic }) {
  const { chapterId, id, title, number, prerequisiteIds } = topic
  const chapter = course.chapters.find((entry) => entry.id === chapterId)!
  const { Content } = chapters[chapterId]
  const topics = courseTopics.filter((entry) => entry.chapterId === chapterId)
  const index = topics.findIndex((entry) => entry.id === id)
  const previous = topics[index - 1]
  const next = topics[index + 1]
  const prerequisites = courseTopics.filter((entry) => prerequisiteIds.some((prerequisite) => prerequisite === entry.id))
  usePageTitle(title, '线性图谱 · ' + chapter.title + ' · ' + title + '的讲解与考点练习。')
  return <>
    <SiteHeader chapterId={chapterId} />
    <main id="main" tabIndex={-1}>
      <article className="lesson">
        <header className="topic-header">
          <p className="eyebrow"><a href={chapterPath(chapterId)}>{chapter.title}</a> / {number}</p>
          <h1>{title}</h1>
          <p>{depthLabels[topicDepth(topic)]}</p>
          {prerequisites.length > 0 && <p className="topic-prerequisites">建议先学
            {prerequisites.map((entry) => <a key={entry.id} href={topicPath(entry.chapterId, entry.id)}>{entry.title}</a>)}
          </p>}
          <div className="topic-actions">
            {topicDepth(topic) === 'exam-ready' && <a className="practice-link" href="#lesson-experiment">本节实验 <span aria-hidden="true">↓</span></a>}
            <a className="practice-link" href={'#' + practiceAnchor(id)}>跳到本节练习 <span aria-hidden="true">↓</span></a>
            <a className="practice-link" href={chapterReferencePath(chapterId)}>本章工具速查 <span aria-hidden="true">→</span></a>
          </div>
        </header>
        <Suspense fallback={<p role="status" className="reading">正在载入课程内容…</p>}>
          <Content topicId={id} />
          <TopicPractice topicId={id} questions={topicQuestions(topic)} />
          <InitialAnchor />
        </Suspense>
        <footer className="lesson-footer">
          {previous && <a href={topicPath(chapterId, previous.id)}>← 上一节 · {previous.title}</a>}
          <a href={chapterPath(chapterId)}>返回本章</a>
          {next && <a href={topicPath(chapterId, next.id)}>下一节 · {next.title} →</a>}
        </footer>
      </article>
    </main>
  </>
}
