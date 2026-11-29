import { useEffect, useRef, useState } from 'react'
import { Formula } from './Formula.tsx'
import { course, practiceAnchor } from './content/curriculum.ts'
import { chapters } from './chapters/chapters.ts'
import { pastExamYears } from './content/past-exams.ts'
import { questionTypeLabels, sourceLabels, type PastExamQuestion, type Question } from './content/question-types.ts'
import { isCorrect, isValidSubmission } from './content/question-grading.ts'
import { chapterPath, reviewPath } from './site.ts'
import { useStudyProgress } from './use-study-progress.ts'

export function QuestionCard({ question, index, submitted, startFresh = false, onSubmit }: {
  question: Question
  index: number
  submitted?: string
  startFresh?: boolean
  onSubmit: (answer: string) => void
}) {
  const [draft, setDraft] = useState('')
  const [retrying, setRetrying] = useState(startFresh)
  const [revealed, setRevealed] = useState(false)
  const [formatError, setFormatError] = useState(false)
  const shownAnswer = retrying ? undefined : submitted
  const correct = isCorrect(question, shownAnswer)
  const written = question.type === 'written'
  const referenceAnswer = written ? question.referenceAnswer : question.type === 'numeric-fill' ? question.answer
    : question.options.find((option) => option.id === question.answer)?.label
  const exam = question.source.kind === 'past-exam' ? question.source : undefined
  const [number, subpart] = exam?.questionNumber.split('（') ?? []

  function submit(answer: string) {
    if (!isValidSubmission(question, answer)) {
      setFormatError(true)
      return
    }
    setRetrying(false)
    onSubmit(answer.trim())
  }

  return <article className="question-card" id={question.id}>
    <div className="question-meta"><span>{exam
      ? exam.year + ' 年数学一 · 第 ' + number + ' 题' + (subpart ? '（' + subpart : '')
      : '第 ' + (index + 1) + ' 题 · ' + (question.difficulty === 'basic' ? '基础' : '综合') + ' · ' + questionTypeLabels[question.type]}</span>
      <span>{sourceLabels[question.source.kind]}</span></div>
    <form onSubmit={(event) => {
      event.preventDefault()
      if (!written && !shownAnswer) submit(draft)
    }}>
      <fieldset disabled={Boolean(shownAnswer)}>
        <legend>{question.prompt}</legend>
        {question.expression && <Formula tex={question.expression} display />}
        {question.type === 'single-choice' && <div className="options">
          {question.options.map((option, optionIndex) => <label key={option.id}
            data-result={shownAnswer && (option.id === question.answer ? 'correct' : option.id === shownAnswer ? 'incorrect' : undefined)}>
            <input type="radio" name={question.id} value={option.id}
              checked={(shownAnswer ?? draft) === option.id} onChange={() => setDraft(option.id)} />
            <span className="option-letter" aria-hidden="true">{String.fromCharCode(65 + optionIndex)}</span>
            <span>{option.label}</span>
          </label>)}
        </div>}
        {question.type === 'numeric-fill' && <label className="numeric-answer">
          <span>填写整数、分数或有限小数</span>
          <input type="text" autoComplete="off" maxLength={80} value={shownAnswer ?? draft}
            aria-invalid={formatError || undefined} aria-describedby={formatError ? question.id + '-format' : undefined}
            onChange={(event) => { setDraft(event.target.value); setFormatError(false) }} />
        </label>}
        {formatError && <p id={question.id + '-format'} role="alert">请输入有效的数，例如 −2、1/4 或 0.25。分母不能为 0。</p>}
        {written && <ol>{question.parts.map((part) => <li key={part}>{part}</li>)}</ol>}
      </fieldset>
      {shownAnswer
        ? <button type="button" className="secondary-button" onClick={() => {
          setDraft('')
          setRevealed(false)
          setRetrying(true)
        }}>重做本题</button>
        : written
          ? <button type="button" className="primary-button" aria-expanded={revealed} onClick={() => setRevealed(!revealed)}>
            {revealed ? '收起参考解答' : '查看参考解答'}
          </button>
          : <button type="submit" className="primary-button" disabled={!draft.trim()}>提交答案</button>}
    </form>
    {(shownAnswer || revealed) && <div className="feedback" data-correct={shownAnswer ? correct : undefined} role="status">
      <strong>{written ? '参考答案' : correct ? '回答正确 · 正确答案' : '再核对一下 · 正确答案'}：{referenceAnswer}</strong>
      <ol>{question.solution.map((step) => <li key={step}>{step}</li>)}</ol>
      {question.solutionExpression && <Formula tex={question.solutionExpression} display />}
      {written && shownAnswer && <p>{correct ? '自评：已掌握' : '自评：需要复习'}</p>}
    </div>}
    {written && revealed && !shownAnswer && <div className="written-assessment" aria-label="对照解答后自评">
      <button type="button" className="primary-button" onClick={() => submit('correct')}>已掌握</button>
      <button type="button" className="secondary-button" onClick={() => submit('retry')}>需要复习</button>
    </div>}
    {question.source.kind === 'adapted' && <p className="reference">母题来源 {question.source.parentRef}</p>}
  </article>
}

