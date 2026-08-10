import { useState } from 'react'
import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import { ROLE_LABELS, ROLE_COLORS } from '../data/mock'
import { useStore } from '../data/store'

const navItems = [
  { to: '/dashboard', label: 'Tableau de bord', icon: GridIcon, roles: ['administrateur','medecin','secretaire','archives','direction'] },
  { to: '/patients', label: 'Patients', icon: UsersIcon, roles: ['administrateur','medecin','secretaire'] },
  { to: '/dossiers', label: 'Dossiers médicaux', icon: FolderIcon, roles: ['administrateur','medecin','secretaire','archives'] },
  { to: '/archives', label: 'Archives', icon: ArchiveIcon, roles: ['administrateur','archives'] },
  { to: '/documents', label: 'Documents', icon: DocIcon, roles: ['administrateur','medecin','secretaire','archives'] },
  { to: '/rapports', label: 'Rapports', icon: ChartIcon, roles: ['administrateur','direction'] },
  { to: '/utilisateurs', label: 'Utilisateurs', icon: ShieldIcon, roles: ['administrateur'] },
  { to: '/journal', label: "Journal d'activité", icon: LogIcon, roles: ['administrateur'] },
  { to: '/parametres', label: 'Paramètres', icon: SettingsIcon, roles: ['administrateur'] },
]

export default function Layout() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [search, setSearch] = useState('')
  const navigate = useNavigate()
  const { currentUser, logout } = useStore()
  if (!currentUser) return null
  const role = currentUser.role
  const visibleNav = navItems.filter(n => n.roles.includes(role))
  const rc = ROLE_COLORS[role]

  const handleLogout = () => { logout(); navigate('/connexion') }

  const submitSearch = (e: React.FormEvent) => {
    e.preventDefault()
    const value = search.trim()
    if (value) navigate(`/patients?q=${encodeURIComponent(value)}`)
  }

  return (
    <div className="flex h-screen overflow-hidden" style={{ background: 'var(--background)', fontFamily: "'Inter', system-ui, sans-serif" }}>

      {/* Sidebar */}
      {sidebarOpen && <button aria-label="Fermer le menu" className="fixed inset-0 bg-black/30 z-30 lg:hidden" onClick={() => setSidebarOpen(false)} />}
      <aside
        className={`fixed inset-y-0 left-0 flex w-60 flex-col flex-shrink-0 transition-transform duration-200 lg:static lg:translate-x-0 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}
        style={{ background: 'var(--card)', borderRight: '1px solid var(--border)', zIndex: 40 }}
      >
        {/* Brand */}
        <div className="flex items-center gap-2.5 px-5 py-5" style={{ borderBottom: '1px solid var(--border)' }}>
          <div className="flex h-8 w-8 items-center justify-center rounded-lg flex-shrink-0" style={{ background: 'var(--primary)' }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
              <path d="M12 2L2 7v10l10 5 10-5V7L12 2z" stroke="white" strokeWidth="2" strokeLinejoin="round" />
              <path d="M12 7v5M9.5 9.5h5" stroke="white" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </div>
          <span className="text-base font-semibold" style={{ color: 'var(--foreground)' }}>
            Arch<span style={{ color: 'var(--primary)' }}>+</span>
          </span>
          <span className="ml-auto text-xs px-1.5 py-0.5 rounded" style={{ background: 'var(--secondary)', color: 'var(--primary)' }}>v1.0</span>
        </div>

        {/* Nav */}
        <nav className="flex-1 overflow-y-auto py-4 px-3 space-y-0.5">
          {visibleNav.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-colors ${
                  isActive
                    ? 'font-medium'
                    : 'hover:bg-muted'
                }`
              }
              style={({ isActive }) => ({
                background: isActive ? 'var(--secondary)' : '',
                color: isActive ? 'var(--primary)' : 'var(--muted-foreground)',
              })}
            >
              <Icon size={17} />
              {label}
            </NavLink>
          ))}
        </nav>

        {/* User + logout */}
        <div className="p-3" style={{ borderTop: '1px solid var(--border)' }}>
          <div className="mb-2 rounded-lg p-2.5" style={{ background: 'var(--muted)' }}>
            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-full text-xs font-semibold flex-shrink-0"
                style={{ background: rc.bg, color: rc.text }}>
                {currentUser.prenom[0]}{currentUser.nom[0]}
              </div>
              <div className="min-w-0">
                <p className="truncate text-xs font-medium" style={{ color: 'var(--foreground)' }}>
                  {currentUser.prenom} {currentUser.nom}
                </p>
                <p className="truncate text-xs" style={{ color: 'var(--muted-foreground)' }}>
                  {ROLE_LABELS[role]}
                </p>
              </div>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm transition-colors hover:bg-muted"
            style={{ color: '#c0392b' }}
          >
            <LogoutIcon size={15} />
            Déconnexion
          </button>
        </div>
      </aside>

      {/* Main */}
      <div className="flex flex-1 flex-col overflow-hidden">

        {/* Topbar */}
        <header className="flex flex-shrink-0 items-center gap-2 px-3 sm:px-6 py-3" style={{ background: 'var(--card)', borderBottom: '1px solid var(--border)' }}>
          <button aria-label="Ouvrir le menu" onClick={() => setSidebarOpen(true)} className="p-2 rounded-lg hover:bg-muted lg:hidden">☰</button>
          <div>
            <p className="text-xs font-medium" style={{ color: 'var(--foreground)' }}>CHUL — Centre Hospitalier Universitaire de Libreville</p>
          </div>

          <form onSubmit={submitSearch} className="hidden sm:block flex-1 max-w-xs ml-2 sm:ml-4">
            <div className="relative">
              <SearchIcon size={14} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: 'var(--muted-foreground)' }} />
              <input
                type="text"
                placeholder="Recherche globale…"
                value={search}
                onChange={e => setSearch(e.target.value)}
                className="w-full rounded-lg pl-8 pr-3 py-1.5 text-xs outline-none"
                style={{ background: 'var(--muted)', border: '1px solid var(--border)', color: 'var(--foreground)' }}
              />
            </div>
          </form>

          <div className="ml-auto flex items-center gap-3">
            {/* Notification bell */}
            <button className="relative p-2 rounded-lg transition-colors hover:bg-muted" style={{ color: 'var(--muted-foreground)' }}>
              <BellIcon size={17} />
              <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full" style={{ background: 'var(--state-warning)' }} />
            </button>
            {/* Help */}
            <button className="p-2 rounded-lg transition-colors hover:bg-muted" style={{ color: 'var(--muted-foreground)' }}>
              <HelpIcon size={17} />
            </button>
            {/* Avatar */}
            <div className="flex h-8 w-8 items-center justify-center rounded-full text-xs font-semibold cursor-pointer"
              style={{ background: rc.bg, color: rc.text }}>
              {currentUser.prenom[0]}{currentUser.nom[0]}
            </div>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 overflow-auto">
          <Outlet />
        </main>
      </div>
    </div>
  )
}

