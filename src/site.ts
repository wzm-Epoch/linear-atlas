import { course, courseTopics, type ChapterId, type CourseTopic } from './content/curriculum.ts'

export const siteName = '线性图谱'
export const siteNameEnglish = 'Linear Atlas'
const basePath = (import.meta.env?.BASE_URL ?? '/').replace(/\/$/, '')
export const homePath = basePath + '/'
export const reviewPath = homePath + 'review'
export const referencePath = homePath + 'reference'

export function chapterReferencePath(chapterId: ChapterId) {
  return referencePath + '?chapter=' + encodeURIComponent(chapterId)
}

export function chapterPath(chapterId: string, fragment = '') {
  const id = encodeURIComponent(chapterId)
  return fragment ? homePath + '?chapter=' + id + fragment : homePath + 'course/' + id
}

export function topicPath(chapterId: string, topicId: string) {
  return chapterPath(chapterId) + '/' + encodeURIComponent(topicId)
}
type Route =
  | { page: 'home' | 'review' | 'reference' | 'missing' }
  | { page: 'overview' | 'legacy'; chapterId: ChapterId }
  | { page: 'topic'; topic: CourseTopic }

const legacyAnchors = ['#main', '#chapter-index', '#experiment', '#theory', '#formula-reference', '#practice', '#spatial-determinants']

export function resolveRoute(pathname: string, search: string, fragment: string): Route {
  if (pathname !== basePath && !pathname.startsWith(homePath)) return { page: 'missing' }
  const path = pathname.slice(basePath.length).replace(/\/+$/, '') || '/'
  if (path === '/review') return { page: 'review' }
  if (path === '/reference') return { page: 'reference' }
  if (path === '/') {
    const query = new URLSearchParams(search)
    if (query.has('chapter')) {
      const chapter = course.chapters.find(({ id }) => id === query.get('chapter'))
      return chapter ? { page: 'legacy', chapterId: chapter.id } : { page: 'missing' }
    }
    if (legacyAnchors.includes(fragment) || fragment.startsWith('#det-') || fragment.startsWith('#practice-')) {
      return { page: 'legacy', chapterId: 'determinants' }
    }
    return { page: 'home' }
  }
  const match = /^\/course\/([^/]+)(?:\/([^/]+))?$/.exec(path)
  if (match) {
    const chapter = course.chapters.find(({ id }) => id === match[1])
    if (chapter && !match[2]) return { page: 'overview', chapterId: chapter.id }
    const topic = courseTopics.find(({ chapterId, id }) => chapterId === chapter?.id && id === match[2])
    if (topic) return { page: 'topic', topic }
  }
  return { page: 'missing' }
}
