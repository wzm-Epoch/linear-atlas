import { VectorLab } from '../labs/VectorLab.tsx'
import { VectorLessons } from '../content/vector-lessons.tsx'
import { SpaceActivityPanel } from '../labs/SpaceActivityPanel.tsx'

export function VectorContent({ topicId }: { topicId?: string }) {
  if (topicId) return <VectorLessons topicId={topicId} />
  return <><VectorLab /><VectorLessons /><SpaceActivityPanel name="vectors" /></>
}
