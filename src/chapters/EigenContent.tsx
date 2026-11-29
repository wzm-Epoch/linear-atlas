import { EigenLab } from '../labs/EigenLab.tsx'
import { EigenLessons } from '../content/eigen-lessons.tsx'

export function EigenContent({ topicId }: { topicId?: string }) {
  if (topicId) return <EigenLessons topicId={topicId} />
  return <><EigenLab /><EigenLessons /></>
}
