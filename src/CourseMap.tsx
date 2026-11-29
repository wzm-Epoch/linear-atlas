import { useState, type CSSProperties } from 'react'
import { chapters, topicQuestions } from './chapters/chapters.ts'
import { course, courseTopics, type ChapterId } from './content/curriculum.ts'
import { chapterPath, topicPath } from './site.ts'
import type { StudyProgress } from './study-progress.ts'
import './course-map.css'

const trailWidth = 1000
const trailHeight = 252
const nodeHeights = [132, 64, 105, 153, 92, 58]

export function CourseMap({ progress }: { progress: StudyProgress }) {
  const [selected, setSelected] = useState<ChapterId>(() => {
    const requested = new URLSearchParams(window.location.search).get('map')
    return course.chapters.find(({ id }) => id === requested)?.id ?? course.chapters[0].id
  })
  const chapter = chapters[selected]
  const title = course.chapters.find(({ id }) => id === selected)?.title
  const topics = courseTopics.filter(({ chapterId }) => chapterId === selected)
  const answered = (questions: readonly { id: string }[]) => questions.filter(({ id }) => progress[id]).length

  const nodes = topics.map((topic, index) => {
    const questions = topicQuestions(topic)
    return { title: topic.title, number: topic.number, href: topicPath(selected, topic.id),
      done: answered(questions), total: questions.length, y: nodeHeights[index] }
  })
  const next = nodes.findIndex(({ done, total }) => done < total)
  const points = [...nodes, { title: '章末训练', number: '', href: chapterPath(selected, '#practice'),
    done: answered([...chapter.questions, ...chapter.exams]), total: chapter.questions.length + chapter.exams.length, y: 108 }]
    .map((point, index, list) => ({ ...point, x: 77 + 846 * index / (list.length - 1) }))
  const trail = points.slice(1).reduce((path, point, index) => {
    const previous = points[index]
    const middle = (previous.x + point.x) / 2
    return `${path} C${middle} ${previous.y}, ${middle} ${point.y}, ${point.x} ${point.y}`
  }, `M${points[0].x} ${points[0].y}`)

  function selectChapter(id: ChapterId) {
    const url = new URL(window.location.href)
    url.searchParams.set('map', id)
    url.hash = 'course-map'
    window.history.replaceState(null, '', url)
    setSelected(id)
  }

  return <div className="course-map-board">
    <nav className="course-map-chapters" aria-label="选择地图章节">
      {course.chapters.map(({ id, title: chapterTitle }, index) => <button key={id} type="button"
        aria-pressed={selected === id} aria-controls="course-map-route" onClick={() => selectChapter(id)}>
        <span aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>{chapterTitle}
      </button>)}
    </nav>
    <div className="course-map-main" id="course-map-route" aria-labelledby="course-map-chapter-title">
      <div className="course-map-header">
        <div>
          <h3 id="course-map-chapter-title">{title}</h3>
          <p>{topics.length} 个知识点 <span aria-hidden="true">·</span> 原创题已答 {answered(chapter.questions)} / {chapter.questions.length}</p>
        </div>
        <a href={chapterPath(selected)}>章节概览 <span aria-hidden="true">↗</span></a>
      </div>
      <div className="course-map-trail">
        <svg className="course-map-line" viewBox={`0 0 ${trailWidth} ${trailHeight}`} preserveAspectRatio="none" aria-hidden="true">
          <path d={trail} />
          <path d={trail} />
        </svg>
        <ol className="course-map-stops" aria-label={title + '学习路线'}>
          {points.map(({ title: stop, number, href, done, total, x, y }, index) => <li key={href}
            style={{ '--x': `${100 * x / trailWidth}%`, '--y': `${100 * y / trailHeight}%` } as CSSProperties}
            data-next={index === next || undefined} data-finish={index === nodes.length || undefined}>
            <a href={href} aria-label={`${number ? `${number} ` : ''}${stop}，已答 ${done} 道，共 ${total} 道`}>
              <span aria-hidden="true" className="course-map-ring" data-progress={done === total ? 'complete' : done ? 'started' : 'empty'}
                style={{ '--progress': `${total ? done / total * 100 : 0}%` } as CSSProperties}>
                <span>{done}<small>/{total}</small></span>
              </span>
              <span className="course-map-stop-name"><small>{number || '综合'}</small><strong>{stop}</strong></span>
            </a>
          </li>)}
        </ol>
      </div>
      <div className="course-map-key" aria-hidden="true"><i />节点显示已答数 / 题量</div>
    </div>
  </div>
}
