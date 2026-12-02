import type { Lesson } from '../../engine/types'
import { bigPicture } from './01-1-big-picture'

/** Authored lessons keyed by id ("1.1"). Lessons not listed here show as "coming soon". */
export const authored: Record<string, Lesson> = Object.fromEntries([bigPicture].map((l) => [l.id, l]))
