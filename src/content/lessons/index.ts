import type { Lesson } from '../../engine/types'

/**
 * Authored lessons keyed by id ("1.1"), collected from every lesson file in this folder.
 * A lesson file exports one `Lesson`; lessons without a file show as "coming soon".
 */
const files = import.meta.glob<Record<string, unknown>>(['./*.ts', '!./index.ts', '!./cast.ts'], { eager: true })

const isLesson = (v: unknown): v is Lesson =>
  typeof v === 'object' && v !== null && 'id' in v && 'steps' in v && Array.isArray((v as Lesson).steps)

export const authored: Record<string, Lesson> = Object.fromEntries(
  Object.values(files)
    .flatMap((mod) => Object.values(mod).filter(isLesson))
    .map((l) => [l.id, l]),
)
