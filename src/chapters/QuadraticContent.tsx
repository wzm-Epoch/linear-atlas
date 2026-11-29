import { QuadraticLab } from '../labs/QuadraticLab.tsx'
import { QuadraticLessons } from '../content/quadratic-lessons.tsx'

export function QuadraticContent({ topicId }: { topicId?: string }) {
  if (topicId) return <QuadraticLessons topicId={topicId} />
  return <><QuadraticLab /><QuadraticLessons /></>
}
