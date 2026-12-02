import type { Lesson, LessonEntry, Module } from '../engine/types'
import { authored } from './lessons'

/** Every module and lesson from the spec (§8). Authored lessons get their content attached. */
const plan: { id: string; title: string; lessons: [string, string, number][] }[] = [
  {
    id: '01',
    title: 'Foundations',
    lessons: [
      ['1.1', 'The Big Picture', 8],
      ['1.2', 'Signing Up', 9],
      ['1.3', 'The Always-On Connection', 7],
    ],
  },
  {
    id: '02',
    title: 'Messaging core',
    lessons: [
      ['2.1', 'Sending a Message', 10],
      ['2.2', 'When Bob Is Offline', 9],
      ['2.3', 'Ticks: Sent, Delivered, Read', 8],
      ['2.4', 'Typing, Online & Last Seen', 6],
      ['2.5', 'Message Ordering & Duplicates', 7],
      ['2.6', 'Replies, Reactions & Forwarding', 8],
    ],
  },
  {
    id: '03',
    title: 'Where data lives',
    lessons: [
      ['3.1', 'The Data Map', 9],
      ['3.2', 'Inside the Phone', 7],
      ['3.3', 'Inside the Servers', 8],
    ],
  },
  {
    id: '04',
    title: 'Media',
    lessons: [
      ['4.1', 'Sending a Photo', 10],
      ['4.2', 'Forwarding & Popular Media', 6],
      ['4.3', 'Voice, Documents & Location', 7],
      ['4.4', 'HD vs Standard, Auto-Download', 5],
    ],
  },
  {
    id: '05',
    title: 'Deleting & editing',
    lessons: [
      ['5.1', 'Delete for Me', 8],
      ['5.2', 'Delete for Everyone', 12],
      ['5.3', 'Editing a Message', 7],
      ['5.4', 'Disappearing Messages', 8],
      ['5.5', 'View Once', 7],
      ['5.6', 'Clear, Delete Chat & Account', 8],
    ],
  },
  {
    id: '06',
    title: 'Groups, Communities & Channels',
    lessons: [
      ['6.1', 'Group Messages with Sender Keys', 10],
      ['6.2', 'Group Admin & Settings', 7],
      ['6.3', 'Communities', 5],
      ['6.4', 'Channels', 6],
      ['6.5', 'Broadcast Lists & Polls', 5],
    ],
  },
  {
    id: '07',
    title: 'Multi-device',
    lessons: [
      ['7.1', 'Linking a Device', 9],
      ['7.2', 'Sending to Someone with 3 Devices', 7],
      ['7.3', 'App-State Sync', 5],
    ],
  },
  {
    id: '08',
    title: 'Calls',
    lessons: [
      ['8.1', 'Voice Call Setup', 9],
      ['8.2', 'Video, Group Calls & Bad Networks', 7],
    ],
  },
  {
    id: '09',
    title: 'Status, presence & privacy',
    lessons: [
      ['9.1', 'Status Updates', 8],
      ['9.2', 'Privacy Controls', 7],
    ],
  },
  {
    id: '10',
    title: 'Backups & restore',
    lessons: [
      ['10.1', 'Chat Backup', 9],
      ['10.2', 'New Phone, Restore & Transfer', 7],
      ['10.3', 'Chat Export', 4],
    ],
  },
  {
    id: '11',
    title: 'Security & trust',
    lessons: [
      ['11.1', 'End-to-End Encryption Explained', 10],
      ['11.2', 'Security Codes & Key Changes', 6],
      ['11.3', 'Account Protection', 6],
    ],
  },
  {
    id: '12',
    title: 'Scale & the whole system',
    lessons: [
      ['12.1', 'Numbers that Matter', 6],
      ['12.2', 'Scaling the Connection Layer', 8],
      ['12.3', 'Design It in an Interview', 12],
    ],
  },
]

export const modules: Module[] = plan.map((m) => ({
  id: m.id,
  title: m.title,
  lessons: m.lessons.map(([id, title, steps]): LessonEntry => {
    const lesson = authored[id]
    return { id, title: lesson?.title ?? title, steps: lesson?.steps.length ?? steps, lesson }
  }),
}))

export const allLessons: LessonEntry[] = modules.flatMap((m) => m.lessons)
export const totalLessons = allLessons.length

export function findLesson(id: string): { module: Module; entry: LessonEntry; lesson?: Lesson } | undefined {
  for (const module of modules) {
    const entry = module.lessons.find((l) => l.id === id)
    if (entry) return { module, entry, lesson: entry.lesson }
  }
  return undefined
}

/** Next authored lesson after the given id, if any. */
export function nextLesson(id: string): LessonEntry | undefined {
  const i = allLessons.findIndex((l) => l.id === id)
  return allLessons.slice(i + 1).find((l) => l.lesson)
}
