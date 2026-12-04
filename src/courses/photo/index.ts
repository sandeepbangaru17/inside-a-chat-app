import { lazy } from 'react'
import { coursePack } from '../kit'
import { plan } from './curriculum'
import { sourcesData } from './sources'

/** The photo course (modelled on Instagram), loaded when someone opens #/photo. */
export const pack = coursePack(import.meta.glob<Record<string, unknown>>(['./lessons/*.ts', '!./lessons/cast.ts']), plan, {
  sources: sourcesData,
  suggestions: ['Recently Deleted', 'private account', 'CDN', 'ranking', 'follow request', 'Teen Accounts'],
  quizzes: () => import('./quizzes').then((m) => m.quizzes),
  cheatsheets: () => import('./cheatsheets').then((m) => m.cheatsheets),
  WhatIf: lazy(() => import('./WhatIfPage').then((m) => ({ default: m.WhatIf }))),
})
