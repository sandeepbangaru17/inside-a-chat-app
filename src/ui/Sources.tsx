import type { Verdict } from '../courses/kit'
import { useCourse, useLinks, usePack } from '../lib/course'
import { BadgeChip } from './StepPanel'

const verdictLabel: Record<Verdict, string> = {
  confirmed: 'confirmed',
  corrected: 'corrected',
  unverified: 'not found',
}

export function Sources() {
  const to = useLinks()
  const course = useCourse()
  const { checks, sources, verifiedOn } = usePack().sources
  const count = (v: Verdict) => checks.filter((c) => c.verdict === v).length
  return (
    <main className="page sources">
      <span className="eyebrow">Sources & accuracy</span>
      <h1 className="page-title">How we know what we say</h1>
      <p className="lede">
        Every step carries a badge. This page lists the official sources behind the specific facts, and the result of
        the last check against them.
      </p>
      <ul className="legend-badges" aria-label="Accuracy badges">
        <li><BadgeChip badge="documented" /> stated by {course.company}</li>
        <li><BadgeChip badge="reported" /> talks, papers, reporting</li>
        <li><BadgeChip badge="model" /> a simplification to teach the idea</li>
      </ul>

      {verifiedOn ? (
        <>
          <p className="mono practice-meta" style={{ marginTop: 24 }}>
            Last checked {verifiedOn} · {checks.length} claims · {count('confirmed')} confirmed · {count('corrected')} corrected
            · {count('unverified')} not found
          </p>

          <h2 className="wi-h">Checked claims</h2>
          <div className="step-table-wrap">
            <table className="step-table sources-table">
              <thead>
                <tr>
                  <th scope="col">Claim</th>
                  <th scope="col">Result</th>
                  <th scope="col">Source says</th>
                  <th scope="col">Lessons</th>
                </tr>
              </thead>
              <tbody>
                {checks.map((c) => {
                  const src = sources.find((s) => s.id === c.source)
                  return (
                    <tr key={c.claim}>
                      <th scope="row">{c.claim}</th>
                      <td><span className={`copy-pill verdict-${c.verdict}`}>{verdictLabel[c.verdict]}</span></td>
                      <td>
                        {c.note}
                        {src && <> (<a href={src.url} target="_blank" rel="noreferrer">{src.title}</a>)</>}
                      </td>
                      <td className="mono">
                        {c.lessons.map((id, i) => (
                          <span key={id}>{i > 0 && ' '}<a href={to.lesson(id)}>{id}</a></span>
                        ))}
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </>
      ) : (
        <p className="mono practice-meta" style={{ marginTop: 24 }}>
          Not checked yet. Every specific fact in this course is checked against the sources below before the course is
          finished, and the results appear here.
        </p>
      )}

      <h2 className="wi-h" style={{ marginTop: 32 }}>Sources</h2>
      <ul className="source-list">
        {sources.map((s) => (
          <li key={s.id}>
            <a href={s.url} target="_blank" rel="noreferrer">{s.title}</a> <span className="mono">{s.publisher}</span>
          </li>
        ))}
      </ul>

      <p className="disclaimer">
        Independent educational project. Not affiliated with or endorsed by {course.owners}. Product limits change; if
        you spot something out of date, the company’s official help pages win.
      </p>
    </main>
  )
}
