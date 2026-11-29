import { SystemLab } from '../labs/SystemLab.tsx'
import { SystemLessons } from '../content/system-lessons.tsx'
import { SpaceActivityPanel } from '../labs/SpaceActivityPanel.tsx'

export function SystemContent({ topicId }: { topicId?: string }) {
  if (topicId) return <SystemLessons topicId={topicId} />
  return <><SystemLab /><SystemLessons /><SpaceActivityPanel name="systems" /></>
}
