import { useState } from 'react'
import { NavLink } from 'react-router-dom'

const NAV_ITEMS = [
  { path: '/dashboard', label: 'Dashboard' },
  { path: '/saved', label: 'Saved' },
  { path: '/digest', label: 'Digest' },
  { path: '/settings', label: 'Settings' },
  { path: '/proof', label: 'Proof' },
]

export default function TopNav() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="nav-bar">
      <NavLink to="/" className="nav-bar__brand" end>
        Job Notification Tracker
      </NavLink>

      <button
        type="button"
        className="nav-bar__toggle"
        aria-expanded={menuOpen}
        aria-label="Toggle menu"
        onClick={() => setMenuOpen((o) => !o)}
      >
        <span className="nav-bar__toggle-line" />
        <span className="nav-bar__toggle-line" />
        <span className="nav-bar__toggle-line" />
      </button>

      <ul
        className="nav-bar__links"
        data-open={menuOpen}
      >
        {NAV_ITEMS.map(({ path, label }) => (
          <li key={path}>
            <NavLink
              to={path}
              className={({ isActive }) =>
                `nav-bar__link ${isActive ? 'nav-bar__link--active' : ''}`
              }
              onClick={() => setMenuOpen(false)}
            >
              {label}
            </NavLink>
          </li>
        ))}
      </ul>
    </header>
  )
}
