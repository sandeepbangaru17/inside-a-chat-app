import type { Lesson } from '../../engine/types'
import { bigPicture } from './01-1-big-picture'
import { signingUp } from './01-2-signing-up'
import { alwaysOn } from './01-3-always-on'

/** Authored lessons keyed by id ("1.1"). Lessons not listed here show as "coming soon". */
export const authored: Record<string, Lesson> = Object.fromEntries([bigPicture, signingUp, alwaysOn].map((l) => [l.id, l]))
