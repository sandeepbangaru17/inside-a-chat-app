import { lazy, Suspense, useEffect, useState } from 'react'
import { findCourse, type CourseMeta } from './courses'
import type { CoursePack } from './courses/kit'
import { CourseContext, PackContext } from './lib/course'
import { sectionOf, useHashRoute, type Route } from './lib/useHashRoute'
import { useProgress } from './lib/useProgress'
import { useTheme, type Theme } from './lib/useTheme'
import { Header, SectionTabs } from './ui/Header'
import { Home } from './ui/Home'
import { LessonView } from './ui/LessonView'
import { ComingSoon, Picker } from './ui/Picker'
import { Sidebar } from './ui/Sidebar'

// Pages off the main learning path load on demand, keeping the first download small.
const Practice = lazy(() => import('./ui/Practice').then((m) => ({ default: m.Practice })))
const Cheatsheets = lazy(() => import('./ui/Cheatsheets').then((m) => ({ default: m.Cheatsheets })))
const Sources = lazy(() => import('./ui/Sources').then((m) => ({ default: m.Sources })))
const SearchDialog = lazy(() => import('./ui/SearchDialog').then((m) => ({ default: m.SearchDialog })))

function Loading() {
  return <main className="page" aria-busy="true"><p className="mono practice-meta">Loading…</p></main>
}

/** Loaded course packs, so switching back to a course is instant. */
const packs = new Map<string, CoursePack>()

/** Load the current course's content (lessons list, quizzes, sources…). */
function usePackFor(course: CourseMeta) {
  const [pack, setPack] = useState<CoursePack | undefined>(() => packs.get(course.id))
  const [failed, setFailed] = useState(false)
  useEffect(() => {
    if (pack || !course.loadPack) return
    let live = true
    course
      .loadPack()
      .then((p) => {
        packs.set(course.id, p)
        if (live) setPack(p)
      })
      .catch(() => live && setFailed(true))
    return () => {
      live = false
    }
  }, [course, pack])
  return { pack, failed }
}

/** A section the course doesn't have yet (e.g. its What if? playground). */
function SectionSoon({ title }: { title: string }) {
  return (
    <main className="page">
      <span className="eyebrow">Coming soon</span>
      <h1 className="page-title">{title}</h1>
      <p className="lede">This part of the course is built after its lessons.</p>
    </main>
  )
}

export default function App() {
  const route = useHashRoute()
  const { theme, toggle } = useTheme()
  const course = route.name === 'picker' ? undefined : findCourse(route.course)

  // Each course wears its own colours; the picker uses the neutral palette.
  useEffect(() => {
    const root = document.documentElement
    if (course) root.dataset.course = course.id
    else delete root.dataset.course
    document.title = course ? course.name : 'Inside the Apps'
  }, [course])

  const routeKey =
    route.name === 'picker'
      ? 'picker'
      : `${route.course}/${route.name === 'lesson' ? route.id : route.name === 'practice' ? `practice/${route.module ?? ''}` : route.name}`
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [routeKey])

  if (!course || route.name === 'picker') {
    return (
      <div className="app">
        <Header section={null} theme={theme} onToggleTheme={toggle} />
        <div className="body solo"><Picker /></div>
      </div>
    )
  }
  return (
    <CourseContext.Provider value={course}>
      {/* Keyed by course so progress, menus and search start fresh when you switch app. */}
      <CourseShell key={course.id} course={course} route={route} theme={theme} onToggleTheme={toggle} routeKey={routeKey} />
    </CourseContext.Provider>
  )
}

interface ShellProps {
  course: CourseMeta
  route: Exclude<Route, { name: 'picker' }>
  theme: Theme
  onToggleTheme: () => void
  routeKey: string
}

function CourseShell({ course, route, theme, onToggleTheme, routeKey }: ShellProps) {
  const section = sectionOf(route)
  const { pack, failed } = usePackFor(course)
  const { done, complete } = useProgress(course.id)
  const [menuOpen, setMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)

  // Ctrl/Cmd K anywhere, or "/" when not typing, opens search.
  useEffect(() => {
    if (!course.available) return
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
  }, [course.available])

  useEffect(() => {
    setMenuOpen(false)
  }, [routeKey])

  if (!course.available || !pack) {
    return (
      <div className="app">
        <Header course={course} section={null} theme={theme} onToggleTheme={onToggleTheme} />
        <div className="body solo">
          {!course.available ? (
            <ComingSoon course={course} />
          ) : failed ? (
            <main className="page">
              <p className="lede">This course couldn’t be loaded. Check your connection and try again.</p>
              <button className="btn primary" onClick={() => window.location.reload()}>Reload</button>
            </main>
          ) : (
            <Loading />
          )}
        </div>
      </div>
    )
  }
  const WhatIf = pack.WhatIf

  let page
  switch (route.name) {
    case 'lesson':
      page = <LessonView key={`${route.id}/${route.step}/${route.visit ?? 0}`} id={route.id} initialStep={route.step} onComplete={complete} />
      break
    case 'whatif':
      page = WhatIf ? <WhatIf /> : <SectionSoon title="What if?" />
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
    <PackContext.Provider value={pack}>
    <div className="app">
      <Header
        course={course}
        section={section}
        theme={theme}
        onToggleTheme={onToggleTheme}
        onMenu={section === 'learn' ? () => setMenuOpen(true) : undefined}
        onSearch={() => setSearchOpen(true)}
      />
      <SectionTabs course={course} section={section} className="tabs-mobile" />
      {section === 'learn' ? (
        <div className="body">
          <Sidebar currentId={route.name === 'lesson' ? route.id : undefined} done={done} open={menuOpen} onClose={() => setMenuOpen(false)} />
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
    </PackContext.Provider>
  )
}
