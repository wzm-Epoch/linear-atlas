import type { Question } from './question-types.ts'

function readRational(input: string): [bigint, bigint] | undefined {
  const value = input.trim().replace(/[−－]/g, '-').replace(/／/g, '/')
  if (value.length > 80) return undefined
  const fraction = /^([+-]?\d+)\s*\/\s*([+-]?\d+)$/.exec(value)
  if (fraction) {
    const denominator = BigInt(fraction[2])
    return denominator === 0n ? undefined : [BigInt(fraction[1]), denominator]
  }
  const decimal = /^([+-]?)(\d*)(?:\.(\d+))?$/.exec(value)
  if (!decimal || !(decimal[2] || decimal[3])) return undefined
  const decimals = decimal[3] ?? ''
  const numerator = BigInt(decimal[2] + decimals)
  return [decimal[1] === '-' ? -numerator : numerator, 10n ** BigInt(decimals.length)]
}

export function isValidSubmission(question: Question, answer: unknown): answer is string {
  if (typeof answer !== 'string') return false
  if (question.type === 'written') return answer === 'correct' || answer === 'retry'
  if (question.type === 'numeric-fill') return readRational(answer) !== undefined
  return question.options.some(({ id }) => id === answer)
}

export function isCorrect(question: Question, answer?: string) {
  if (answer === undefined) return false
  if (question.type === 'written') return answer === 'correct'
  if (question.type === 'single-choice') return answer === question.answer
  const expected = readRational(question.answer)
  const submitted = readRational(answer)
  return Boolean(expected && submitted && expected[0] * submitted[1] === submitted[0] * expected[1])
}
