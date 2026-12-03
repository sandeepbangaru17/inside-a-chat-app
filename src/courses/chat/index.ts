import { lazy } from 'react'
import { coursePack } from '../kit'
import { plan } from './curriculum'
import { sourcesData } from './sources'

/** The chat course (modelled on WhatsApp), loaded when someone opens #/chat. */
export const pack = coursePack(import.meta.glob<Record<string, unknown>>(['./lessons/*.ts', '!./lessons/cast.ts']), plan, {
  sources: sourcesData,
  suggestions: ['delete for everyone', 'blue ticks', 'sender key', 'backup', 'offline', 'linked device'],
  quizzes: () => import('./quizzes').then((m) => m.quizzes),
  cheatsheets: () => import('./cheatsheets').then((m) => m.cheatsheets),
  WhatIf: lazy(() => import('./WhatIfPage').then((m) => ({ default: m.WhatIf }))),
})
