import { useEffect, useState } from 'react'
import { modules, totalLessons } from '../courses/chat/curriculum'
import { useLinks } from '../lib/course'
import { IconCheck, IconChevron, IconClose } from './icons'

interface Props {
  currentId?: string
  done: Set<string>
  open: boolean
  onClose: () => void
}

export function Sidebar({ currentId, done, open, onClose }: Props) {
  const to = useLinks()
  const currentModule = modules.find((m) => m.lessons.some((l) => l.id === currentId))?.id ?? '01'
  const [expanded, setExpanded] = useState<Set<string>>(() => new Set([currentModule]))

  // Keep the module of the current lesson open when navigating.
  useEffect(() => {
    setExpanded((prev) => (prev.has(currentModule) ? prev : new Set(prev).add(currentModule)))
  }, [currentModule])

  // Esc closes the slide-out menu on small screens.
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onClose])

  const toggle = (id: string) =>
    setExpanded((prev) => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })

  const pct = Math.round((done.size / totalLessons) * 100)

  return (
    <>
      <div className={`scrim ${open ? 'show' : ''}`} onClick={onClose} aria-hidden="true" />
      <aside className={`sidebar ${open ? 'open' : ''}`} aria-label="Course">
        <div className="sidebar-head">
          <span className="eyebrow">Course</span>
          <button className="icon-btn close-btn" onClick={onClose} aria-label="Close course menu">
            <IconClose />
          </button>
        </div>
        <nav className="tree">
          {modules.map((m) => {
            const isOpen = expanded.has(m.id)
            const count = m.lessons.filter((l) => done.has(l.id)).length
            return (
              <div key={m.id} className="tree-module">
                <button className="tree-module-btn" onClick={() => toggle(m.id)} aria-expanded={isOpen}>
                  <IconChevron className={`chev ${isOpen ? 'open' : ''}`} width={14} height={14} />
                  <span className="tree-num">{m.id}</span>
                  <span className="tree-title">{m.title}</span>
                  <span className="tree-count">
                    {count}/{m.lessons.length}
                  </span>
                </button>
                {isOpen && (
                  <ul className="tree-lessons">
                    {m.lessons.map((l) => {
                      const isCurrent = l.id === currentId
                      const isDone = done.has(l.id)
                      return (
                        <li key={l.id}>
                          {l.authored ? (
                            <a
                              href={to.lesson(l.id)}
                              className={`tree-lesson ${isCurrent ? 'current' : ''}`}
                              aria-current={isCurrent ? 'page' : undefined}
                              onClick={onClose}
                            >
                              <span className={`dot ${isDone ? 'done' : ''}`}>{isDone && <IconCheck width={10} height={10} />}</span>
                              <span>{l.title}</span>
                            </a>
                          ) : (
                            <span className="tree-lesson soon" title="Coming soon">
                              <span className="dot" />
                              <span>{l.title}</span>
                            </span>
                          )}
                        </li>
                      )
                    })}
                  </ul>
                )}
              </div>
            )
          })}
        </nav>
        <div className="sidebar-foot">
          <div className="progress-label mono">
            <span>Progress</span>
            <span>
              {done.size} / {totalLessons}
            </span>
          </div>
          <div className="progress-bar" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100} aria-label="Course progress">
            <span style={{ width: `${pct}%` }} />
          </div>
        </div>
      </aside>
    </>
  )
}
