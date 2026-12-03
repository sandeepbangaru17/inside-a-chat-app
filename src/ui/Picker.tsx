import { courses, type CourseMeta } from '../courses'
import { storageKey } from '../lib/course'
import { load } from '../lib/storage'
import { href } from '../lib/useHashRoute'
import { CourseLogo } from './icons'

/** Start page: choose which app to look inside. Each card wears its course's colours. */
export function Picker() {
  return (
    <main className="picker">
      <section className="hero">
        <span className="eyebrow">Interactive system design courses</span>
        <h1>How the apps you use every day work, step by step.</h1>
        <p className="lede">
          Pick an app. Each course follows real data through animated diagrams: where it is stored, who can read it, and
          what happens when you delete it.
        </p>
      </section>

      <ul className="picker-grid" aria-label="Choose an app">
        {courses.map((c) => (
          <li key={c.id}>
            <Card course={c} />
          </li>
        ))}
      </ul>

      <footer className="disclaimer">
        Independent educational project. Not affiliated with or endorsed by WhatsApp, Meta, Instagram, Snap or Dropbox.
        Internal server details are not public, so every step is marked with how we know it.
      </footer>
    </main>
  )
}

function Card({ course }: { course: CourseMeta }) {
  const done = course.available ? load<string[]>(storageKey(course.id, 'completed'), []).length : 0
  return (
    <a className={`picker-card ${course.available ? '' : 'soon'}`} href={href(course.id)} data-course={course.id}>
      <div className="picker-card-top">
        <CourseLogo course={course.id} width={40} height={40} />
        <span className="picker-status mono">
          {!course.available ? 'Coming soon' : done ? `${done} lessons done` : 'Start'}
        </span>
      </div>
      <h2>{course.name}</h2>
      <p className="picker-model mono">How {course.modelledOn} works</p>
      <p>{course.tagline}</p>
      <ul className="picker-topics" aria-label="Topics">
        {course.topics.map((t) => (
          <li key={t}>{t}</li>
        ))}
      </ul>
    </a>
  )
}

/** Course page for a platform whose lessons are still being written. */
export function ComingSoon({ course }: { course: CourseMeta }) {
  return (
    <main className="lesson-missing coming-soon">
      <CourseLogo course={course.id} width={64} height={64} />
      <span className="eyebrow">Coming soon</span>
      <h1>{course.name}</h1>
      <p>{course.tagline}</p>
      <ul className="picker-topics" aria-label="Topics">
        {course.topics.map((t) => (
          <li key={t}>{t}</li>
        ))}
      </ul>
      <a className="btn primary" href="#/">Choose another app</a>
    </main>
  )
}
