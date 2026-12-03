import type { Badge, Lesson } from '../engine/types'
import { lessonChecks } from '../courses/kit'
import { useLinks, usePack } from '../lib/course'

const badgeLabel: Record<Badge, string> = {
  documented: 'Documented',
  reported: 'Widely reported',
  model: 'Model',
}
const badgeHint: Record<Badge, string> = {
  documented: 'Stated by the company (privacy policy, help pages, official documents)',
  reported: 'From engineering talks, research papers or reputable reporting',
  model: 'A simplification to teach the idea; real internals are not public',
}

export function BadgeChip({ badge }: { badge: Badge }) {
  return (
    <span className={`badge ${badge}`} title={badgeHint[badge]}>
      {badgeLabel[badge]}
    </span>
  )
}

interface Props {
  lesson: Lesson
  index: number
  onBack: () => void
  onNext: () => void
  nextLabel: string
}

export function StepPanel({ lesson, index, onBack, onNext, nextLabel }: Props) {
  const step = lesson.steps[index]
  const isFirst = index === 0
  return (
    <aside className="panel" aria-label="Step explanation">
      <div className="panel-top">
        <span className="eyebrow">
          Step {index + 1} / {lesson.steps.length}
        </span>
        <BadgeChip badge={step.badge} />
      </div>
      <div className="panel-body" aria-live="polite">
        <h2 className="step-title">{step.title}</h2>
        {step.body.map((p, i) => (
          <p key={i}>{p}</p>
        ))}
        {step.table && (
          <div className="step-table-wrap">
            <table className={`step-table cols-${step.table.head.length}`}>
              <colgroup>
                {step.table.head.map((h, i) => (
                  <col key={h} className={i === 0 ? 'first' : undefined} />
                ))}
              </colgroup>
              <thead>
                <tr>
                  {step.table.head.map((h) => (
                    <th key={h} scope="col">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {step.table.rows.map((row) => (
                  <tr key={row[0]}>
                    {row.map((cell, i) => (i === 0 ? <th key={i} scope="row">{cell}</th> : <td key={i}>{cell}</td>))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        {step.keyIdea && (
          <div className="key-idea">
            <span className="eyebrow">Key idea</span>
            <p>{step.keyIdea}</p>
          </div>
        )}
      </div>
      <div className="panel-nav">
        <button className="btn" onClick={onBack} disabled={isFirst}>
          ← Back
        </button>
        <button className="btn primary" onClick={onNext}>
          {nextLabel}
        </button>
      </div>
      <div className="learn-list">
        <span className="eyebrow">You'll learn</span>
        <ul>
          {lesson.youWillLearn.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <LessonSources id={lesson.id} />
      </div>
    </aside>
  )
}

/** "Facts checked" line with the official sources behind this lesson's specific claims. */
function LessonSources({ id }: { id: string }) {
  const to = useLinks()
  const data = usePack().sources
  const { checks, sources } = lessonChecks(data, id)
  if (!checks.length) return null
  return (
    <div className="lesson-sources">
      <span className="eyebrow">Sources</span>
      <ul>
        {sources.map((s) => (
          <li key={s.id}>
            <a href={s.url} target="_blank" rel="noreferrer">{s.title}</a>
          </li>
        ))}
      </ul>
      <p className="mono">
        {checks.length} {checks.length === 1 ? 'fact' : 'facts'} checked {data.verifiedOn} · <a href={to.page('/sources')}>all sources</a>
      </p>
    </div>
  )
}
