import { useCallback, useState } from 'react'
import type { CourseId } from '../courses'
import { storageKey } from './course'
import { load, save } from './storage'

/** Completed lesson ids, persisted per browser. */
export function useProgress(course: CourseId) {
  const KEY = storageKey(course, 'completed')
  const [done, setDone] = useState<string[]>(() => load<string[]>(KEY, []))
  const complete = useCallback((id: string) => {
    setDone((prev) => {
      if (prev.includes(id)) return prev
      const next = [...prev, id]
      save(KEY, next)
      return next
    })
  }, [])
  return { done: new Set(done), complete }
}
