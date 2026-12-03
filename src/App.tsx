import { useEffect, useState } from 'react'
import { sectionOf, useHashRoute } from './lib/useHashRoute'
import { useProgress } from './lib/useProgress'
import { useTheme } from './lib/useTheme'
import { Header, SectionTabs } from './ui/Header'
import { Cheatsheets } from './ui/Cheatsheets'
import { Home } from './ui/Home'
import { LessonView } from './ui/LessonView'
import { Practice } from './ui/Practice'
import { SearchDialog } from './ui/SearchDialog'
import { Sidebar } from './ui/Sidebar'

function Placeholder({ title }: { title: string }) {
  return (
    <main className="page">
      <h1 className="page-title">{title}</h1>
      <p className="lede">Coming soon.</p>
    </main>
  )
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
      page = <LessonView key={route.id} id={route.id} initialStep={route.step} onComplete={complete} />
      break
    case 'whatif':
      page = <Placeholder title="What if?" />
      break
    case 'practice':
      page = <Practice module={route.module} />
      break
    case 'cheatsheets':
      page = <Cheatsheets />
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
        <div className="body solo">{page}</div>
      )}
      {searchOpen && <SearchDialog onClose={() => setSearchOpen(false)} />}
    </div>
  )
}
