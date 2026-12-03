import { cheatsheets } from '../courses/chat/cheatsheets'
import type { Lesson } from '../engine/types'
import { loadAllLessons, modules } from '../courses/chat/curriculum'

/** One searchable thing: a lesson, a step inside it, or a cheatsheet card. */
export interface Doc {
  kind: 'lesson' | 'step' | 'cheatsheet'
  title: string
  /** Breadcrumb shown under the title, e.g. "5.2 Delete for Everyone · step 4". */
  where: string
  body: string
  /** Path inside the course, e.g. "/lesson/5.2/4". */
  href: string
}

let index: Doc[] | null = null
let full = false

/** Load every lesson once so search can cover step text; until then titles are searchable. */
export async function prepareSearch(): Promise<void> {
  if (full) return
  const lessons = await loadAllLessons()
  index = buildIndex(new Map(lessons.map((l) => [l.id, l])))
  full = true
}

function buildIndex(content: Map<string, Lesson>): Doc[] {
  const docs: Doc[] = []
  for (const m of modules) {
    for (const entry of m.lessons) {
      if (!entry.authored) continue
      const l = content.get(entry.id)
      if (!l) {
        docs.push({ kind: 'lesson', title: `${entry.id} ${entry.title}`, where: `Module ${m.id} · ${m.title}`, body: '', href: `/lesson/${entry.id}` })
        continue
      }
      docs.push({
        kind: 'lesson',
        title: `${l.id} ${l.title}`,
        where: `Module ${m.id} · ${m.title}`,
        body: [l.summary, ...l.youWillLearn].join(' '),
        href: `/lesson/${l.id}`,
      })
      l.steps.forEach((s, i) => {
        docs.push({
          kind: 'step',
          title: s.title,
          where: `${l.id} ${l.title} · step ${i + 1}`,
          body: [...s.body, s.keyIdea ?? '', ...(s.table?.rows.flat() ?? [])].join(' '),
          href: `/lesson/${l.id}/${i + 1}`,
        })
      })
    }
  }
  for (const c of cheatsheets) {
    docs.push({
      kind: 'cheatsheet',
      title: c.title,
      where: 'Cheatsheet',
      body: [c.intro, ...(c.table?.rows.flat() ?? []), ...(c.terms?.flatMap((t) => [t.term, t.meaning]) ?? [])].join(' '),
      href: '/cheatsheets',
    })
  }
  return docs
}

const norm = (s: string) => s.toLowerCase().normalize('NFKD').replace(/[̀-ͯ]/g, '').replace(/[’']/g, '')

function countWordStarts(hay: string, t: string): number {
  let n = 0
  for (let i = hay.indexOf(t); i !== -1; i = hay.indexOf(t, i + 1)) {
    if (i === 0 || !/[a-z0-9]/.test(hay[i - 1])) n++
  }
  return n
}

export interface Hit extends Doc {
  score: number
  snippet: string
}

/** Every query word must appear (as a substring); word-start and title matches rank higher. */
export function search(query: string, limit = 20): Hit[] {
  const terms = norm(query).split(/\s+/).filter(Boolean)
  if (!terms.length) return []
  index ??= buildIndex(new Map())
  const hits: Hit[] = []
  for (const d of index) {
    const title = norm(d.title)
    const body = norm(d.body)
    const where = norm(d.where)
    let score = 0
    let ok = true
    for (const t of terms) {
      const inTitle = title.includes(t)
      const inBody = body.includes(t) || where.includes(t)
      if (!inTitle && !inBody) { ok = false; break }
      score += (inTitle ? 6 : 0) + countWordStarts(title, t) * 4 + Math.min(countWordStarts(body, t), 4) + (inBody ? 1 : 0)
    }
    if (!ok) continue
    if (d.kind === 'lesson') score += 3
    if (d.kind === 'cheatsheet') score += 1
    hits.push({ ...d, score, snippet: snippet(d.body, body, terms[0]) })
  }
  return hits.sort((a, b) => b.score - a.score).slice(0, limit)
}

function snippet(raw: string, lower: string, term: string): string {
  const i = lower.indexOf(term)
  if (i < 0) return raw.slice(0, 110)
  let start = Math.max(0, i - 40)
  let end = Math.min(raw.length, i + 90)
  // Snap to word boundaries so snippets never start or end mid-word.
  if (start > 0) start = raw.indexOf(' ', start) + 1 || start
  if (end < raw.length) end = raw.lastIndexOf(' ', end) > i ? raw.lastIndexOf(' ', end) : end
  return (start > 0 ? '…' : '') + raw.slice(start, end).trim() + (end < raw.length ? '…' : '')
}
