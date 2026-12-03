import type { Lesson } from '../../../engine/types'

/**
 * Lesson files load on demand: each one becomes its own small chunk, fetched
 * the first time someone opens that lesson (or opens search).
 *
 * The id comes from the file name: "05-2-delete-for-everyone.ts" is lesson "5.2".
 * A lesson file exports one `Lesson`; ids without a file show as "coming soon".
 * Titles and step counts for menus come from curriculum.ts, so they must match.
 */
const files = import.meta.glob<Record<string, unknown>>(['./*.ts', '!./index.ts', '!./cast.ts'])

const isLesson = (v: unknown): v is Lesson =>
  typeof v === 'object' && v !== null && 'id' in v && 'steps' in v && Array.isArray((v as Lesson).steps)

const idFromPath = (path: string) => {
  const m = path.match(/\/(\d+)-(\d+)-/)
  return m ? `${Number(m[1])}.${Number(m[2])}` : null
}

const loaders = new Map<string, () => Promise<Record<string, unknown>>>()
for (const [path, load] of Object.entries(files)) {
  const id = idFromPath(path)
  if (id) loaders.set(id, load)
}

/** Ids that have a lesson file, known without loading any of them. */
export const authoredIds: ReadonlySet<string> = new Set(loaders.keys())

const cache = new Map<string, Lesson>()
const pending = new Map<string, Promise<Lesson | undefined>>()

/** The lesson if it has already been loaded, so revisits render instantly. */
export const peekLesson = (id: string): Lesson | undefined => cache.get(id)

/** Load one lesson (once; later calls share the same request). */
export function loadLesson(id: string): Promise<Lesson | undefined> {
  const hit = cache.get(id)
  if (hit) return Promise.resolve(hit)
  const inflight = pending.get(id)
  if (inflight) return inflight
  const load = loaders.get(id)
  if (!load) return Promise.resolve(undefined)
  const p = load()
    .then((mod) => {
      const lesson = Object.values(mod).find(isLesson)
      if (lesson) cache.set(id, lesson)
      return lesson
    })
    .finally(() => pending.delete(id))
  pending.set(id, p)
  return p
}

/** Load every lesson (used by search to index step text). */
export async function loadAllLessons(): Promise<Lesson[]> {
  const all = await Promise.all([...authoredIds].map(loadLesson))
  return all.filter((l): l is Lesson => !!l)
}
