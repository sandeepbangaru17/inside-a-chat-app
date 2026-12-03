import { useCallback, useEffect, useState } from 'react'
import { findLesson, loadLesson, nextLesson, peekLesson } from '../courses/chat/curriculum'
import type { Lesson } from '../engine/types'
import { Diagram } from '../engine/Diagram'
import { useLinks } from '../lib/course'
import { IconClock, IconPause, IconPlay, IconReplay } from './icons'
import { StepPanel } from './StepPanel'

interface Props {
  id: string
  /** Zero-based step to open on (from a #/lesson/1.1/4 link). */
  initialStep?: number
  onComplete: (id: string) => void
}

export function LessonView({ id, initialStep = 0, onComplete }: Props) {
  const to = useLinks()
  const found = findLesson(id)
  const [index, setIndex] = useState(() => Math.max(0, Math.min(initialStep, (found?.entry.steps ?? 1) - 1)))
  const [replay, setReplay] = useState(0)
  const [paused, setPaused] = useState(false)
  const [lesson, setLesson] = useState<Lesson | undefined>(() => peekLesson(id))
  const [failed, setFailed] = useState(false)

  // Fetch this lesson's chunk, then warm up the next one so "Next lesson" is instant.
  useEffect(() => {
    let live = true
    if (!found?.entry.authored) return
    loadLesson(id)
      .then((l) => {
        if (!live) return
        if (l) {
          // Menus use curriculum.ts without loading lessons, so it must match each file.
          if (import.meta.env.DEV && found && (l.title !== found.entry.title || l.steps.length !== found.entry.steps)) {
            console.warn(`curriculum.ts is out of step with lesson ${id}: "${found.entry.title}" ${found.entry.steps} steps vs file "${l.title}" ${l.steps.length} steps`)
          }
          setLesson(l)
          setIndex((i) => Math.min(i, l.steps.length - 1))
        } else setFailed(true)
      })
      .catch(() => live && setFailed(true))
    const n = nextLesson(id)
    if (n) loadLesson(n.id).catch(() => {})
    return () => {
      live = false
    }
  }, [id, found?.entry.authored])

  const count = lesson?.steps.length ?? 0
  const isLast = index === count - 1
  const next = nextLesson(id)

  const goNext = useCallback(() => {
    if (!lesson) return
    if (index < count - 1) {
      setIndex(index + 1)
      setPaused(false)
    } else {
      onComplete(lesson.id)
      window.location.hash = next ? to.lesson(next.id) : to.home
    }
  }, [lesson, index, count, next, onComplete, to])

  const goBack = useCallback(() => {
    setIndex((i) => Math.max(0, i - 1))
    setPaused(false)
  }, [])

  // Keep the address bar on the current step, so refresh and shared links land here.
  // replaceState doesn't fire hashchange, so this never re-routes.
  useEffect(() => {
    if (lesson) history.replaceState(null, '', to.lesson(id, index + 1))
  }, [id, index, lesson, to])

  // Keyboard: ← → navigate, R replays, Space pauses.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement
      if (t.closest('input, textarea, select, [contenteditable]') || e.metaKey || e.ctrlKey || e.altKey) return
      if (document.querySelector('[aria-modal="true"]')) return
      if (e.key === 'ArrowRight') goNext()
      else if (e.key === 'ArrowLeft') goBack()
      else if (e.key === 'r' || e.key === 'R') setReplay((n) => n + 1)
      else if (e.key === ' ' && !t.closest('button, a')) {
        e.preventDefault()
        setPaused((p) => !p)
      } else return
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [goNext, goBack])

  if (!found) {
    return (
      <main className="lesson-missing">
        <h1>Lesson not found</h1>
        <a className="btn primary" href={to.home}>Back to the course</a>
      </main>
    )
  }
  if (!found.entry.authored) {
    return (
      <main className="lesson-missing">
        <span className="eyebrow">Lesson {found.entry.id}</span>
        <h1>{found.entry.title}</h1>
        <p>This lesson is planned and coming soon.</p>
        <a className="btn primary" href={to.home}>Back to the course</a>
      </main>
    )
  }
  if (!lesson) {
    return (
      <main className="lesson-missing" aria-busy={!failed}>
        <span className="eyebrow">Lesson {found.entry.id}</span>
        <h1>{found.entry.title}</h1>
        {failed ? (
          <>
            <p>This lesson couldn’t be loaded. Check your connection and try again.</p>
            <button className="btn primary" onClick={() => window.location.reload()}>Reload</button>
          </>
        ) : (
          <p className="mono">Loading…</p>
        )}
      </main>
    )
  }

  const step = lesson.steps[Math.min(index, count - 1)]
  const position = found.module.lessons.findIndex((l) => l.id === id) + 1

  return (
    <div className="lesson">
      <main className="stage">
        <div className="stage-head">
          <div className="crumb mono">
            {found.module.id}. {found.module.title} <span aria-hidden="true">/</span> Lesson {position} of {found.module.lessons.length}
          </div>
          <h1 className="lesson-title">{lesson.title}</h1>
          <div className="lesson-meta mono">
            <span><IconClock width={14} height={14} /> {lesson.minutes} min</span>
            <span>{lesson.level}</span>
            <span>{count} steps</span>
          </div>
        </div>

        <div className="metrics" aria-label="Metrics">
          {lesson.metrics.map((m) => (
            <div key={m} className="metric">
              <span className="metric-label">{m}</span>
              <span className="metric-value">{step.scene.metrics?.[m] ?? '—'}</span>
            </div>
          ))}
        </div>

        <div className="canvas">
          <Diagram lesson={lesson} stepIndex={index} replay={replay} paused={paused} />
          <div className="canvas-controls">
            <button className="icon-btn" onClick={() => setReplay((n) => n + 1)} aria-label="Replay step (R)" title="Replay (R)">
              <IconReplay />
            </button>
            <button className="icon-btn" onClick={() => setPaused((p) => !p)} aria-label={paused ? 'Resume (Space)' : 'Pause (Space)'} title="Pause (Space)">
              {paused ? <IconPlay /> : <IconPause />}
            </button>
          </div>
        </div>

        <ul className="legend" aria-label="Legend">
          <li><i style={{ background: 'var(--flow-request)' }} /> message</li>
          <li><i style={{ background: 'var(--flow-response)' }} /> receipt</li>
          <li><i style={{ background: 'var(--flow-control)' }} /> control</li>
          <li><i style={{ background: 'var(--flow-media)' }} /> media</li>
          <li><i className="cipher-swatch" /> encrypted</li>
        </ul>

        <ol className="timeline" aria-label="Steps">
          {lesson.steps.map((s, i) => (
            <li key={i}>
              <button
                className={`tl-dot ${i === index ? 'current' : ''} ${i < index ? 'past' : ''}`}
                onClick={() => {
                  setIndex(i)
                  setPaused(false)
                }}
                aria-label={`Step ${i + 1}: ${s.title}`}
                aria-current={i === index ? 'step' : undefined}
              >
                {i + 1}
              </button>
            </li>
          ))}
        </ol>
      </main>

      <StepPanel
        lesson={lesson}
        index={index}
        onBack={goBack}
        onNext={goNext}
        nextLabel={isLast ? (next ? `Next lesson →` : 'Finish ✓') : 'Next →'}
      />
    </div>
  )
}
