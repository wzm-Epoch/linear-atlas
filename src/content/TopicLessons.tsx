import type { ReactNode } from 'react'
import { practiceAnchor } from './curriculum.ts'

export type LessonSelection = { topicId?: string }

export function TopicLessons<TopicId extends string>({ topics, lessons, topicId }: LessonSelection & {
  topics: readonly { id: TopicId; number: string; title: string }[]
  lessons: Record<TopicId, ReactNode>
}) {
  return topics.filter(({ id }) => !topicId || id === topicId).map(({ id, number, title }) => <section className="reading topic-reading" key={id}
    id={id} aria-labelledby={id + '-title'}>
    {!topicId && <p className="eyebrow">{number}</p>}
    <h2 id={id + '-title'}>{topicId ? '概念与解法' : title}</h2>
    {lessons[id]}
    <a className="practice-link" href={'#' + practiceAnchor(id)}>做本节练习 <span aria-hidden="true">→</span></a>
  </section>)
}
