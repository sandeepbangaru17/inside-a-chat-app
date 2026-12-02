import { useEffect, useState } from 'react'

/**
 * Hash routing so deep links survive a refresh on GitHub Pages.
 * Routes: "#/" (home) and "#/lesson/1.1".
 */
export type Route = { name: 'home' } | { name: 'lesson'; id: string }

function parse(hash: string): Route {
  const m = hash.match(/^#\/lesson\/([\d.]+)/)
  return m ? { name: 'lesson', id: m[1] } : { name: 'home' }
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
