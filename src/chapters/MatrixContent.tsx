import { MatrixLab } from '../MatrixLab.tsx'
import { MatrixLessons } from '../content/matrix-lessons.tsx'

export function MatrixContent({ topicId }: { topicId?: string }) {
  if (topicId) return <MatrixLessons topicId={topicId} />
  return <><MatrixLab /><MatrixLessons /></>
}
