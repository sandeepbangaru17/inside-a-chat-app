import { CourseLogo, IconApps, IconMenu, IconMoon, IconSearch, IconSun } from './icons'
import type { CourseMeta } from '../courses'
import type { Theme } from '../lib/useTheme'
import { href, type Section } from '../lib/useHashRoute'

export const tabs: { id: Section; label: string; path: string }[] = [
  { id: 'learn', label: 'Learn', path: '' },
  { id: 'whatif', label: 'What if?', path: '/whatif' },
  { id: 'practice', label: 'Practice', path: '/practice' },
  { id: 'cheatsheets', label: 'Cheatsheets', path: '/cheatsheets' },
]

interface Props {
  /** Absent on the platform picker. */
  course?: CourseMeta
  section: Section | null
  theme: Theme
  onToggleTheme: () => void
  onMenu?: () => void
  onSearch?: () => void
}

export function Header({ course, section, theme, onToggleTheme, onMenu, onSearch }: Props) {
  const live = course?.available
  return (
    <header className="header">
      {onMenu && (
        <button className="icon-btn menu-btn" onClick={onMenu} aria-label="Open course menu">
          <IconMenu />
        </button>
      )}
      <a className="brand" href={course ? href(course.id) : '#/'}>
        <CourseLogo course={course?.id} width={26} height={26} />
        <span>{course ? course.name : 'Inside the Apps'}</span>
      </a>
      {course && live && <SectionTabs course={course} section={section} className="tabs" />}
      <div className="header-actions">
        {course && (
          <a className="icon-btn apps-btn" href="#/" title="All apps" aria-label="All apps: switch platform">
            <IconApps />
            <span className="apps-label">All apps</span>
          </a>
        )}
        {onSearch && (
          <button className="icon-btn" onClick={onSearch} title="Search (Ctrl K)" aria-label="Search lessons">
            <IconSearch />
          </button>
        )}
        <button className="icon-btn" onClick={onToggleTheme} aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}>
          {theme === 'dark' ? <IconSun /> : <IconMoon />}
        </button>
      </div>
    </header>
  )
}

export function SectionTabs({ course, section, className }: { course: CourseMeta; section: Section | null; className: string }) {
  return (
    <nav className={className} aria-label="Sections">
      {tabs.map((t) => (
        <a key={t.id} className={`tab ${t.id === section ? 'active' : ''}`} href={href(course.id, t.path)} aria-current={t.id === section ? 'page' : undefined}>
          {t.label}
        </a>
      ))}
    </nav>
  )
}
