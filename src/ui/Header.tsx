import { IconLogo, IconMenu, IconMoon, IconSearch, IconSun } from './icons'
import type { Theme } from '../lib/useTheme'

const tabs = [
  { label: 'Learn', ready: true },
  { label: 'What if?', ready: false },
  { label: 'Practice', ready: false },
  { label: 'Cheatsheets', ready: false },
]

export function Header({ theme, onToggleTheme, onMenu }: { theme: Theme; onToggleTheme: () => void; onMenu: () => void }) {
  return (
    <header className="header">
      <button className="icon-btn menu-btn" onClick={onMenu} aria-label="Open course menu">
        <IconMenu />
      </button>
      <a className="brand" href="#/">
        <IconLogo width={26} height={26} />
        <span>Inside a Chat App</span>
      </a>
      <nav className="tabs" aria-label="Sections">
        {tabs.map((t) =>
          t.ready ? (
            <a key={t.label} className="tab active" href="#/" aria-current="page">
              {t.label}
            </a>
          ) : (
            <span key={t.label} className="tab soon" title="Coming soon" aria-disabled="true">
              {t.label}
            </span>
          ),
        )}
      </nav>
      <div className="header-actions">
        <button className="icon-btn" disabled title="Search — coming soon" aria-label="Search (coming soon)">
          <IconSearch />
        </button>
        <button className="icon-btn" onClick={onToggleTheme} aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}>
          {theme === 'dark' ? <IconSun /> : <IconMoon />}
        </button>
      </div>
    </header>
  )
}
