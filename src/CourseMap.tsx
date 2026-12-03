import { useEffect, useId, useState, type CSSProperties } from 'react'
import { chapters, topicQuestions } from './chapters/chapters.ts'
import { course, courseTopics, depthLabels, determinantLesson, topicDepth, type ChapterId } from './content/curriculum.ts'
import { chapterPath, chapterReferencePath, topicPath } from './site.ts'
import type { StudyProgress } from './study-progress.ts'
import './course-map.css'

const viewKey = 'linear-algebra:course-view'
const chapterKey = 'linear-algebra:map-chapter'
const viewLabels = { map: '地图', list: '列表' } as const
type View = keyof typeof viewLabels

function savedPreference(key: string) {
  try { return window.localStorage.getItem(key) } catch { return null }
}

function savePreference(key: string, value: string) {
  try { window.localStorage.setItem(key, value) } catch { /* the current view still works */ }
}

function findChapter(id: string | null) {
  return course.chapters.find((chapter) => chapter.id === id)
}

function savedView(): View {
  return savedPreference(viewKey) === 'list' ? 'list' : 'map'
}

type Stop = {
  href: string
  number: string
  title: string
  detail: string
  done: number
  total: number
}

function StopLink({ stop, next, finish }: { stop: Stop; next: boolean; finish: boolean }) {
  const { href, number, title, detail, done, total } = stop
  const complete = done === total
  return <a className="route-stop-link" href={href}
    aria-label={title + '，已答 ' + done + ' 道，共 ' + total + ' 道' + (next ? '，下一站' : '')}>
    <span className="route-stop-number" aria-hidden="true">{complete ? '✓' : finish ? '练' : number}</span>
    <span className="route-stop-copy">
      <strong>{title}</strong>
      <small>{detail}{next && <><span aria-hidden="true"> · </span><span className="route-next-label">下一站</span></>}</small>
    </span>
    <span className="route-stop-progress" aria-hidden="true">
      {done > 0 && <span className="route-stop-meter"><i style={{ width: (done / total * 100) + '%' }} /></span>}
      <span>{done}/{total}</span>
    </span>
    <span className="route-stop-arrow" aria-hidden="true">→</span>
  </a>
}

export function CourseMap({ progress, chapterId, legacy = false }: {
  progress: StudyProgress
  chapterId?: ChapterId
  legacy?: boolean
}) {
  const [homeChapter, setHomeChapter] = useState(() => {
    const query = new URLSearchParams(window.location.search).get('map')
    return (findChapter(query) ?? findChapter(savedPreference(chapterKey)) ?? course.chapters[0]).id
  })
  const [view, setView] = useState<View>(savedView)
  const routeId = useId()
  const selected = chapterId ?? homeChapter
  const chapter = chapters[selected]
  const title = course.chapters.find(({ id }) => id === selected)?.title
  const Heading = chapterId ? 'h2' : 'h3'
  const topics = courseTopics.filter((topic) => topic.chapterId === selected)
  const answered = (questions: readonly { id: string }[]) => questions.filter(({ id }) => progress[id]).length
  const originalDone = answered(chapter.questions)
  const chapterQuestions = [...chapter.questions, ...chapter.exams]
  const trainingHref = legacy ? '#practice' : chapterPath(selected, '#practice')
  const stops: Stop[] = topics.map((topic) => {
    const questions = topicQuestions(topic)
    const sectionId = topic.id === determinantLesson.id ? 'theory' : topic.id
    return { title: topic.title, number: topic.number === '辅助节' ? '导入' : topic.number,
      detail: depthLabels[topicDepth(topic)], href: legacy ? '#' + sectionId : topicPath(selected, topic.id),
      done: answered(questions), total: questions.length }
  })
  const topicCount = stops.length
  stops.push({ title: '章末训练', number: '', detail: '原创题与历年真题', href: trainingHref,
    done: answered(chapterQuestions), total: chapterQuestions.length })
  const unfinished = stops.findIndex(({ done, total }) => done < total)
  const columns = Math.ceil(stops.length / 2)

  useEffect(() => {
    function sync(event: StorageEvent) {
      if (event.key === null || event.key === viewKey) setView(savedView())
    }
    function restore(event: PageTransitionEvent) {
      if (event.persisted) setView(savedView())
    }
    window.addEventListener('storage', sync)
    window.addEventListener('pageshow', restore)
    return () => {
      window.removeEventListener('storage', sync)
      window.removeEventListener('pageshow', restore)
    }
  }, [])

  function selectChapter(id: ChapterId) {
    const url = new URL(window.location.href)
    url.searchParams.set('map', id)
    url.hash = 'course-map'
    window.history.replaceState(null, '', url)
    savePreference(chapterKey, id)
    setHomeChapter(id)
  }

  return <div className="course-map-board">
    {!chapterId && <nav className="course-map-chapters" aria-label="选择章节">
      {course.chapters.map(({ id, title: chapterTitle }, index) => <button key={id} type="button"
        aria-pressed={selected === id} aria-controls={routeId} onClick={() => selectChapter(id)}>
        <span aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>{chapterTitle}
      </button>)}
    </nav>}
    <div className="route-banner">
      <div className="route-banner-copy">
          {!chapterId && <p className="route-banner-chapter">{chapter.number}</p>}
        <Heading>{chapterId ? '本章学习路线' : title}</Heading>
        <p className="route-banner-tally">{topicCount} 个知识点 <span aria-hidden="true">·</span> 原创题已答 {originalDone}/{chapter.questions.length}</p>
      </div>
      {unfinished !== -1 && <a className="route-resume" href={stops[unfinished].href}>
        {originalDone ? '继续学习' : '开始学习'} <span aria-hidden="true">→</span>
      </a>}
    </div>
    <div className="route-body">
      <div className="route-toolbar">
        <div className="route-view-toggle" role="group" aria-label="学习路线展示方式">
          {(Object.keys(viewLabels) as View[]).map((mode) => <button key={mode} type="button"
            aria-pressed={view === mode} aria-controls={routeId} onClick={() => {
              setView(mode)
              savePreference(viewKey, mode)
            }}>
            <span className={'route-view-icon is-' + mode} aria-hidden="true" />{viewLabels[mode]}
          </button>)}
        </div>
        <a className="route-context-link" href={chapterId ? chapterReferencePath(selected) : chapterPath(selected)}>
          {chapterId ? '本章工具速查' : '章节概览'} <span aria-hidden="true">↗</span>
        </a>
      </div>
      <ol className={'route-stops is-' + view} id={routeId} aria-label={title + '学习路线'}
        style={{ '--columns': columns } as CSSProperties}>
        {stops.map((stop, index) => {
          const finish = index === topicCount
          const next = index === unfinished
          const track = finish ? undefined : index === columns - 1 ? 'down' : index < columns ? 'right' : 'left'
          return <li key={stop.href} data-next={next || undefined} data-finish={finish || undefined}
            data-complete={stop.done === stop.total || undefined} data-track={track}
            style={{ '--column': index < columns ? index + 1 : 2 * columns - index,
              '--row': index < columns ? 1 : 2 } as CSSProperties}>
            <StopLink stop={stop} next={next} finish={finish} />
          </li>
        })}
      </ol>
    </div>
  </div>
}
