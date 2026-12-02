import { useEffect, useState } from 'react'

/**
 * Hash routing so deep links survive a refresh on GitHub Pages.
 * Routes: "#/" (home), "#/lesson/1.1" and "#/lesson/1.1/4" (step 4).
 */
export type Route = { name: 'home' } | { name: 'lesson'; id: string; step: number }

function parse(hash: string): Route {
  const m = hash.match(/^#\/lesson\/(\d+\.\d+)(?:\/(\d+))?/)
  return m ? { name: 'lesson', id: m[1], step: m[2] ? Number(m[2]) - 1 : 0 } : { name: 'home' }
}

export function useHashRoute(): Route {
  const [route, setRoute] = useState(() => parse(window.location.hash))
  useEffect(() => {
    const onChange = () => setRoute(parse(window.location.hash))
    window.addEventListener('hashchange', onChange)
    return () => window.removeEventListener('hashchange', onChange)
  }, [])
  return route
}

export const lessonHref = (id: string) => `#/lesson/${id}`
