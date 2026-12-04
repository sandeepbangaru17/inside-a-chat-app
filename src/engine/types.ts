/** Accuracy badge carried by every step (spec §2). */
export type Badge = 'documented' | 'reported' | 'model'

/** Semantic flow colours for packets and links (spec §3.1). */
export type Flow = 'request' | 'response' | 'read' | 'control' | 'danger' | 'media'

export type ActorKind =
  | 'phone'
  | 'laptop'
  | 'server'
  | 'database'
  | 'keys'
  | 'queue'
  | 'blob'
  | 'cloud'
  | 'vault'
  | 'push'
  | 'relay'
  /** Flat map tile (location features). */
  | 'map'
  /** Dashed outline: copies outside the app, which it can't delete. */
  | 'outside'

export interface ActorDef {
  id: string
  kind: ActorKind
  label: string
  /** Small caption under the label. */
  sub?: string
  /** Isometric grid position. x grows down-right, y grows down-left. */
  x: number
  y: number
  /** Phone colour variant. */
  tone?: 'primary' | 'secondary'
  /** Icon badge drawn on the actor. */
  glyph?: Glyph
  /** Draw smaller (e.g. a phone's local database). */
  small?: boolean
}

export type Glyph = 'key' | 'clock' | 'lock' | 'bell' | 'image' | 'user' | 'shield' | 'antenna' | 'chat' | 'pin' | 'sparkle' | 'camera' | 'heart' | 'file' | 'link' | 'history'

/** A packet sitting on (or travelling to) an actor. */
export interface Chip {
  id: string
  at: string
  text: string
  flow?: Flow
  /** Encrypted chips render as dark ciphertext with a lock. */
  encrypted?: boolean
  /** Start as this plaintext and morph into the encrypted chip. */
  morphFrom?: string
  /** Dissolve with a red flash: the chip is being deleted. */
  erased?: boolean
}

/** Animate a chip along a path of actors; it ends at the last actor. */
export interface Move {
  chip: string
  path: string[]
}

/** A sequence of animation phases; an array inside runs in parallel. */
export type Animation = (Move | Move[])[]

export interface Bubble {
  text: string
  /** Sender-side ticks. */
  ticks?: 'pending' | 'sent' | 'delivered' | 'read'
  /** Grey italic placeholder style (e.g. deleted message). */
  muted?: boolean
}

/** The full end-state of the diagram for one step. */
export interface Scene {
  /** Actors shown; defaults to every actor in the lesson. */
  show?: string[]
  /** Actors drawn faded (offline / not relevant). */
  dim?: string[]
  /** Actors with a glow and an optional callout note. */
  focus?: { id: string; note?: string }[]
  /** Connection lines between actors. */
  links?: { from: string; to: string; flow?: Flow; dashed?: boolean }[]
  chips?: Chip[]
  animate?: Animation
  /** Chat bubble shown above a phone. */
  bubbles?: Record<string, Bubble>
  /** Values for the lesson's metric chips. */
  metrics?: Record<string, string>
}

export interface Step {
  title: string
  badge: Badge
  /** 1–3 short paragraphs, ≤120 words total. */
  body: string[]
  keyIdea?: string
  /** Optional compact comparison table shown under the body. */
  table?: { head: string[]; rows: string[][] }
  scene: Scene
}

export interface Lesson {
  /** "1.1" */
  id: string
  title: string
  summary: string
  minutes: number
  level: 'Beginner' | 'Intermediate' | 'Advanced'
  metrics: string[]
  youWillLearn: string[]
  actors: ActorDef[]
  steps: Step[]
}

/** Curriculum entry. Content loads on demand; `authored` says whether a lesson file exists. */
export interface LessonEntry {
  id: string
  title: string
  steps: number
  authored: boolean
}

export interface Module {
  id: string
  title: string
  lessons: LessonEntry[]
}
