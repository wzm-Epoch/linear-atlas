import type { ChapterId } from './content/curriculum.ts'
import type { Question } from './content/question-types.ts'
import { isCorrect, isValidSubmission } from './content/question-grading.ts'

const day = 24 * 60 * 60 * 1000
export const reviewIntervals = [1, 3, 7, 21] as const

export const mistakeReasons = ['概念混淆', '条件遗漏', '计算失误', '次序弄反', '不会下手'] as const
export type MistakeReason = (typeof mistakeReasons)[number]
export type StudyRecord = { answer: string; stage: number; dueAt: number | null; reason?: MistakeReason }
export type StudyProgress = Partial<Record<string, StudyRecord>>
type ReadableStorage = Pick<Storage, 'getItem'>

export function answerKey(chapterId: ChapterId) {
  return chapterId === 'determinants' ? 'linear-algebra:answers:v1' : 'linear-algebra:answers:' + chapterId + ':v1'
}

export function recordKey(questionId: string) {
  return 'linear-algebra:progress:v2:' + questionId
}

export function newRecord(question: Question, answer: string, now: number, previous?: StudyRecord): StudyRecord {
  const reason = previous?.reason
  if (!isCorrect(question, answer)) return { answer, dueAt: now, stage: -1, reason }
  if (previous?.dueAt == null) return { answer, dueAt: null, stage: reviewIntervals.length, reason }
  if (previous.dueAt > now) return { ...previous, answer }
  const stage = previous.stage + 1
  const delay = reviewIntervals.at(stage)
  return { answer, stage, dueAt: delay === undefined ? null : now + delay * day, reason }
}

function readObject(storage: ReadableStorage, key: string): Record<string, unknown> {
  try {
    const value: unknown = JSON.parse(storage.getItem(key) ?? 'null')
    return value && typeof value === 'object' && !Array.isArray(value) ? value as Record<string, unknown> : {}
  } catch {
    return {}
  }
}

export function readProgress(storage: ReadableStorage, questions: readonly Question[]): StudyProgress {
  const legacy = new Map<ChapterId, Record<string, unknown>>()
  const progress: StudyProgress = {}
  for (const question of questions) {
    const { answer, stage, dueAt, reason } = readObject(storage, recordKey(question.id))
    if (isValidSubmission(question, answer) && typeof stage === 'number' && Number.isInteger(stage) &&
      stage >= -1 && stage <= reviewIntervals.length &&
      (dueAt === null || (typeof dueAt === 'number' && Number.isFinite(dueAt)))) {
      progress[question.id] = { answer, stage, dueAt, reason: mistakeReasons.find((value) => value === reason) }
      continue
    }
    if (!legacy.has(question.chapterId)) legacy.set(question.chapterId, readObject(storage, answerKey(question.chapterId)))
    const legacyAnswer = legacy.get(question.chapterId)?.[question.id]
    if (question.type === 'single-choice' && isValidSubmission(question, legacyAnswer)) {
      progress[question.id] = newRecord(question, legacyAnswer, 0)
    }
  }
  return progress
}

export function studyQueue(questions: readonly Question[], progress: StudyProgress, now: number) {
  const wrong = questions.filter((question) => {
    const record = progress[question.id]
    return record && !isCorrect(question, record.answer)
  })
  const due = questions.filter(({ id }) => {
    const dueAt = progress[id]?.dueAt
    return dueAt != null && dueAt <= now
  }).sort((first, second) => (progress[first.id]?.dueAt ?? 0) - (progress[second.id]?.dueAt ?? 0))
  const upcoming = questions.flatMap(({ id }) => {
    const dueAt = progress[id]?.dueAt
    return dueAt != null && dueAt > now ? [dueAt] : []
  })
  return { wrong, due, nextDue: upcoming.length ? Math.min(...upcoming) : null }
}
