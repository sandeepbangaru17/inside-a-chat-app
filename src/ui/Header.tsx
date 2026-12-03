import { IconLogo, IconMenu, IconMoon, IconSearch, IconSun } from './icons'
import type { Theme } from '../lib/useTheme'
import type { Section } from '../lib/useHashRoute'

export const tabs: { id: Section; label: string; href: string }[] = [
  { id: 'learn', label: 'Learn', href: '#/' },
  { id: 'whatif', label: 'What if?', href: '#/whatif' },
  { id: 'practice', label: 'Practice', href: '#/practice' },
  { id: 'cheatsheets', label: 'Cheatsheets', href: '#/cheatsheets' },
]

interface Props {
  section: Section
  theme: Theme
  onToggleTheme: () => void
  onMenu: () => void
  onSearch: () => void
}

export function Header({ section, theme, onToggleTheme, onMenu, onSearch }: Props) {
  return (
    <header className="header">
      {section === 'learn' && (
        <button className="icon-btn menu-btn" onClick={onMenu} aria-label="Open course menu">
          <IconMenu />
        </button>
      )}
      <a className="brand" href="#/">
        <IconLogo width={26} height={26} />
        <span>Inside a Chat App</span>
      </a>
      <SectionTabs section={section} className="tabs" />
      <div className="header-actions">
        <button className="icon-btn" onClick={onSearch} title="Search (Ctrl K)" aria-label="Search lessons">
          <IconSearch />
        </button>
        <button className="icon-btn" onClick={onToggleTheme} aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}>
          {theme === 'dark' ? <IconSun /> : <IconMoon />}
        </button>
      </div>
    </header>
  )
}

export function SectionTabs({ section, className }: { section: Section; className: string }) {
  return (
    <nav className={className} aria-label="Sections">
      {tabs.map((t) => (
        <a key={t.id} className={`tab ${t.id === section ? 'active' : ''}`} href={t.href} aria-current={t.id === section ? 'page' : undefined}>
          {t.label}
        </a>
      ))}
    </nav>
  )
}