function GridIcon({ size = 20 }: { size?: number }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none"><rect x="3" y="3" width="7" height="7" rx="1" stroke="currentColor" strokeWidth="1.8"/><rect x="14" y="3" width="7" height="7" rx="1" stroke="currentColor" strokeWidth="1.8"/><rect x="3" y="14" width="7" height="7" rx="1" stroke="currentColor" strokeWidth="1.8"/><rect x="14" y="14" width="7" height="7" rx="1" stroke="currentColor" strokeWidth="1.8"/></svg>
}
function UsersIcon({ size = 20 }: { size?: number }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/><circle cx="9" cy="7" r="4" stroke="currentColor" strokeWidth="1.8"/><path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/></svg>
}
function FolderIcon({ size = 20 }: { size?: number }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round"/></svg>
}
function ArchiveIcon({ size = 20 }: { size?: number }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none"><rect x="2" y="3" width="20" height="5" rx="1" stroke="currentColor" strokeWidth="1.8"/><path d="M4 8v11a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1V8" stroke="currentColor" strokeWidth="1.8"/><path d="M10 12h4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/></svg>
}
function DocIcon({ size = 20 }: { size?: number }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round"/><path d="M14 2v6h6M16 13H8M16 17H8M10 9H8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/></svg>
}
function ChartIcon({ size = 20 }: { size?: number }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none"><line x1="18" y1="20" x2="18" y2="10" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/><line x1="12" y1="20" x2="12" y2="4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/><line x1="6" y1="20" x2="6" y2="14" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/></svg>
}
function ShieldIcon({ size = 20 }: { size?: number }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" stroke="currentColor" strokeWidth="1.8"/><circle cx="9" cy="7" r="4" stroke="currentColor" strokeWidth="1.8"/><path d="M23 11l-4 4-2-2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>
}
function LogIcon({ size = 20 }: { size?: number }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" stroke="currentColor" strokeWidth="1.8"/><path d="M14 2v6h6M8 13h8M8 17h5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/></svg>
}
function SettingsIcon({ size = 20 }: { size?: number }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="1.8"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" stroke="currentColor" strokeWidth="1.8"/></svg>
}
function LogoutIcon({ size = 20 }: { size?: number }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/><polyline points="16 17 21 12 16 7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/><line x1="21" y1="12" x2="9" y2="12" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/></svg>
}
function SearchIcon({ size = 20, className, style }: { size?: number; className?: string; style?: React.CSSProperties }) {
  return <svg width={size} height={size} className={className} style={style} viewBox="0 0 24 24" fill="none"><circle cx="11" cy="11" r="8" stroke="currentColor" strokeWidth="1.8"/><line x1="21" y1="21" x2="16.65" y2="16.65" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/></svg>
}
function BellIcon({ size = 20 }: { size?: number }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" stroke="currentColor" strokeWidth="1.8"/><path d="M13.73 21a2 2 0 0 1-3.46 0" stroke="currentColor" strokeWidth="1.8"/></svg>
}
function HelpIcon({ size = 20 }: { size?: number }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="1.8"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/><line x1="12" y1="17" x2="12.01" y2="17" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/></svg>
}
