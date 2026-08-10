import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ROLE_LABELS, ROLE_COLORS, SERVICES, type User, type Role } from '../data/mock'
import { useStore } from '../data/store'

const ROLES: { value: Role; label: string }[] = [
  { value: 'administrateur', label: 'Administrateur' },
  { value: 'medecin', label: 'Médecin' },
  { value: 'secretaire', label: 'Secrétaire médicale' },
  { value: 'archives', label: 'Personnel des archives' },
  { value: 'direction', label: 'Direction' },
]

export default function Users() {
  const navigate = useNavigate()
  const { users, toggleUser, updateUser, deleteUser, currentUser } = useStore()
  const [search, setSearch] = useState('')
  const [filterRole, setFilterRole] = useState('')
  const [confirmDeactivate, setConfirmDeactivate] = useState<User | null>(null)
  const [resetPw, setResetPw] = useState<User | null>(null)

  const filtered = users.filter(u => {
    const q = search.toLowerCase()
    const ms = !q || u.nom.toLowerCase().includes(q) || u.prenom.toLowerCase().includes(q) || u.email.toLowerCase().includes(q)
    const mr = !filterRole || u.role === filterRole
    return ms && mr
  })

  const toggle = (id: string) => {
    toggleUser(id)
    setConfirmDeactivate(null)
  }

  const edit = (user: User) => {
    const service = window.prompt('Service de l’utilisateur', user.service)
    if (service === null) return
    updateUser({ ...user, service })
  }

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-semibold" style={{ color: 'var(--foreground)' }}>Gestion des utilisateurs</h1>
          <p className="text-sm mt-0.5" style={{ color: 'var(--muted-foreground)' }}>{users.filter(u => u.actif).length} utilisateurs actifs</p>
        </div>
        <button onClick={() => navigate('/utilisateurs/nouveau')}
          className="flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-medium hover:opacity-90"
          style={{ background: 'var(--primary)', color: 'var(--primary-foreground)' }}>
          + Nouveau compte
        </button>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-3 rounded-xl p-4" style={{ background: 'var(--card)', border: '1px solid var(--border)' }}>
        <div className="relative flex-1 min-w-44">
          <svg className="absolute left-3 top-1/2 -translate-y-1/2" width="13" height="13" viewBox="0 0 24 24" fill="none" style={{ color: 'var(--muted-foreground)' }}>
            <circle cx="11" cy="11" r="8" stroke="currentColor" strokeWidth="1.8"/><line x1="21" y1="21" x2="16.65" y2="16.65" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
          </svg>
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Nom, e-mail…"
            className="w-full rounded-lg pl-8 pr-3 py-2 text-sm outline-none"
            style={{ border: '1px solid var(--border)', background: 'var(--background)', color: 'var(--foreground)' }} />
        </div>
        <select value={filterRole} onChange={e => setFilterRole(e.target.value)}
          className="rounded-lg px-3 py-2 text-sm outline-none"
          style={{ border: '1px solid var(--border)', background: 'var(--background)', color: 'var(--foreground)' }}>
          <option value="">Tous les rôles</option>
          {ROLES.map(r => <option key={r.value} value={r.value}>{r.label}</option>)}
        </select>
      </div>

      {/* Table */}
      <div className="rounded-xl overflow-hidden" style={{ background: 'var(--card)', border: '1px solid var(--border)' }}>
        <table className="w-full">
          <thead>
            <tr style={{ borderBottom: '1px solid var(--border)', background: 'var(--muted)' }}>
              {['Utilisateur', 'Rôle', 'Service', 'Dernière connexion', 'Statut', 'Actions'].map(h => (
                <th key={h} className="px-4 py-3 text-left text-xs font-medium" style={{ color: 'var(--muted-foreground)' }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map((u, i) => {
              const rc = ROLE_COLORS[u.role]
              return (
                <tr key={u.id} className="hover:bg-muted transition-colors"
                  style={{ borderBottom: i < filtered.length - 1 ? '1px solid var(--border)' : '' }}>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div className="flex h-8 w-8 items-center justify-center rounded-full text-xs font-semibold flex-shrink-0"
                        style={{ background: rc.bg, color: rc.text }}>
                        {u.prenom[0]}{u.nom[0]}
                      </div>
                      <div>
                        <p className="text-sm font-medium" style={{ color: 'var(--foreground)' }}>{u.prenom} {u.nom}</p>
                        <p className="text-xs" style={{ color: 'var(--muted-foreground)' }}>{u.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <span className="rounded-full px-2.5 py-1 text-xs font-medium" style={{ background: rc.bg, color: rc.text }}>
                      {ROLE_LABELS[u.role]}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-xs" style={{ color: 'var(--muted-foreground)' }}>{u.service}</td>
                  <td className="px-4 py-3 text-xs" style={{ color: 'var(--muted-foreground)' }}>{u.derniereConnexion}</td>
                  <td className="px-4 py-3">
                    <span className="rounded-full px-2.5 py-1 text-xs font-medium"
                      style={{ background: u.actif ? '#e8f3ee' : '#f5f5f5', color: u.actif ? '#1a6b47' : '#888' }}>
                      {u.actif ? 'Actif' : 'Inactif'}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex gap-1">
                      <button onClick={() => edit(u)} className="rounded px-2 py-1 text-xs hover:opacity-70"
                        style={{ color: 'var(--primary)', background: 'var(--secondary)' }}>
                        Modifier
                      </button>
                      <button onClick={() => setResetPw(u)}
                        className="rounded px-2 py-1 text-xs hover:opacity-70"
                        style={{ color: '#1a73c0', background: '#e8f0fd' }}>
                        Réinit. MdP
                      </button>
                      <button onClick={() => setConfirmDeactivate(u)}
                        className="rounded px-2 py-1 text-xs hover:opacity-70"
                        style={{ color: u.actif ? '#c0392b' : '#1a6b47', background: u.actif ? '#fde8e8' : '#e8f3ee' }}>
                        {u.actif ? 'Désactiver' : 'Activer'}
                      </button>
                      {u.id !== currentUser?.id && <button onClick={() => { if (window.confirm(`Supprimer le compte de ${u.prenom} ${u.nom} ?`)) deleteUser(u.id) }} className="rounded px-2 py-1 text-xs hover:opacity-70" style={{ color: '#c0392b', background: '#fde8e8' }}>Supprimer</button>}
                    </div>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>

      {/* Deactivate confirm */}
      {confirmDeactivate && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ background: 'rgba(0,0,0,0.4)' }}>
          <div className="w-full max-w-sm rounded-2xl p-6 shadow-xl" style={{ background: 'var(--card)' }}>
            <h3 className="text-base font-semibold mb-2" style={{ color: 'var(--foreground)' }}>
              {confirmDeactivate.actif ? 'Désactiver' : 'Activer'} ce compte ?
            </h3>
            <p className="text-sm mb-6" style={{ color: 'var(--muted-foreground)' }}>
              Le compte de <strong>{confirmDeactivate.prenom} {confirmDeactivate.nom}</strong> sera {confirmDeactivate.actif ? 'désactivé. L\'utilisateur ne pourra plus se connecter.' : 'réactivé.'} Cette action est réversible.
            </p>
            <div className="flex gap-3">
              <button onClick={() => setConfirmDeactivate(null)} className="flex-1 rounded-lg py-2 text-sm hover:opacity-70"
                style={{ border: '1px solid var(--border)', color: 'var(--muted-foreground)' }}>Annuler</button>
              <button onClick={() => toggle(confirmDeactivate.id)}
                className="flex-1 rounded-lg py-2 text-sm font-medium hover:opacity-90"
                style={{ background: confirmDeactivate.actif ? '#c0392b' : 'var(--primary)', color: 'white' }}>
                Confirmer
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Reset PW confirm */}
      {resetPw && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ background: 'rgba(0,0,0,0.4)' }}>
          <div className="w-full max-w-sm rounded-2xl p-6 shadow-xl" style={{ background: 'var(--card)' }}>
            <h3 className="text-base font-semibold mb-2" style={{ color: 'var(--foreground)' }}>Réinitialiser le mot de passe ?</h3>
            <p className="text-sm mb-6" style={{ color: 'var(--muted-foreground)' }}>
              Un nouveau mot de passe provisoire sera envoyé par e-mail à <strong>{resetPw.email}</strong>.
            </p>
            <div className="flex gap-3">
              <button onClick={() => setResetPw(null)} className="flex-1 rounded-lg py-2 text-sm hover:opacity-70"
                style={{ border: '1px solid var(--border)', color: 'var(--muted-foreground)' }}>Annuler</button>
              <button onClick={() => setResetPw(null)}
                className="flex-1 rounded-lg py-2 text-sm font-medium hover:opacity-90"
                style={{ background: '#1a73c0', color: 'white' }}>
                Envoyer
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