export function TopicPractice({ topicId, questions }: { topicId: string; questions: readonly Question[] }) {
  const { progress, storageFailed, submit } = useStudyProgress()
  return <section id={practiceAnchor(topicId)} className="practice reading" aria-labelledby="topic-practice-title">
    <header className="practice-heading">
      <h2 id="topic-practice-title">本节练习</h2>
      <p>{questions.length} 道题 · 已答 {questions.filter(({ id }) => progress[id]).length} 道</p>
      {storageFailed && <p role="status">浏览器无法保存记录，本次作答会保留到离开页面。</p>}
    </header>
    <div className="questions">
      {questions.map((question, index) => <QuestionCard key={question.id} question={question} index={index}
        submitted={progress[question.id]?.answer} onSubmit={(answer) => submit(question, answer)} />)}
    </div>
    <p><a href={reviewPath}>打开错题本与复习</a></p>
  </section>
}

export function Practice({ chapterId, topics, questions, examQuestions, study }: {
  chapterId: Question['chapterId']
  topics: readonly { id: string; title: string }[]
  questions: readonly Question[]
  examQuestions: readonly PastExamQuestion[]
  study: Pick<ReturnType<typeof useStudyProgress>, 'progress' | 'storageFailed' | 'submit'>
}) {
  const { progress, storageFailed, submit } = study
  const [topicFilter, setTopicFilter] = useState('')
  const [typeFilter, setTypeFilter] = useState('')
  const [yearFilter, setYearFilter] = useState('')
  const [wrongOnly, setWrongOnly] = useState(false)
  const [reviewNotice, setReviewNotice] = useState('')
  const reviewToggle = useRef<HTMLInputElement>(null)
  const chapterQuestions = [...questions, ...examQuestions]
  const correctCount = chapterQuestions.filter((question) => isCorrect(question, progress[question.id]?.answer)).length
  const answeredCount = chapterQuestions.filter(({ id }) => progress[id]).length
  const accuracy = answeredCount ? Math.round(correctCount / answeredCount * 100) : null
  const wrongCount = answeredCount - correctCount
  const examYears = [...new Set(examQuestions.map(({ source }) => source.year))]
  const visibleExams = examQuestions.filter((question) =>
    (!topicFilter || question.topicIds.includes(topicFilter)) &&
    (!typeFilter || question.type === typeFilter) &&
    (!yearFilter || String(question.source.year) === yearFilter) &&
    (!wrongOnly || Boolean(progress[question.id] && !isCorrect(question, progress[question.id]?.answer))))
  const practiceGroups = topics.map(({ id, title }) => {
    const items = questions.filter(({ topicIds }) => topicIds[0] === id)
    const visible = topicFilter === id ? questions.filter(({ topicIds }) => topicIds.includes(id))
      : topicFilter ? [] : items
    return { id: practiceAnchor(id), title, items, visible: visible.filter((question) =>
      (!typeFilter || question.type === typeFilter) &&
      (!wrongOnly || Boolean(progress[question.id] && !isCorrect(question, progress[question.id]?.answer)))) }
  })
  const courseScores = course.chapters.map(({ id, title }) => {
    const entries = [...chapters[id].questions, ...chapters[id].exams]
    return { id, title, total: entries.length,
      answered: entries.filter((question) => progress[question.id]).length }
  })
  const courseAnswered = courseScores.reduce((total, chapter) => total + chapter.answered, 0)
  const courseTotal = courseScores.reduce((total, chapter) => total + chapter.total, 0)

  function submitAnswer(question: Question, answer: string) {
    submit(question, answer)
    if (wrongOnly && isCorrect(question, answer)) {
      setReviewNotice(question.type === 'written' ? '已保存自评并移出错题列表。' : '回答正确，已移出错题列表。')
      reviewToggle.current?.focus()
    }
  }

  useEffect(() => {
    function revealLinkedPractice(event: MouseEvent) {
      if (event.defaultPrevented || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return
      if (!(event.target instanceof Element)) return
      const href = event.target.closest('a')?.getAttribute('href')
      if (!href) return
      const linkedExam = href === '#chapter-past-exams' || examQuestions.some(({ id }) => href === '#' + id)
      if (linkedExam || topics.some(({ id }) => href === '#' + practiceAnchor(id))) {
        setTopicFilter('')
        setTypeFilter('')
        if (linkedExam) setYearFilter('')
        setWrongOnly(false)
        setReviewNotice('')
        requestAnimationFrame(() => document.getElementById(href.slice(1))?.scrollIntoView())
      }
    }
    document.addEventListener('click', revealLinkedPractice)
    return () => {
      document.removeEventListener('click', revealLinkedPractice)
    }
  }, [topics, examQuestions])

  return <section id="practice" className="practice reading" aria-labelledby="practice-title">
    <header className="practice-heading">
      <h2 id="practice-title">章末训练</h2>
      <p>{questions.length} 道原创练习 · {examQuestions.length} 道真题改写 · <a href={reviewPath}>全局错题本</a></p>
      {storageFailed && <p role="status">浏览器无法保存记录，本次作答会保留到页面关闭或刷新。</p>}
    </header>
    <div className="practice-layout">
      <aside className="practice-sidebar" aria-label="训练进度">
        <div className="practice-summary">
          <h3>作答表现</h3>
          <div className="score-display" aria-live="polite">
            <div className="score-dial" style={{
              background: 'conic-gradient(var(--accent) ' + (accuracy ?? 0) + '%, var(--line) 0)',
            }}><strong>{accuracy === null ? '—' : accuracy + '%'}</strong></div>
            <div><strong>正确率</strong><p>{answeredCount === 0 ? '完成一道题后显示' : '答对 ' + correctCount + ' 题'}</p></div>
          </div>
          <div className="progress-caption"><label htmlFor="practice-completion">完成度</label><span aria-live="polite">已答 {answeredCount} / {chapterQuestions.length}</span></div>
          <progress id="practice-completion" value={answeredCount} max={chapterQuestions.length} />
        </div>
        <nav className="practice-topic-nav" aria-label="训练目录">
          <h3>各考点进度</h3>
          <ul>
            {practiceGroups.map(({ id, title, items }) => <li key={id}><a href={'#' + id}>
              {title}<span>{items.filter((question) => progress[question.id]).length} / {items.length}</span>
            </a></li>)}
            <li><a href="#chapter-past-exams">真题演练 <span>{examQuestions.filter(({ id }) => progress[id]).length} / {examQuestions.length}</span></a></li>
          </ul>
        </nav>
        <details className="course-progress">
          <summary>六章进度 · {courseAnswered} / {courseTotal}</summary>
          <ul>{courseScores.map(({ id, title, answered, total }) => <li key={id}>
            <a href={id === chapterId ? '#practice' : chapterPath(id, '#practice')}>{title}</a>
            <span>{answered} / {total}</span>
          </li>)}</ul>
        </details>
      </aside>
      <div className="practice-main">
        <div className="practice-filters">
          <label>按考点筛题 <select value={topicFilter} onChange={(event) => { setTopicFilter(event.target.value); setReviewNotice('') }}>
            <option value="">全部考点</option>
            {topics.map(({ id, title }) => <option key={id} value={id}>{title}</option>)}
          </select></label>
          <label><span id="practice-type-label">题型</span><select aria-labelledby="practice-type-label" value={typeFilter}
            onChange={(event) => { setTypeFilter(event.target.value); setReviewNotice('') }}>
            <option value="">全部题型</option>
            {Object.entries(questionTypeLabels).map(([type, label]) => <option key={type} value={type}>{label}</option>)}
          </select></label>
          <label><input type="checkbox" ref={reviewToggle} checked={wrongOnly}
            onChange={(event) => { setWrongOnly(event.target.checked); setReviewNotice('') }} /> 仅看错题（{wrongCount}）</label>
        </div>
        <p className="review-status" role="status">{reviewNotice}</p>
        {!practiceGroups.some(({ visible }) => visible.length > 0) && !visibleExams.length && <p>当前筛选下没有练习。</p>}
        {practiceGroups.map(({ id, title, visible }) => <section className="practice-group" hidden={visible.length === 0}
          id={id} key={id} aria-labelledby={id + '-title'}>
          <h3 id={id + '-title'}>{title}</h3>
          <div className="questions">
            {visible.map((question) => <QuestionCard key={question.id} question={question} index={questions.indexOf(question)}
              submitted={progress[question.id]?.answer} onSubmit={(answer) => submitAnswer(question, answer)} />)}
          </div>
        </section>)}
        <section className="practice-group exam-card" id="chapter-past-exams" aria-labelledby="chapter-exam-title">
          <div className="exam-bank-heading">
            <div>
              <h3 id="chapter-exam-title">历年真题</h3>
              <p>全站覆盖 {pastExamYears.at(-1)}–{pastExamYears[0]} 年。题干和选项已重述，部分大题按小问练习。</p>
            </div>
            <div className="practice-filters">
              <label>按年份筛选真题 <select value={yearFilter} onChange={(event) => setYearFilter(event.target.value)}>
                <option value="">全部年份</option>
                {examYears.map((year) => <option key={year} value={year}>{year} 年</option>)}
              </select></label>
            </div>
          </div>
          {visibleExams.length ? <div className="questions">
            {visibleExams.map((question, index) => <QuestionCard key={question.id} question={question} index={index}
              submitted={progress[question.id]?.answer} onSubmit={(answer) => submitAnswer(question, answer)} />)}
          </div> : <p>当前筛选下没有真题。</p>}
        </section>
      </div>
    </div>
  </section>
}
