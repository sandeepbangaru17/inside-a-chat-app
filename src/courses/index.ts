/**
 * The platforms on offer. Each course lives in its own folder under src/courses/
 * and gets its own colour theme (see styles/theme.css, [data-course]).
 */
export type CourseId = 'chat' | 'photo' | 'snap' | 'drive'

export interface CourseMeta {
  id: CourseId
  /** Course name used in the header and the tab title. */
  name: string
  /** The real app the course is modelled on (mentioned, never used as branding). */
  modelledOn: string
  tagline: string
  topics: string[]
  /** False until the course has lessons; the picker shows "Coming soon". */
  available: boolean
}

export const courses: CourseMeta[] = [
  {
    id: 'chat',
    name: 'Inside a Chat App',
    modelledOn: 'WhatsApp',
    tagline: 'Follow a message from one phone to another: where it is stored, who can read it, and what deleting really does.',
    topics: ['Ticks', 'Offline queue', 'End-to-end encryption', 'Groups', 'Calls', 'Backups'],
    available: true,
  },
  {
    id: 'photo',
    name: 'Inside a Photo App',
    modelledOn: 'Instagram',
    tagline: 'Follow a photo from upload to a million feeds: resizing, CDNs, fan-out, ranking and Stories that expire.',
    topics: ['Uploads', 'CDN', 'Feed fan-out', 'Ranking', 'Stories', 'DMs'],
    available: false,
  },
  {
    id: 'snap',
    name: 'Inside a Disappearing-Photo App',
    modelledOn: 'Snapchat',
    tagline: 'Follow a snap that is meant to vanish: who keeps a copy, what “opened” and “saved” mean, and where it really goes.',
    topics: ['Snaps', 'Deletion', 'Stories', 'Saved chats', 'Location map', 'Memories'],
    available: false,
  },
  {
    id: 'drive',
    name: 'Inside a Cloud Drive',
    modelledOn: 'Dropbox',
    tagline: 'Follow a file as it syncs to every device: chunking, deduplication, conflicts, sharing links and version history.',
    topics: ['Sync', 'Chunks', 'Deduplication', 'Conflicts', 'Sharing', 'Versions'],
    available: false,
  },
]

export const findCourse = (id: string | undefined): CourseMeta | undefined => courses.find((c) => c.id === id)
