import { createContext, useContext, useMemo } from 'react'
import { courses, type CourseId, type CourseMeta } from '../courses'
import type { CoursePack } from '../courses/kit'
import { href } from './useHashRoute'

/** The course being viewed; shared pages read it to build links and storage keys. */
export const CourseContext = createContext<CourseMeta>(courses[0])

export const useCourse = () => useContext(CourseContext)

/** The loaded content of the current course. Only used inside a course that has loaded. */
export const PackContext = createContext<CoursePack | null>(null)

export function usePack(): CoursePack {
  const pack = useContext(PackContext)
  if (!pack) throw new Error('usePack outside a loaded course')
  return pack
}

/** Links within the current course. */
export function useLinks() {
  const { id } = useCourse()
  return useMemo(
    () => ({
      home: href(id),
      page: (path: string) => href(id, path),
      lesson: (lessonId: string, step?: number) => href(id, `/lesson/${lessonId}${step ? `/${step}` : ''}`),
      practice: (module?: string) => href(id, module ? `/practice/${module}` : '/practice'),
    }),
    [id],
  )
}

/**
 * localStorage key for one course. The chat course keeps the keys it had before
 * there were several courses, so existing progress carries over.
 */
export const storageKey = (course: CourseId, name: string) => (course === 'chat' ? `iaca.${name}.v1` : `iaca.${course}.${name}.v1`)
