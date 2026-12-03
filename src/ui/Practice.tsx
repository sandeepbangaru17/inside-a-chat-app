import { useCallback, useEffect, useMemo, useState } from 'react'
import type { Question } from '../courses/kit'
import { load, save } from '../lib/storage'
import { storageKey, useCourse, useLinks, usePack } from '../lib/course'
import { useLoaded } from '../lib/useLoaded'
import { IconCheck } from './icons'

type Scores = Record<string, number>

/** Best score per module, persisted per browser. */
function useScores() {
  const KEY = storageKey(useCourse().id, 'quiz')
  const [scores, setScores] = useState<Scores>(() => load<Scores>(KEY, {}))
  const record = useCallback((id: string, score: number) => {
    setScores((prev) => {
      if ((prev[id] ?? -1) >= score) return prev
      const next = { ...prev, [id]: score }
      save(KEY, next)
      return next
    })
  }, [KEY])
  return { scores, record }
}

export function Practice({ module }: { module?: string }) {
  const { scores, record } = useScores()
  const to = useLinks()
  const { modules } = usePack()
  const { value: quizzes, failed } = useLoaded(usePack().quizzes)
  if (!quizzes) {
    return (
      <main className="page practice" aria-busy={!failed}>
        <p className="mono practice-meta">{failed ? 'The quizzes couldn’t be loaded. Check your connection and reload.' : 'Loading…'}</p>
      </main>
    )
  }
  const m = module ? modules.find((x) => x.id === module) : undefined
  if (m && quizzes[m.id]) return <Quiz key={m.id} moduleId={m.id} title={m.title} questions={quizzes[m.id]} onFinish={record} />

  const ready = modules.filter((mod) => quizzes[mod.id]).length
  const taken = Object.keys(scores).length
  return (
    <main className="page practice">
      <span className="eyebrow">Practice</span>
      <h1 className="page-title">Check what stuck</h1>
      <p className="lede">Five questions per module. Each answer explains why, and links back to the lesson.</p>
      <p className="mono practice-meta">{taken} of {ready} quizzes taken</p>
      <ul className="quiz-list">
        {modules.map((mod) => {
          const best = scores[mod.id]
          const total = quizzes[mod.id]?.length ?? 0
          if (!total) {
            return (
              <li key={mod.id}>
                <span className="quiz-row soon">
                  <span className="module-num mono">{mod.id}</span>
                  <span className="quiz-row-title">{mod.title}</span>
                  <span className="quiz-best mono">coming soon</span>
                </span>
              </li>
            )
          }
          return (
            <li key={mod.id}>
              <a className="quiz-row" href={to.practice(mod.id)}>
                <span className="module-num mono">{mod.id}</span>
                <span className="quiz-row-title">{mod.title}</span>
                <span className={`quiz-best mono ${best === total ? 'perfect' : ''}`}>
                  {best === undefined ? `${total} questions` : (
                    <>
                      {best === total && <IconCheck width={13} height={13} />} best {best}/{total}
                    </>
                  )}
                </span>
              </a>
            </li>
          )
        })}
      </ul>
    </main>
  )
}

/** Fisher-Yates shuffle into a new array. */
function shuffle<T>(items: T[]): T[] {
  const a = [...items]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

/** New question order and option order for each attempt; the answer index follows its option. */
function shuffled(questions: Question[]): Question[] {
  return shuffle(questions).map((q) => {
    const order = shuffle(q.options.map((_, i) => i))
    return { ...q, options: order.map((i) => q.options[i]), answer: order.indexOf(q.answer) }
  })
}

function Quiz({ moduleId, title, questions: source, onFinish }: { moduleId: string; title: string; questions: Question[]; onFinish: (id: string, score: number) => void }) {
  const to = useLinks()
  const { modules, findLesson } = usePack()
  const [attempt, setAttempt] = useState(0)
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const questions = useMemo(() => shuffled(source), [source, attempt])
  const [picked, setPicked] = useState<(number | null)[]>(() => questions.map(() => null))
  const answered = picked.filter((p) => p !== null).length
  const score = picked.filter((p, i) => p === questions[i].answer).length
  const finished = answered === questions.length

  const choose = (qi: number, oi: number) =>
    setPicked((prev) => (prev[qi] !== null ? prev : prev.map((p, i) => (i === qi ? oi : p))))

  useEffect(() => {
    if (finished) onFinish(moduleId, score)
  }, [finished, moduleId, score, onFinish])

  const idx = modules.findIndex((m) => m.id === moduleId)
  const nextModule = modules[idx + 1]

  return (
    <main className="page practice">
      <a className="crumb" href={to.practice()}>← All quizzes</a>
      <span className="eyebrow" style={{ display: 'block', marginTop: 14 }}>Module {moduleId} quiz</span>
      <h1 className="page-title">{title}</h1>
      <p className="mono practice-meta" aria-live="polite">{answered}/{questions.length} answered · {score} correct</p>

      <ol className="quiz">
        {questions.map((q, qi) => {
          const p = picked[qi]
          const lesson = findLesson(q.lesson)?.entry
          return (
            <li key={`${attempt}-${qi}`} className="quiz-q">
              <p className="quiz-prompt">{q.q}</p>
              <div className="quiz-options" role="group" aria-label={`Question ${qi + 1}`}>
                {q.options.map((o, oi) => {
                  const state = p === null ? '' : oi === q.answer ? 'correct' : oi === p ? 'wrong' : 'dim'
                  return (
                    <button key={oi} className={`quiz-opt ${state}`} disabled={p !== null} onClick={() => choose(qi, oi)}>
                      <span className="quiz-letter mono">{String.fromCharCode(65 + oi)}</span>
                      <span>{o}</span>
                    </button>
                  )
                })}
              </div>
              {p !== null && (
                <div className={`quiz-why ${p === q.answer ? 'ok' : 'no'}`}>
                  <strong>{p === q.answer ? 'Correct.' : 'Not quite.'}</strong> {q.why}{' '}
                  {lesson && <a href={to.lesson(q.lesson)}>Lesson {q.lesson}: {lesson.title}</a>}
                </div>
              )}
            </li>
          )
        })}
      </ol>

      {finished && (
        <section className="quiz-result">
          <h2>{score}/{questions.length} {score === questions.length ? '— perfect' : ''}</h2>
          <div className="page-actions">
            <button className="btn" onClick={() => { setAttempt((n) => n + 1); setPicked(questions.map(() => null)); window.scrollTo(0, 0) }}>Try again</button>
            {nextModule ? (
              <a className="btn primary" href={to.practice(nextModule.id)}>Next: {nextModule.title}</a>
            ) : (
              <a className="btn primary" href={to.practice()}>All quizzes</a>
            )}
          </div>
        </section>
      )}
    </main>
  )
}
