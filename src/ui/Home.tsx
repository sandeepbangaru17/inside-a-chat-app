import { modules, totalLessons } from '../courses/chat/curriculum'
import { useLinks } from '../lib/course'
import { IconCheck } from './icons'

export function Home({ done }: { done: Set<string> }) {
  const to = useLinks()
  const firstOpen = modules.flatMap((m) => m.lessons).find((l) => l.authored && !done.has(l.id))
  const start = firstOpen ?? modules[0].lessons[0]

  return (
    <main className="home">
      <section className="hero">
        <span className="eyebrow">An interactive system design course</span>
        <h1>How a chat app works, step by step.</h1>
        <p className="lede">
          Follow a message from one phone to another. See where it is stored, who can read it, and what really happens
          when you delete it.
        </p>
        <div className="hero-actions">
          <a className="btn primary" href={to.lesson(start.id)}>
            {!firstOpen ? 'Review' : done.size ? 'Continue' : 'Start'}: {start.id} {start.title}
          </a>
          <span className="mono hero-meta">
            12 modules · {totalLessons} lessons · {done.size} completed
          </span>
        </div>
        <ul className="legend-badges" aria-label="Accuracy badges">
          <li><span className="badge documented">Documented</span> stated by WhatsApp</li>
          <li><span className="badge reported">Widely reported</span> talks, papers, reporting</li>
          <li><span className="badge model">Model</span> a simplification to teach the idea</li>
        </ul>
      </section>

      <section className="module-grid" aria-label="Modules">
        {modules.map((m) => {
          const ready = m.lessons.filter((l) => l.authored)
          const finished = m.lessons.filter((l) => done.has(l.id)).length
          const first = ready[0]
          const card = (
            <>
              <div className="module-card-top">
                <span className="module-num mono">{m.id}</span>
                {finished === m.lessons.length && finished > 0 ? (
                  <span className="module-done"><IconCheck width={14} height={14} /> Done</span>
                ) : finished > 0 ? (
                  <span className="module-status mono">{finished}/{m.lessons.length} done</span>
                ) : ready.length ? (
                  <span className="module-status mono">{m.lessons.length} {m.lessons.length === 1 ? 'lesson' : 'lessons'}</span>
                ) : (
                  <span className="module-status mono soon">Coming soon</span>
                )}
              </div>
              <h2>{m.title}</h2>
              <p>{m.lessons.map((l) => l.title).join(' · ')}</p>
            </>
          )
          return first ? (
            <a key={m.id} className="module-card" href={to.lesson(first.id)}>{card}</a>
          ) : (
            <div key={m.id} className="module-card locked">{card}</div>
          )
        })}
      </section>

      <footer className="disclaimer">
        Independent educational project. Not affiliated with or endorsed by WhatsApp or Meta. Internal server details are
        not public, so every step is marked with how we know it. <a href={to.page('/sources')}>Sources & accuracy</a>
      </footer>
    </main>
  )
}
