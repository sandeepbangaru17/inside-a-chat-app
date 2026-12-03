import { lazy, Suspense, useEffect, useState } from 'react'
import { sectionOf, useHashRoute } from './lib/useHashRoute'
import { useProgress } from './lib/useProgress'
import { useTheme } from './lib/useTheme'
import { Header, SectionTabs } from './ui/Header'
import { Home } from './ui/Home'
import { LessonView } from './ui/LessonView'
import { Sidebar } from './ui/Sidebar'

// Pages off the main learning path load on demand, keeping the first download small.
const WhatIf = lazy(() => import('./ui/WhatIf').then((m) => ({ default: m.WhatIf })))
const Practice = lazy(() => import('./ui/Practice').then((m) => ({ default: m.Practice })))
const Cheatsheets = lazy(() => import('./ui/Cheatsheets').then((m) => ({ default: m.Cheatsheets })))
const Sources = lazy(() => import('./ui/Sources').then((m) => ({ default: m.Sources })))
const SearchDialog = lazy(() => import('./ui/SearchDialog').then((m) => ({ default: m.SearchDialog })))

function Loading() {
  return <main className="page" aria-busy="true"><p className="mono practice-meta">Loading…</p></main>
}

export default function App() {
  const route = useHashRoute()
  const section = sectionOf(route)
  const { theme, toggle } = useTheme()
  const { done, complete } = useProgress()
  const [menuOpen, setMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)

  // Ctrl/Cmd K anywhere, or "/" when not typing, opens search.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement
      const typing = t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.isContentEditable
      if ((e.key === 'k' || e.key === 'K') && (e.ctrlKey || e.metaKey)) {
        e.preventDefault()
        setSearchOpen((o) => !o)
      } else if (e.key === '/' && !typing) {
        e.preventDefault()
        setSearchOpen(true)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const currentId = route.name === 'lesson' ? route.id : undefined
  const routeKey = route.name === 'lesson' ? route.id : route.name === 'practice' ? `practice/${route.module ?? ''}` : route.name

  useEffect(() => {
    window.scrollTo(0, 0)
    setMenuOpen(false)
  }, [routeKey])

  let page
  switch (route.name) {
    case 'lesson':
      page = <LessonView key={`${route.id}/${route.step}/${route.visit ?? 0}`} id={route.id} initialStep={route.step} onComplete={complete} />
      break
    case 'whatif':
      page = <WhatIf />
      break
    case 'practice':
      page = <Practice module={route.module} />
      break
    case 'cheatsheets':
      page = <Cheatsheets />
      break
    case 'sources':
      page = <Sources />
      break
    default:
      page = <Home done={done} />
  }

  return (
    <div className="app">
      <Header section={section} theme={theme} onToggleTheme={toggle} onMenu={() => setMenuOpen(true)} onSearch={() => setSearchOpen(true)} />
      <SectionTabs section={section} className="tabs-mobile" />
      {section === 'learn' ? (
        <div className="body">
          <Sidebar currentId={currentId} done={done} open={menuOpen} onClose={() => setMenuOpen(false)} />
          {page}
        </div>
      ) : (
        <div className="body solo"><Suspense fallback={<Loading />}>{page}</Suspense></div>
      )}
      {searchOpen && (
        <Suspense fallback={null}>
          <SearchDialog onClose={() => setSearchOpen(false)} />
        </Suspense>
      )}
    </div>
  )
}
