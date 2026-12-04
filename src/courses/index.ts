import type { CoursePack } from './kit'

/**
 * The platforms on offer. Each course lives in its own folder under src/courses/
 * and gets its own colour theme (see styles/theme.css, [data-course]).
 * This file is small and always loaded; a course's content (its pack) loads
 * only when someone opens that course.
 */
export type CourseId = 'chat' | 'photo' | 'snap' | 'drive'

export interface CourseMeta {
  id: CourseId
  /** Course name used in the header and the tab title. */
  name: string
  /** The real app the course is modelled on (mentioned, never used as branding). */
  modelledOn: string
  /** Who "Documented" facts come from, e.g. "stated by WhatsApp". */
  company: string
  /** Named in the not-affiliated note. */
  owners: string
  /** Course home heading and intro. */
  heroTitle: string
  heroLede: string
  tagline: string
  topics: string[]
  /** False until the course has lessons; the picker shows "Coming soon". */
  available: boolean
  /** Loads the course's content. */
  loadPack?: () => Promise<CoursePack>
}

export const courses: CourseMeta[] = [
  {
    id: 'chat',
    name: 'Inside a Chat App',
    modelledOn: 'WhatsApp',
    company: 'WhatsApp',
    owners: 'WhatsApp or Meta',
    heroTitle: 'How a chat app works, step by step.',
    heroLede: 'Follow a message from one phone to another. See where it is stored, who can read it, and what really happens when you delete it.',
    tagline: 'Follow a message from one phone to another: where it is stored, who can read it, and what deleting really does.',
    topics: ['Ticks', 'Offline queue', 'End-to-end encryption', 'Groups', 'Calls', 'Backups'],
    available: true,
    loadPack: () => import('./chat').then((m) => m.pack),
  },
  {
    id: 'photo',
    name: 'Inside a Photo App',
    modelledOn: 'Instagram',
    company: 'Instagram',
    owners: 'Instagram or Meta',
    heroTitle: 'How a photo app works, step by step.',
    heroLede: 'Follow a photo from upload to a million feeds.',
    tagline: 'Follow a photo from upload to a million feeds: resizing, CDNs, fan-out, ranking and Stories that expire.',
    topics: ['Uploads', 'CDN', 'Feed fan-out', 'Ranking', 'Stories', 'DMs'],
    available: true,
    loadPack: () => import('./photo').then((m) => m.pack),
  },
  {
    id: 'snap',
    name: 'Inside a Disappearing-Photo App',
    modelledOn: 'Snapchat',
    company: 'Snap',
    owners: 'Snap Inc.',
    heroTitle: 'How a disappearing-photo app works, step by step.',
    heroLede: 'Follow a snap that is meant to vanish. See who keeps a copy, what “opened” and “saved” really mean, and what deleting can and can’t reach.',
    tagline: 'Follow a snap that is meant to vanish: who keeps a copy, what “opened” and “saved” mean, and where it really goes.',
    topics: ['Snaps', 'Deletion', 'Stories', 'Saved chats', 'Location map', 'Memories'],
    available: true,
    loadPack: () => import('./snap').then((m) => m.pack),
  },
  {
    id: 'drive',
    name: 'Inside a Cloud Drive',
    modelledOn: 'Dropbox',
    company: 'Dropbox',
    owners: 'Dropbox',
    heroTitle: 'How a cloud drive works, step by step.',
    heroLede: 'Follow a file as it syncs to every device.',
    tagline: 'Follow a file as it syncs to every device: blocks and hashes, conflicted copies, sharing links and version history.',
    topics: ['Sync', 'Blocks', 'Conflicts', 'Sharing', 'Versions', 'Encryption'],
    available: true,
    loadPack: () => import('./drive').then((m) => m.pack),
  },
]

export const findCourse = (id: string | undefined): CourseMeta | undefined => courses.find((c) => c.id === id)
