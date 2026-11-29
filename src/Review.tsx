import { useEffect, useRef, useState } from 'react'
import { allQuestions } from './chapters/chapters.ts'
import { course, courseTopics } from './content/curriculum.ts'
import { isCorrect } from './content/question-grading.ts'
import { QuestionCard } from './Practice.tsx'
import { topicPath } from './site.ts'
import { mistakeReasons, studyQueue } from './study-progress.ts'
import { useStudyProgress } from './use-study-progress.ts'

const dateFormat = new Intl.DateTimeFormat('zh-CN', { month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit' })

export function Review() {
  const { progress, storageFailed, submit, setReason } = useStudyProgress()
  const [now, setNow] = useState(Date.now)
  const [mode, setMode] = useState<'due' | 'wrong'>('due')
  const [chapter, setChapter] = useState('')
  const [notice, setNotice] = useState('')
  const controls = useRef<HTMLButtonElement>(null)
  const { due, wrong, nextDue } = studyQueue(allQuestions, progress, now)
  const visible = (mode === 'due' ? due : wrong).filter(({ chapterId }) => !chapter || chapterId === chapter)

  useEffect(() => {
    const timer = window.setInterval(() => setNow(Date.now()), 30_000)
    return () => window.clearInterval(timer)
  }, [])

  return <>
    <header className="topic-header">
      <h1>错题与复习</h1>
      <p>答错的题可立即订正。订正后按 1、3、7、21 天的间隔复习，答错会重新开始。</p>
    </header>
    <section className="reading" aria-label="复习练习">
      <div className="practice-filters">
        <button type="button" ref={mode === 'due' ? controls : undefined} className="secondary-button" aria-pressed={mode === 'due'}
          onClick={() => { setMode('due'); setNotice('') }}>待复习（{due.length}）</button>
        <button type="button" ref={mode === 'wrong' ? controls : undefined} className="secondary-button" aria-pressed={mode === 'wrong'}
          onClick={() => { setMode('wrong'); setNotice('') }}>错题本（{wrong.length}）</button>
        <label>章节 <select value={chapter} onChange={(event) => { setChapter(event.target.value); setNotice('') }}>
          <option value="">全部章节</option>
          {course.chapters.map(({ id, title }) => <option key={id} value={id}>{title}</option>)}
        </select></label>
      </div>
      <p className="review-status" role="status">{notice}</p>
      {storageFailed && <p role="status">浏览器无法保存记录，本次作答会保留到离开页面。</p>}
      {visible.length === 0 && <p>{chapter ? '这个章节在当前列表中没有练习。'
        : mode === 'wrong' ? '错题本目前是空的。' : '目前没有到期的复习题。'}</p>}
      {mode === 'due' && nextDue !== null && <p>下次到期 · {dateFormat.format(nextDue)}</p>}
      <div className="questions">
        {visible.map((question, index) => {
          const topic = courseTopics.find(({ id }) => id === question.topicIds[0])
          const record = progress[question.id]
          return <div className="review-item" key={mode + ':' + question.id}>
            <div className="review-item-tools">
              {topic && <a href={topicPath(topic.chapterId, topic.id)}>{topic.title}</a>}
              {!isCorrect(question, record?.answer) && <label>错因 <select value={record?.reason ?? ''}
                onChange={(event) => setReason(question, mistakeReasons.find((reason) => reason === event.target.value))}>
                <option value="">未标记</option>
                {mistakeReasons.map((reason) => <option value={reason} key={reason}>{reason}</option>)}
              </select></label>}
            </div>
            <QuestionCard question={question} index={index} submitted={record?.answer}
              startFresh={mode === 'due'} onSubmit={(answer) => {
                submit(question, answer)
                setNow(Date.now())
                const correct = isCorrect(question, answer)
                setNotice(question.type === 'written' ? '已保存自评，复习进度已更新。'
                  : correct ? '回答正确，复习进度已更新。' : '已保存本次错题，可以查看解析后再试。')
                if (correct) controls.current?.focus()
              }} />
          </div>
        })}
      </div>
    </section>
  </>
}
