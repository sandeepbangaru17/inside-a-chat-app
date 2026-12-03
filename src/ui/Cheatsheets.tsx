import { useEffect } from 'react'
import type { Cheatsheet } from '../courses/kit'
import { useLinks, usePack } from '../lib/course'
import { useLoaded } from '../lib/useLoaded'
import { BadgeChip } from './StepPanel'

/** Print a single card: mark it, print, then clear the mark. */
function printCard(id: string) {
  document.body.dataset.print = id
  window.print()
}

export function Cheatsheets() {
  useEffect(() => {
    const clear = () => delete document.body.dataset.print
    window.addEventListener('afterprint', clear)
    return () => window.removeEventListener('afterprint', clear)
  }, [])

  const { value: cheatsheets, failed } = useLoaded(usePack().cheatsheets)
  if (!cheatsheets) {
    return (
      <main className="page cheatsheets" aria-busy={!failed}>
        <p className="mono practice-meta">{failed ? 'The cheatsheets couldn’t be loaded. Check your connection and reload.' : 'Loading…'}</p>
      </main>
    )
  }
  if (!cheatsheets.length) {
    return (
      <main className="page cheatsheets">
        <span className="eyebrow">Cheatsheets</span>
        <h1 className="page-title">One-page reference cards</h1>
        <p className="lede">The cards for this course are written once its lessons are done.</p>
      </main>
    )
  }

  return (
    <main className="page cheatsheets">
      <span className="eyebrow">Cheatsheets</span>
      <h1 className="page-title">One-page reference cards</h1>
      <p className="lede">The tables you’ll want to come back to. Print one, or print them all.</p>
      <div className="page-actions no-print">
        <button className="btn" onClick={() => window.print()}>Print all cards</button>
      </div>
      <div className="sheet-grid">
        {cheatsheets.map((c) => (
          <Card key={c.id} sheet={c} />
        ))}
      </div>
    </main>
  )
}

function Card({ sheet }: { sheet: Cheatsheet }) {
  const to = useLinks()
  const { findLesson } = usePack()
  return (
    <section className="sheet" id={`sheet-${sheet.id}`} data-sheet={sheet.id} aria-labelledby={`sheet-${sheet.id}-title`}>
      <header className="sheet-head">
        <h2 id={`sheet-${sheet.id}-title`}>{sheet.title}</h2>
        <BadgeChip badge={sheet.badge} />
      </header>
      <p className="sheet-intro">{sheet.intro}</p>

      {sheet.table && (
        <div className="step-table-wrap">
          <table className={`step-table sheet-table cols-${sheet.table.head.length}`}>
            <colgroup>
              {sheet.table.head.map((h, i) => (
                <col key={h} className={i === 0 ? 'first' : undefined} />
              ))}
            </colgroup>
            <thead>
              <tr>{sheet.table.head.map((h) => <th key={h} scope="col">{h}</th>)}</tr>
            </thead>
            <tbody>
              {sheet.table.rows.map((row) => (
                <tr key={row[0]}>
                  {row.map((cell, i) => (i === 0 ? <th key={i} scope="row">{cell}</th> : <td key={i}>{cell}</td>))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {sheet.terms && (
        <dl className="terms">
          {sheet.terms.map((t) => (
            <div key={t.term}>
              <dt>{t.term}</dt>
              <dd>{t.meaning}</dd>
            </div>
          ))}
        </dl>
      )}

      <footer className="sheet-foot">
        <span className="mono">
          {sheet.verified ? `Last verified ${sheet.verified}` : 'Not yet re-verified against official sources'}
        </span>
        <span className="sheet-links no-print">
          {sheet.lessons.slice(0, 4).map((id) => (
            <a key={id} href={to.lesson(id)} title={findLesson(id)?.entry.title}>
              {id}
            </a>
          ))}
          <button className="link-btn" onClick={() => printCard(sheet.id)}>Print</button>
        </span>
      </footer>
    </section>
  )
}
