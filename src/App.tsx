import { useEffect, useState } from 'react'
import { useHashRoute } from './lib/useHashRoute'
import { useProgress } from './lib/useProgress'
import { useTheme } from './lib/useTheme'
import { Header } from './ui/Header'
import { Home } from './ui/Home'
import { LessonView } from './ui/LessonView'
import { Sidebar } from './ui/Sidebar'

export default function App() {
  const route = useHashRoute()
  const { theme, toggle } = useTheme()
  const { done, complete } = useProgress()
  const [menuOpen, setMenuOpen] = useState(false)

  const currentId = route.name === 'lesson' ? route.id : undefined

  useEffect(() => {
    window.scrollTo(0, 0)
    setMenuOpen(false)
  }, [currentId])

  return (
    <div className="app">
      <Header theme={theme} onToggleTheme={toggle} onMenu={() => setMenuOpen(true)} />
      <div className="body">
        <Sidebar currentId={currentId} done={done} open={menuOpen} onClose={() => setMenuOpen(false)} />
        {route.name === 'lesson' ? <LessonView key={route.id} id={route.id} initialStep={route.step} onComplete={complete} /> : <Home done={done} />}
      </div>
    </div>
  )
}
