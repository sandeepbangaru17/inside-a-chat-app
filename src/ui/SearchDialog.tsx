import { useEffect, useMemo, useRef, useState } from 'react'
import { search } from '../lib/search'
import { IconSearch } from './icons'

const suggestions = ['delete for everyone', 'blue ticks', 'sender key', 'backup', 'offline', 'linked device']

export function SearchDialog({ onClose }: { onClose: () => void }) {
  const [q, setQ] = useState('')
  const [active, setActive] = useState(0)
  const input = useRef<HTMLInputElement>(null)
  const list = useRef<HTMLUListElement>(null)
  const hits = useMemo(() => search(q), [q])

  useEffect(() => {
    input.current?.focus()
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = prev }
  }, [])
  useEffect(() => setActive(0), [q])
  useEffect(() => {
    list.current?.querySelector<HTMLElement>(`[data-i="${active}"]`)?.scrollIntoView({ block: 'nearest' })
  }, [active])

  const go = (href: string) => {
    window.location.hash = href
    onClose()
  }

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') { e.preventDefault(); onClose() }
    else if (e.key === 'ArrowDown') { e.preventDefault(); setActive((a) => Math.min(a + 1, hits.length - 1)) }
    else if (e.key === 'ArrowUp') { e.preventDefault(); setActive((a) => Math.max(a - 1, 0)) }
    else if (e.key === 'Enter' && hits[active]) { e.preventDefault(); go(hits[active].href) }
  }

  return (
    <div className="search-scrim" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className="search-dialog" role="dialog" aria-modal="true" aria-label="Search the course" onKeyDown={onKey}>
        <div className="search-input">
          <IconSearch />
          <input
            ref={input}
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search the course"
            aria-controls="search-results"
            aria-activedescendant={hits[active] ? `search-hit-${active}` : undefined}
            role="combobox"
            aria-expanded={hits.length > 0}
            aria-autocomplete="list"
          />
          <kbd className="mono">Esc</kbd>
        </div>

        {q.trim() === '' ? (
          <div className="search-empty">
            <span className="mono">Try</span>
            {suggestions.map((s) => (
              <button key={s} className="chip-btn" onClick={() => setQ(s)}>{s}</button>
            ))}
          </div>
        ) : hits.length === 0 ? (
          <p className="search-none">No matches for “{q}”.</p>
        ) : (
          <ul className="search-results" id="search-results" role="listbox" ref={list}>
            {hits.map((h, i) => (
              <li
                key={h.href + h.title}
                id={`search-hit-${i}`}
                data-i={i}
                role="option"
                aria-selected={i === active}
                className={i === active ? 'active' : ''}
                onMouseMove={() => setActive(i)}
                onClick={() => go(h.href)}
              >
                <span className={`search-kind mono ${h.kind}`}>{h.kind}</span>
                <span className="search-title">{h.title}</span>
                <span className="search-where mono">{h.where}</span>
                <span className="search-snippet">{h.snippet}</span>
              </li>
            ))}
          </ul>
        )}
        <div className="search-foot mono">↑↓ to move · Enter to open · Ctrl K or / to search</div>
      </div>
    </div>
  )
}
