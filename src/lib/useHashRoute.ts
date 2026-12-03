import { useEffect, useState } from 'react'
import { courses, type CourseId } from '../courses'

/**
 * Hash routing so deep links survive a refresh on GitHub Pages.
 *   "#/"                     platform picker
 *   "#/chat"                 course home
 *   "#/chat/lesson/1.1/4"    lesson 1.1, step 4
 *   "#/chat/whatif", "#/chat/practice", "#/chat/practice/05", "#/chat/cheatsheets", "#/chat/sources"
 * Links from before there were several courses ("#/lesson/1.1", "#/whatif"…) open the chat course.
 */
export type Section = 'learn' | 'whatif' | 'practice' | 'cheatsheets' | 'sources'
export type Page =
  | { name: 'home' }
  /** `visit` counts navigations, so a link to the lesson you're on still jumps to its step. */
  | { name: 'lesson'; id: string; step: number; visit?: number }
  | { name: 'whatif' }
  | { name: 'practice'; module?: string }
  | { name: 'cheatsheets' }
  | { name: 'sources' }
export type Route = { name: 'picker' } | (Page & { course: CourseId })

function parsePage(path: string): Page {
  const lesson = path.match(/^\/lesson\/(\d+\.\d+)(?:\/(\d+))?/)
  if (lesson) return { name: 'lesson', id: lesson[1], step: lesson[2] ? Number(lesson[2]) - 1 : 0 }
  if (path.startsWith('/whatif')) return { name: 'whatif' }
  const practice = path.match(/^\/practice(?:\/(\d{2}))?/)
  if (practice) return { name: 'practice', module: practice[1] }
  if (path.startsWith('/cheatsheets')) return { name: 'cheatsheets' }
  if (path.startsWith('/sources')) return { name: 'sources' }
  return { name: 'home' }
}

const legacy = /^\/(lesson|whatif|practice|cheatsheets|sources)\b/

/** Parse a hash; `canonical` is set when the address should be rewritten (old-style link). */
export function parse(hash: string): { route: Route; canonical?: string } {
  const path = hash.replace(/^#/, '') || '/'
  const m = path.match(/^\/([a-z]+)(\/.*)?$/)
  const course = courses.find((c) => c.id === m?.[1])
  if (course) return { route: { ...parsePage(m?.[2] ?? ''), course: course.id } }
  if (legacy.test(path)) return { route: { ...parsePage(path), course: 'chat' }, canonical: `#/chat${path}` }
  return { route: { name: 'picker' } }
}

export function useHashRoute(): Route {
  const [route, setRoute] = useState<Route>(() => {
    const { route, canonical } = parse(window.location.hash)
    if (canonical) history.replaceState(null, '', canonical)
    return route
  })
  useEffect(() => {
    let visit = 0
    const onChange = () => {
      const { route: r, canonical } = parse(window.location.hash)
      if (canonical) history.replaceState(null, '', canonical)
      // Stepping through a lesson rewrites the address with replaceState (no hashchange),
      // so a hashchange back to the same step number is still a real jump.
      setRoute(r.name === 'lesson' ? { ...r, visit: ++visit } : r)
    }
    window.addEventListener('hashchange', onChange)
    return () => window.removeEventListener('hashchange', onChange)
  }, [])
  return route
}

export const sectionOf = (r: Route): Section | null =>
  r.name === 'picker' ? null : r.name === 'home' || r.name === 'lesson' ? 'learn' : r.name

/** Link inside a course: href('chat', '/lesson/1.1') → "#/chat/lesson/1.1". */
export const href = (course: CourseId, path = '') => `#/${course}${path}`
