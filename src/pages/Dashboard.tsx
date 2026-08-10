import { useNavigate } from 'react-router-dom'
import { activityLog, ROLE_COLORS, ROLE_LABELS } from '../data/mock'
import { useStore } from '../data/store'

export default function Dashboard() {
  const navigate = useNavigate()
  const { patients, documents, archives } = useStore()
  const pendingDocuments = documents.filter(document => document.statut === 'en_attente').length
  const statCards = [
    { label: 'Total patients', value: String(patients.length), delta: 'Dossiers enregistrés', color: 'var(--primary)', icon: PatientsIcon },
    { label: 'Dossiers actifs', value: String(patients.filter(patient => patient.statut === 'actif').length), delta: 'Prêts à consulter', color: '#1a73c0', icon: NewIcon },
    { label: 'Dossiers archivés', value: String(archives.filter(archive => archive.statut === 'archive').length), delta: 'Conservation numérique', color: '#6b1ab0', icon: ArchIcon },
    { label: 'Documents en attente', value: String(pendingDocuments), delta: 'À classer', color: '#e8870a', icon: DocIcon },
  ]
  const recent = patients.slice(0, 5)
  const recentActivity = activityLog.slice(0, 6)

  return (
    <div className="p-6 space-y-6 max-w-7xl mx-auto">

      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-semibold" style={{ color: 'var(--foreground)' }}>Tableau de bord</h1>
          <p className="text-sm mt-0.5" style={{ color: 'var(--muted-foreground)' }}>
            Bienvenue, Marie. Voici un aperçu de l'activité du système.
          </p>
        </div>
        <p className="text-xs" style={{ color: 'var(--muted-foreground)' }}>
          Mis à jour le 12 juillet 2025 à 09:00
        </p>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map(({ label, value, delta, color, icon: Icon }) => (
          <div key={label} className="rounded-xl p-5" style={{ background: 'var(--card)', border: '1px solid var(--border)' }}>
            <div className="flex items-start justify-between mb-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg" style={{ background: color + '18' }}>
                <Icon color={color} />
              </div>
            </div>
            <p className="text-2xl font-bold mb-0.5" style={{ color: 'var(--foreground)' }}>{value}</p>
            <p className="text-xs font-medium mb-1" style={{ color: 'var(--foreground)' }}>{label}</p>
            <p className="text-xs" style={{ color: 'var(--muted-foreground)' }}>{delta}</p>
          </div>
        ))}
      </div>

      {/* Alert */}
      <div className="flex items-start gap-3 rounded-xl px-5 py-4" style={{ background: '#fff8ec', border: '1px solid #f5d899' }}>
        <svg className="mt-0.5 flex-shrink-0" width="16" height="16" viewBox="0 0 24 24" fill="none">
          <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" stroke="#e8870a" strokeWidth="2"/>
          <line x1="12" y1="9" x2="12" y2="13" stroke="#e8870a" strokeWidth="2" strokeLinecap="round"/>
          <line x1="12" y1="17" x2="12.01" y2="17" stroke="#e8870a" strokeWidth="2" strokeLinecap="round"/>
        </svg>
        <div>
          <p className="text-sm font-medium" style={{ color: '#8b5e0a' }}>{pendingDocuments} document{pendingDocuments > 1 ? 's' : ''} en attente de classement</p>
          <p className="text-xs mt-0.5" style={{ color: '#a07020' }}>
            Ces documents ont été numérisés mais n'ont pas encore été associés à un dossier patient.{' '}
            <button onClick={() => navigate('/documents')} className="underline font-medium hover:opacity-70">
              Traiter maintenant
            </button>
          </p>
        </div>
      </div>

      <div className="grid lg:grid-cols-5 gap-6">

        {/* Recent patients */}
        <div className="lg:col-span-3 rounded-xl" style={{ background: 'var(--card)', border: '1px solid var(--border)' }}>
          <div className="flex items-center justify-between px-5 py-4" style={{ borderBottom: '1px solid var(--border)' }}>
            <h2 className="text-sm font-semibold" style={{ color: 'var(--foreground)' }}>Patients récents</h2>
            <button onClick={() => navigate('/patients')} className="text-xs font-medium hover:opacity-70" style={{ color: 'var(--primary)' }}>
              Voir tous →
            </button>
          </div>
          <div className="divide-y" style={{ borderColor: 'var(--border)' }}>
            {recent.map(p => (
              <div key={p.id}
                className="flex items-center gap-3 px-5 py-3 cursor-pointer transition-colors hover:bg-muted"
                onClick={() => navigate(`/dossiers/${p.id}`)}
              >
                <div className="flex h-8 w-8 items-center justify-center rounded-full text-xs font-semibold flex-shrink-0"
                  style={{ background: 'var(--secondary)', color: 'var(--primary)' }}>
                  {p.prenom[0]}{p.nom[0]}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium truncate" style={{ color: 'var(--foreground)' }}>{p.prenom} {p.nom}</p>
                  <p className="text-xs truncate" style={{ color: 'var(--muted-foreground)' }}>{p.numeroDossier} · {p.service}</p>
                </div>
                <StatusBadge statut={p.statut} />
              </div>
            ))}
          </div>
        </div>

        {/* Quick actions + Activity */}
        <div className="lg:col-span-2 space-y-4">
          <div className="rounded-xl p-5" style={{ background: 'var(--card)', border: '1px solid var(--border)' }}>
            <h2 className="text-sm font-semibold mb-4" style={{ color: 'var(--foreground)' }}>Raccourcis</h2>
            <div className="space-y-2">
              {[
                { label: 'Nouveau patient', to: '/patients/nouveau', color: 'var(--primary)' },
                { label: 'Rechercher un dossier', to: '/patients', color: '#1a73c0' },
                { label: 'Archiver un document', to: '/documents', color: '#6b1ab0' },
              ].map(a => (
                <button
                  key={a.label}
                  onClick={() => navigate(a.to)}
                  className="flex w-full items-center gap-3 rounded-lg px-3.5 py-2.5 text-sm font-medium transition-colors hover:opacity-90"
                  style={{ background: a.color + '14', color: a.color }}
                >
                  <span className="text-base">+</span>
                  {a.label}
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-xl" style={{ background: 'var(--card)', border: '1px solid var(--border)' }}>
            <div className="flex items-center justify-between px-4 py-3.5" style={{ borderBottom: '1px solid var(--border)' }}>
              <h2 className="text-sm font-semibold" style={{ color: 'var(--foreground)' }}>Activité récente</h2>
              <button onClick={() => navigate('/journal')} className="text-xs hover:opacity-70" style={{ color: 'var(--primary)' }}>Tout voir →</button>
            </div>
            <div className="divide-y" style={{ borderColor: 'var(--border)' }}>
              {recentActivity.map(log => {
                const rc = ROLE_COLORS[log.role]
                return (
                  <div key={log.id} className="px-4 py-2.5">
                    <div className="flex items-start justify-between gap-2">
                      <p className="text-xs font-medium leading-snug" style={{ color: 'var(--foreground)' }}>{log.action}</p>
                      <span className="text-xs flex-shrink-0" style={{ color: 'var(--muted-foreground)' }}>
                        {log.date.split(' ')[1]}
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5 mt-0.5">
                      <span className="text-xs" style={{ color: 'var(--muted-foreground)' }}>{log.utilisateur}</span>
                      <span className="rounded-full px-1.5 py-px text-[10px] font-medium" style={{ background: rc.bg, color: rc.text }}>
                        {ROLE_LABELS[log.role]}
                      </span>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Chart placeholder */}
      <div className="rounded-xl p-5" style={{ background: 'var(--card)', border: '1px solid var(--border)' }}>
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-sm font-semibold" style={{ color: 'var(--foreground)' }}>Évolution des dossiers — 2025</h2>
          <button onClick={() => navigate('/rapports')} className="text-xs hover:opacity-70" style={{ color: 'var(--primary)' }}>Rapport complet →</button>
        </div>
        <div className="flex items-end gap-2 h-32">
          {[65, 80, 72, 90, 110, 95, 143].map((v, i) => {
            const months = ['Jan', 'Fév', 'Mar', 'Avr', 'Mai', 'Jun', 'Jul']
            return (
              <div key={i} className="flex-1 flex flex-col items-center gap-1">
                <div className="w-full rounded-t-sm transition-all" style={{ height: `${(v / 143) * 100}%`, background: i === 6 ? 'var(--primary)' : 'var(--secondary)', minHeight: 8 }} />
                <span className="text-xs" style={{ color: 'var(--muted-foreground)' }}>{months[i]}</span>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}

function StatusBadge({ statut }: { statut: string }) {
  const map: Record<string, { label: string; bg: string; text: string }> = {
    actif:      { label: 'Actif',      bg: '#e8f3ee', text: '#1a6b47' },
    archive:    { label: 'Archivé',    bg: '#f0e8fd', text: '#6b1ab0' },
    en_attente: { label: 'En attente', bg: '#fff3e0', text: '#8b5e0a' },
  }
  const s = map[statut] ?? map.actif
  return <span className="rounded-full px-2 py-0.5 text-xs font-medium flex-shrink-0" style={{ background: s.bg, color: s.text }}>{s.label}</span>
}

function PatientsIcon({ color }: { color: string }) {
  return <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" stroke={color} strokeWidth="1.8"/><circle cx="9" cy="7" r="4" stroke={color} strokeWidth="1.8"/><path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" stroke={color} strokeWidth="1.8" strokeLinecap="round"/></svg>
}
function NewIcon({ color }: { color: string }) {
  return <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" stroke={color} strokeWidth="1.8"/><path d="M14 2v6h6M12 18v-6M9 15h6" stroke={color} strokeWidth="1.8" strokeLinecap="round"/></svg>
}
function ArchIcon({ color }: { color: string }) {
  return <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><rect x="2" y="3" width="20" height="5" rx="1" stroke={color} strokeWidth="1.8"/><path d="M4 8v11a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1V8" stroke={color} strokeWidth="1.8"/><path d="M10 12h4" stroke={color} strokeWidth="1.8" strokeLinecap="round"/></svg>
}
function DocIcon({ color }: { color: string }) {
  return <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" stroke={color} strokeWidth="1.8"/><path d="M14 2v6h6M16 13H8M16 17H8M10 9H8" stroke={color} strokeWidth="1.8" strokeLinecap="round"/></svg>
}
