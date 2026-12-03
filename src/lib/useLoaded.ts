import { useEffect, useState } from 'react'

const done = new WeakMap<() => Promise<unknown>, unknown>()

/**
 * Run a loader (e.g. a course's quizzes) and return its value, or undefined
 * while it loads. Results are remembered per loader, so revisits are instant.
 */
export function useLoaded<T>(load: () => Promise<T>): { value: T | undefined; failed: boolean } {
  const [value, setValue] = useState<T | undefined>(() => done.get(load) as T | undefined)
  const [failed, setFailed] = useState(false)
  useEffect(() => {
    if (done.has(load)) {
      setValue(done.get(load) as T)
      return
    }
    let live = true
    load()
      .then((v) => {
        done.set(load, v)
        if (live) setValue(v)
      })
      .catch(() => live && setFailed(true))
    return () => {
      live = false
    }
  }, [load])
  return { value, failed }
}
