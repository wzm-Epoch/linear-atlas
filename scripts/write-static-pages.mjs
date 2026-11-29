import { copyFile, mkdir } from 'node:fs/promises'
import { course, courseTopics } from '../src/content/curriculum.ts'
import { chapterPath, referencePath, reviewPath, topicPath } from '../src/site.ts'

const dist = new URL('../dist/', import.meta.url)
const index = new URL('index.html', dist)
const routes = [
  referencePath,
  reviewPath,
  ...course.chapters.map(({ id }) => chapterPath(id)),
  ...courseTopics.map(({ chapterId, id }) => topicPath(chapterId, id)),
]

await Promise.all(routes.map(async (path) => {
  const directory = new URL(path.slice(1) + '/', dist)
  await mkdir(directory, { recursive: true })
  await copyFile(index, new URL('index.html', directory))
}))
await copyFile(index, new URL('404.html', dist))
