import type { ComponentType, LazyExoticComponent } from 'react'
import type { Badge, Lesson, LessonEntry, Module } from '../engine/types'

/**
 * Shared building blocks for a course package. Each folder in src/courses/
 * (chat, snap…) builds one `CoursePack` from these, and the shared pages
 * (lesson view, practice, search, cheatsheets, sources) read whichever pack
 * belongs to the course being viewed.
 */

/* ---------- Content types ---------- */

/** A practice question (five per module). */
export interface Question {
  q: string
  options: string[]
  /** Index into options. */
  answer: number
  why: string
  /** Lesson that teaches this. */
  lesson: string
}

/** One printable reference card. */
export interface Cheatsheet {
  id: string
  title: string
  intro: string
  table?: { head: string[]; rows: string[][] }
  terms?: { term: string; meaning: string }[]
  /** Lessons that teach this card's content. */
  lessons: string[]
  badge: Badge
  /** ISO date the facts were last re-checked against official sources; null = not yet. */
  verified: string | null
}

export interface Source {
  id: string
  title: string
  publisher: string
  url: string
}

export type Verdict = 'confirmed' | 'corrected' | 'unverified'

export interface Check {
  claim: string
  verdict: Verdict
  /** What the source says, briefly. */
  note: string
  source?: string
  lessons: string[]
}

export interface SourcesData {
  /** Date of the last full verification pass (ISO), or null before the first one. */
  verifiedOn: string | null
  sources: Source[]
  checks: Check[]
}

/** The checks that cover one lesson, and the sources behind them. */
export function lessonChecks(data: SourcesData, lessonId: string) {
  const own = data.checks.filter((c) => c.lessons.includes(lessonId))
  const ids = [...new Set(own.map((c) => c.source).filter((s): s is string => !!s))]
  return { checks: own, sources: ids.map((id) => data.sources.find((s) => s.id === id)).filter((s): s is Source => !!s) }
}

/* ---------- Lessons, loaded on demand ---------- */

type Loaders = Record<string, () => Promise<Record<string, unknown>>>

export interface LessonStore {
  /** Ids that have a lesson file, known without loading any of them. */
  authoredIds: ReadonlySet<string>
  /** The lesson if it has already been loaded, so revisits render instantly. */
  peekLesson: (id: string) => Lesson | undefined
  /** Load one lesson (once; later calls share the same request). */
  loadLesson: (id: string) => Promise<Lesson | undefined>
  /** Load every lesson (used by search to index step text). */
  loadAllLessons: () => Promise<Lesson[]>
}

const isLesson = (v: unknown): v is Lesson =>
  typeof v === 'object' && v !== null && 'id' in v && 'steps' in v && Array.isArray((v as Lesson).steps)

/**
 * Build a store from `import.meta.glob('./lessons/*.ts')`. The id comes from the
 * file name: "05-2-delete-for-everyone.ts" is lesson "5.2". Each file becomes its
 * own small chunk, fetched the first time someone opens that lesson.
 */
export function lessonStore(files: Loaders): LessonStore {
  const loaders = new Map<string, Loaders[string]>()
  for (const [path, load] of Object.entries(files)) {
    const m = path.match(/\/(\d+)-(\d+)-[^/]*$/)
    if (m) loaders.set(`${Number(m[1])}.${Number(m[2])}`, load)
  }
  const cache = new Map<string, Lesson>()
  const pending = new Map<string, Promise<Lesson | undefined>>()

  function loadLesson(id: string): Promise<Lesson | undefined> {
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

  const authoredIds: ReadonlySet<string> = new Set(loaders.keys())
  return {
    authoredIds,
    peekLesson: (id) => cache.get(id),
    loadLesson,
    async loadAllLessons() {
      const all = await Promise.all([...authoredIds].map(loadLesson))
      return all.filter((l): l is Lesson => !!l)
    },
  }
}

/* ---------- Curriculum ---------- */

/** Every module and lesson in the plan, as [id, title, step count]. */
export type Plan = { id: string; title: string; lessons: [string, string, number][] }[]

export interface Curriculum {
  modules: Module[]
  allLessons: LessonEntry[]
  totalLessons: number
  findLesson: (id: string) => { module: Module; entry: LessonEntry } | undefined
  /** Next authored lesson after the given id, if any. */
  nextLesson: (id: string) => LessonEntry | undefined
}

/** Menus use the plan's titles and step counts, so they show without loading any lesson. */
export function curriculum(plan: Plan, authoredIds: ReadonlySet<string>): Curriculum {
  const modules: Module[] = plan.map((m) => ({
    id: m.id,
    title: m.title,
    lessons: m.lessons.map(([id, title, steps]): LessonEntry => ({ id, title, steps, authored: authoredIds.has(id) })),
  }))
  const allLessons = modules.flatMap((m) => m.lessons)
  return {
    modules,
    allLessons,
    totalLessons: allLessons.length,
    findLesson(id) {
      for (const module of modules) {
        const entry = module.lessons.find((l) => l.id === id)
        if (entry) return { module, entry }
      }
      return undefined
    },
    nextLesson(id) {
      const i = allLessons.findIndex((l) => l.id === id)
      return allLessons.slice(i + 1).find((l) => l.authored)
    },
  }
}

/* ---------- The package ---------- */

export interface CoursePack extends Curriculum, LessonStore {
  sources: SourcesData
  /** Loaded when Practice opens. */
  quizzes: () => Promise<Record<string, Question[]>>
  /** Loaded when Cheatsheets or search opens. */
  cheatsheets: () => Promise<Cheatsheet[]>
  /** The course's own What if? playground; absent until it is built. */
  WhatIf?: LazyExoticComponent<ComponentType>
  /** Example searches shown when the search box is empty. */
  suggestions: string[]
}

/** Assemble a pack from a lesson glob, a plan and the course's extras. */
export function coursePack(files: Loaders, plan: Plan, extras: Pick<CoursePack, 'sources' | 'quizzes' | 'cheatsheets' | 'WhatIf' | 'suggestions'>): CoursePack {
  const store = lessonStore(files)
  return { ...store, ...curriculum(plan, store.authoredIds), ...extras }
}
