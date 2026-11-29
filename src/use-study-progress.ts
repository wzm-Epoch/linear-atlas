import { useEffect, useRef, useState } from 'react'
import { allQuestions } from './chapters/chapters.ts'
import type { Question } from './content/question-types.ts'
import { newRecord, readProgress, recordKey, type MistakeReason, type StudyRecord } from './study-progress.ts'

function readBrowserProgress(questions: readonly Question[] = allQuestions) {
  try {
    return readProgress(window.localStorage, questions)
  } catch {
    return {}
  }
}

export function useStudyProgress() {
  const pending = useRef<Record<string, StudyRecord>>({})
  const [progress, setProgress] = useState(readBrowserProgress)
  const [storageFailed, setStorageFailed] = useState(false)

  useEffect(() => {
    function refresh() {
      setProgress({ ...readBrowserProgress(), ...pending.current })
    }
    function sync(event: StorageEvent) {
      if (event.key === null || event.key.startsWith('linear-algebra:')) refresh()
    }
    function restore(event: PageTransitionEvent) {
      if (event.persisted) refresh()
    }
    window.addEventListener('pageshow', restore)
    window.addEventListener('storage', sync)
    return () => {
      window.removeEventListener('pageshow', restore)
      window.removeEventListener('storage', sync)
    }
  }, [])

  function write(question: Question, record: StudyRecord) {
    pending.current[question.id] = record
    for (const [id, value] of Object.entries(pending.current)) {
      try {
        localStorage.setItem(recordKey(id), JSON.stringify(value))
        delete pending.current[id]
      } catch {
        break
      }
    }
    setStorageFailed(Object.keys(pending.current).length > 0)
    setProgress((current) => ({ ...current, [question.id]: record }))
  }

  function currentRecord(question: Question) {
    return pending.current[question.id] ?? readBrowserProgress([question])[question.id] ?? progress[question.id]
  }

  function submit(question: Question, answer: string) {
    write(question, newRecord(question, answer, Date.now(), currentRecord(question)))
  }

  function setReason(question: Question, reason?: MistakeReason) {
    const record = currentRecord(question)
    if (record) write(question, { ...record, reason })
  }

  return { progress, storageFailed, submit, setReason }
}
