import type { ChapterId } from './curriculum.ts'

export type QuestionSource =
  | { kind: 'original'; author: string; provenance: string }
  | { kind: 'adapted'; parentRef: string; changes: string; presentationRights: string }
  | {
      kind: 'past-exam'; year: number; subject: 'math-1'; questionNumber: string
      edition: string; url: string; locator: string; reviewedBy: string
      checkedOn: string; presentationRights: string; sourceStatus: 'verified'
    }

type QuestionContent = {
  id: string
  subject: 'math-1'
  chapterId: ChapterId
  topicIds: readonly string[]
  difficulty: 'basic' | 'comprehensive'
  skills: readonly string[]
  prompt: string
  expression: string
  solution: readonly string[]
  solutionExpression?: string
  source: QuestionSource
  review: { role: string; checkedOn: string; method: string }
}

export type ChoiceQuestion = QuestionContent & {
  type: 'single-choice'
  options: readonly { id: string; label: string }[]
  answer: string
}

export type Question = ChoiceQuestion | (QuestionContent & {
  type: 'numeric-fill'
  answer: string
}) | (QuestionContent & {
  type: 'written'
  parts: readonly string[]
  referenceAnswer: string
})

export type PastExamQuestion = ChoiceQuestion & {
  source: Extract<QuestionSource, { kind: 'past-exam' }>
}

export const questionTypeLabels: Record<Question['type'], string> = {
  'single-choice': '单选题',
  'numeric-fill': '填空题',
  written: '解答题',
}

export const sourceLabels: Record<QuestionSource['kind'], string> = {
  original: '原创题',
  adapted: '改编题',
  'past-exam': '真题改写',
}
