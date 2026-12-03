import { useEffect, useState } from 'react'

/**
 * Hash routing so deep links survive a refresh on GitHub Pages.
 * Routes: "#/" (home), "#/lesson/1.1", "#/lesson/1.1/4" (step 4),
 * "#/whatif", "#/practice", "#/practice/05", "#/cheatsheets", "#/sources".
 */
export type Section = 'learn' | 'whatif' | 'practice' | 'cheatsheets' | 'sources'
export type Route =
  | { name: 'home' }
  /** `visit` counts navigations, so a link to the lesson you're on still jumps to its step. */
  | { name: 'lesson'; id: string; step: number; visit?: number }
  | { name: 'whatif' }
  | { name: 'practice'; module?: string }
  | { name: 'cheatsheets' }
  | { name: 'sources' }

function parse(hash: string): Route {
  const lesson = hash.match(/^#\/lesson\/(\d+\.\d+)(?:\/(\d+))?/)
  if (lesson) return { name: 'lesson', id: lesson[1], step: lesson[2] ? Number(lesson[2]) - 1 : 0 }
  if (hash.startsWith('#/whatif')) return { name: 'whatif' }
  const practice = hash.match(/^#\/practice(?:\/(\d{2}))?/)
  if (practice) return { name: 'practice', module: practice[1] }
  if (hash.startsWith('#/cheatsheets')) return { name: 'cheatsheets' }
  if (hash.startsWith('#/sources')) return { name: 'sources' }
  return { name: 'home' }
}

export function useHashRoute(): Route {
  const [route, setRoute] = useState(() => parse(window.location.hash))
  useEffect(() => {
    let visit = 0
    const onChange = () => {
      const r = parse(window.location.hash)
      // Stepping through a lesson rewrites the address with replaceState (no hashchange),
      // so a hashchange back to the same step number is still a real jump.
      setRoute(r.name === 'lesson' ? { ...r, visit: ++visit } : r)
    }
    window.addEventListener('hashchange', onChange)
    return () => window.removeEventListener('hashchange', onChange)
  }, [])
  return route
}

export const sectionOf = (r: Route): Section =>
  r.name === 'home' || r.name === 'lesson' ? 'learn' : r.name

export const lessonHref = (id: string) => `#/lesson/${id}`
export const practiceHref = (module?: string) => (module ? `#/practice/${module}` : '#/practice')
