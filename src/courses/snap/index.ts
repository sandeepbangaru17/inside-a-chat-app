import { lazy } from 'react'
import { coursePack } from '../kit'
import { plan } from './curriculum'
import { sourcesData } from './sources'

/** The disappearing-photo course (modelled on Snapchat), loaded when someone opens #/snap. */
export const pack = coursePack(import.meta.glob<Record<string, unknown>>(['./lessons/*.ts', '!./lessons/cast.ts']), plan, {
  sources: sourcesData,
  quizzes: () => import('./quizzes').then((m) => m.quizzes),
  cheatsheets: () => import('./cheatsheets').then((m) => m.cheatsheets),
  WhatIf: lazy(() => import('./WhatIfPage').then((m) => ({ default: m.WhatIf }))),
})
