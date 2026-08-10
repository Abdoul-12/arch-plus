import { useState } from 'react'
import { ROLE_LABELS, ROLE_COLORS, type Role } from '../data/mock'
import { useStore } from '../data/store'

export default function ActivityLog() {
  const { activity: activityLog } = useStore()
  const [search, setSearch] = useState('')
  const [filterRole, setFilterRole] = useState('')
  const [filterResult, setFilterResult] = useState('')
  const [selected, setSelected] = useState<string | null>(null)

  const ROLES: Role[] = ['administrateur', 'medecin', 'secretaire', 'archives', 'direction']

  const filtered = activityLog.filter(l => {
    const q = search.toLowerCase()
    const ms = !q || l.utilisateur.toLowerCase().includes(q) || l.action.toLowerCase().includes(q) || l.dossier.toLowerCase().includes(q)
    const mr = !filterRole || l.role === filterRole
    const mres = !filterResult || l.resultat === filterResult
    return ms && mr && mres
  })

  const selectedEntry = activityLog.find(l => l.id === selected)

  const resultStyle = (r: string) => {
    if (r === 'succès') return { bg: '#e8f3ee', color: '#1a6b47' }
    if (r === 'échec') return { bg: '#fde8e8', color: '#c0392b' }
    return { bg: '#fff3e0', color: '#8b5e0a' }
  }

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-5">
      <div>
        <h1 className="text-xl font-semibold" style={{ color: 'var(--foreground)' }}>Journal d'activité</h1>
        <p className="text-sm mt-0.5" style={{ color: 'var(--muted-foreground)' }}>Traçabilité complète des actions — consultation uniquement</p>
      </div>

      <div className="rounded-lg px-4 py-3 text-xs" style={{ background: '#e8f3ee', border: '1px solid #b8d9c7', color: '#1a6b47' }}>
        🔒 Le journal d'activité est en lecture seule. Aucune modification n'est possible.
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-3 rounded-xl p-4" style={{ background: 'var(--card)', border: '1px solid var(--border)' }}>
        <div className="relative flex-1 min-w-44">
          <svg className="absolute left-3 top-1/2 -translate-y-1/2" width="13" height="13" viewBox="0 0 24 24" fill="none" style={{ color: 'var(--muted-foreground)' }}>
            <circle cx="11" cy="11" r="8" stroke="currentColor" strokeWidth="1.8"/><line x1="21" y1="21" x2="16.65" y2="16.65" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
          </svg>
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Utilisateur, action, dossier…"
            className="w-full rounded-lg pl-8 pr-3 py-2 text-sm outline-none"
            style={{ border: '1px solid var(--border)', background: 'var(--background)', color: 'var(--foreground)' }} />
        </div>
        <select value={filterRole} onChange={e => setFilterRole(e.target.value)}
          className="rounded-lg px-3 py-2 text-sm outline-none"
          style={{ border: '1px solid var(--border)', background: 'var(--background)', color: 'var(--foreground)' }}>
          <option value="">Tous les rôles</option>
          {ROLES.map(r => <option key={r} value={r}>{ROLE_LABELS[r]}</option>)}
        </select>
        <select value={filterResult} onChange={e => setFilterResult(e.target.value)}
          className="rounded-lg px-3 py-2 text-sm outline-none"
          style={{ border: '1px solid var(--border)', background: 'var(--background)', color: 'var(--foreground)' }}>
          <option value="">Tous les résultats</option>
          <option value="succès">Succès</option>
          <option value="échec">Échec</option>
          <option value="refus">Refus</option>
        </select>
      </div>

      <div className="grid lg:grid-cols-3 gap-5">
        {/* Table */}
        <div className={`${selected ? 'lg:col-span-2' : 'lg:col-span-3'} rounded-xl overflow-hidden`} style={{ background: 'var(--card)', border: '1px solid var(--border)' }}>
          <table className="w-full">
            <thead>
              <tr style={{ borderBottom: '1px solid var(--border)', background: 'var(--muted)' }}>
                {['Date / Heure', 'Utilisateur', 'Rôle', 'Action', 'Dossier', 'Résultat'].map(h => (
                  <th key={h} className="px-4 py-3 text-left text-xs font-medium" style={{ color: 'var(--muted-foreground)' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((log, i) => {
                const rc = ROLE_COLORS[log.role]
                const rs = resultStyle(log.resultat)
                return (
                  <tr key={log.id}
                    className="cursor-pointer transition-colors hover:bg-muted"
                    style={{
                      borderBottom: i < filtered.length - 1 ? '1px solid var(--border)' : '',
                      background: selected === log.id ? 'var(--secondary)' : '',
                    }}
                    onClick={() => setSelected(selected === log.id ? null : log.id)}
                  >
                    <td className="px-4 py-3 text-xs font-mono whitespace-nowrap" style={{ color: 'var(--muted-foreground)' }}>{log.date}</td>
                    <td className="px-4 py-3 text-sm" style={{ color: 'var(--foreground)' }}>{log.utilisateur}</td>
                    <td className="px-4 py-3">
                      <span className="rounded-full px-2 py-0.5 text-xs" style={{ background: rc.bg, color: rc.text }}>
                        {ROLE_LABELS[log.role]}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-xs" style={{ color: 'var(--foreground)' }}>{log.action}</td>
                    <td className="px-4 py-3 text-xs font-mono" style={{ color: 'var(--muted-foreground)' }}>{log.dossier}</td>
                    <td className="px-4 py-3">
                      <span className="rounded-full px-2 py-0.5 text-xs font-medium" style={{ background: rs.bg, color: rs.color }}>
                        {log.resultat}
                      </span>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>

        {/* Detail panel */}
        {selected && selectedEntry && (
          <div className="rounded-xl p-5 space-y-4" style={{ background: 'var(--card)', border: '1px solid var(--border)' }}>
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-semibold" style={{ color: 'var(--foreground)' }}>Détails</h3>
              <button onClick={() => setSelected(null)} className="text-xs hover:opacity-70" style={{ color: 'var(--muted-foreground)' }}>✕ Fermer</button>
            </div>
            <div className="space-y-3">
              {[
                ['Date', selectedEntry.date],
                ['Utilisateur', selectedEntry.utilisateur],
                ['Rôle', ROLE_LABELS[selectedEntry.role]],
                ['Action', selectedEntry.action],
                ['Dossier', selectedEntry.dossier],
                ['Appareil', selectedEntry.appareil],
                ['Résultat', selectedEntry.resultat],
              ].map(([label, value]) => (
                <div key={label}>
                  <p className="text-xs" style={{ color: 'var(--muted-foreground)' }}>{label}</p>
                  <p className="text-sm font-medium mt-0.5" style={{ color: 'var(--foreground)' }}>{value}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
