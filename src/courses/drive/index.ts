import { lazy } from 'react'
import { coursePack } from '../kit'
import { plan } from './curriculum'
import { sourcesData } from './sources'

/** The drive course (modelled on Dropbox), loaded when someone opens #/drive. */
export const pack = coursePack(import.meta.glob<Record<string, unknown>>(['./lessons/*.ts', '!./lessons/cast.ts']), plan, {
  sources: sourcesData,
  suggestions: ['conflicted copy', 'version history', 'blocks', 'shared link', 'online-only', 'encryption'],
  quizzes: () => import('./quizzes').then((m) => m.quizzes),
  cheatsheets: () => import('./cheatsheets').then((m) => m.cheatsheets),
  WhatIf: lazy(() => import('./WhatIfPage').then((m) => ({ default: m.WhatIf }))),
})
