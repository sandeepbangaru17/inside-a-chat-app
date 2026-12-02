import { useCallback, useState } from 'react'
import { load, save } from './storage'

const KEY = 'iaca.completed.v1'

/** Completed lesson ids, persisted per browser. */
export function useProgress() {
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
