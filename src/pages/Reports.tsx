import { useState } from 'react'
import { useStore } from '../data/store'

const MONTHS = ['Jan', 'Fév', 'Mar', 'Avr', 'Mai', 'Jun', 'Jul', 'Aoû', 'Sep', 'Oct', 'Nov', 'Déc']
const dossierData = [520, 580, 610, 650, 700, 740, 810, 860, 910, 970, 1020, 1090]
const archivesData = [30, 42, 38, 55, 48, 62, 70, 68, 75, 80, 88, 95]

const serviceStats = [
  { service: 'Médecine interne', count: 412, pct: 82 },
  { service: 'Chirurgie', count: 287, pct: 65 },
  { service: 'Pédiatrie', count: 310, pct: 78 },
  { service: 'Cardiologie', count: 198, pct: 91 },
  { service: 'Gynécologie', count: 256, pct: 70 },
  { service: 'Urgences', count: 534, pct: 55 },
]

export default function Reports() {
  const { patients, documents, archives, users } = useStore()
  const [period, setPeriod] = useState('2025')
  const [exporting, setExporting] = useState(false)
  const [exported, setExported] = useState(false)

  const maxDossier = Math.max(...dossierData)
  const maxArchive = Math.max(...archivesData)

  const handleExport = async () => {
    setExporting(true)
    await new Promise(r => setTimeout(r, 1200))
    window.print()
    setExporting(false)
    setExported(true)
    setTimeout(() => setExported(false), 3000)
  }

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h1 className="text-xl font-semibold" style={{ color: 'var(--foreground)' }}>Rapports et statistiques</h1>
          <p className="text-sm mt-0.5" style={{ color: 'var(--muted-foreground)' }}>Vue d'ensemble de l'activité du système</p>
        </div>
        <div className="flex items-center gap-3">
          <select value={period} onChange={e => setPeriod(e.target.value)}
            className="rounded-lg px-3 py-2 text-sm outline-none"
            style={{ border: '1px solid var(--border)', background: 'var(--card)', color: 'var(--foreground)' }}>
            <option value="2025">2025</option>
            <option value="2024">2024</option>
            <option value="2023">2023</option>
          </select>
          <button onClick={handleExport} disabled={exporting}
            className="flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium hover:opacity-90 disabled:opacity-60"
            style={{ background: exported ? '#1a6b47' : 'var(--primary)', color: 'var(--primary-foreground)' }}>
            {exporting ? (
              <><svg className="animate-spin" width="14" height="14" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="10" stroke="rgba(255,255,255,.3)" strokeWidth="3"/><path d="M12 2a10 10 0 0 1 10 10" stroke="white" strokeWidth="3" strokeLinecap="round"/></svg>Export…</>
            ) : exported ? '✓ Exporté' : '↓ Export PDF'}
          </button>
        </div>
      </div>

      {/* KPI row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Total dossiers', value: '2 847', sub: '+143 ce mois', color: 'var(--primary)' },
          { label: 'Documents archivés', value: String(documents.length), sub: 'Documents enregistrés', color: '#1a73c0' },
          { label: 'Patients', value: String(patients.length), sub: 'Dossiers patients', color: 'var(--primary)' },
          { label: 'Archives actives', value: String(archives.filter(a => a.statut === 'archive').length), sub: 'Dossiers conservés', color: '#6b1ab0' },
          { label: 'Utilisateurs actifs', value: String(users.filter(u => u.actif).length), sub: 'Comptes autorisés', color: '#e8870a' },
          { label: 'Taux dossiers complets', value: '74%', sub: 'Cible : 90%', color: '#6b1ab0' },
          { label: 'Restaurations récentes', value: '3', sub: 'Ces 30 derniers jours', color: '#e8870a' },
        ].map(({ label, value, sub, color }) => (
          <div key={label} className="rounded-xl p-5" style={{ background: 'var(--card)', border: '1px solid var(--border)' }}>
            <p className="text-2xl font-bold" style={{ color }}>{value}</p>
            <p className="text-xs font-medium mt-0.5" style={{ color: 'var(--foreground)' }}>{label}</p>
            <p className="text-xs mt-1" style={{ color: 'var(--muted-foreground)' }}>{sub}</p>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Dossiers chart */}
        <div className="rounded-xl p-5" style={{ background: 'var(--card)', border: '1px solid var(--border)' }}>
          <h2 className="text-sm font-semibold mb-5" style={{ color: 'var(--foreground)' }}>Évolution des dossiers — {period}</h2>
          <div className="flex items-end gap-1.5 h-36">
            {dossierData.map((v, i) => (
              <div key={i} className="flex-1 flex flex-col items-center gap-1">
                <div className="w-full rounded-t-sm" style={{ height: `${(v / maxDossier) * 100}%`, background: i === 6 ? 'var(--primary)' : 'var(--secondary)', minHeight: 6 }} />
                <span className="text-xs" style={{ color: 'var(--muted-foreground)', fontSize: 9 }}>{MONTHS[i]}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Archives chart */}
        <div className="rounded-xl p-5" style={{ background: 'var(--card)', border: '1px solid var(--border)' }}>
          <h2 className="text-sm font-semibold mb-5" style={{ color: 'var(--foreground)' }}>Archivages par mois — {period}</h2>
          <div className="flex items-end gap-1.5 h-36">
            {archivesData.map((v, i) => (
              <div key={i} className="flex-1 flex flex-col items-center gap-1">
                <div className="w-full rounded-t-sm" style={{ height: `${(v / maxArchive) * 100}%`, background: '#1a73c020', borderTop: '2px solid #1a73c0', minHeight: 6 }} />
                <span className="text-xs" style={{ color: 'var(--muted-foreground)', fontSize: 9 }}>{MONTHS[i]}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Service breakdown */}
      <div className="rounded-xl p-5" style={{ background: 'var(--card)', border: '1px solid var(--border)' }}>
        <h2 className="text-sm font-semibold mb-5" style={{ color: 'var(--foreground)' }}>Activité par service</h2>
        <div className="space-y-3">
          {serviceStats.map(s => (
            <div key={s.service}>
              <div className="flex items-center justify-between mb-1">
                <span className="text-sm" style={{ color: 'var(--foreground)' }}>{s.service}</span>
                <div className="flex items-center gap-3">
                  <span className="text-xs" style={{ color: 'var(--muted-foreground)' }}>{s.count} dossiers</span>
                  <span className="text-xs font-semibold w-8 text-right" style={{ color: 'var(--primary)' }}>{s.pct}%</span>
                </div>
              </div>
              <div className="h-2 rounded-full overflow-hidden" style={{ background: 'var(--muted)' }}>
                <div className="h-full rounded-full transition-all duration-500"
                  style={{ width: `${s.pct}%`, background: s.pct >= 80 ? 'var(--primary)' : s.pct >= 60 ? '#1a73c0' : '#e8870a' }} />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Usage table */}
      <div className="rounded-xl overflow-hidden" style={{ background: 'var(--card)', border: '1px solid var(--border)' }}>
        <div className="px-5 py-4" style={{ borderBottom: '1px solid var(--border)' }}>
          <h2 className="text-sm font-semibold" style={{ color: 'var(--foreground)' }}>Utilisation de l'application</h2>
        </div>
        <table className="w-full">
          <thead>
            <tr style={{ borderBottom: '1px solid var(--border)', background: 'var(--muted)' }}>
              {['Métrique', 'Valeur', 'Période', 'Tendance'].map(h => (
                <th key={h} className="px-4 py-3 text-left text-xs font-medium" style={{ color: 'var(--muted-foreground)' }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {[
              ['Connexions', '1 248', 'Ce mois', '↑ +12%'],
              ['Dossiers créés', '143', 'Ce mois', '↑ +8%'],
              ['Documents ajoutés', '412', 'Ce mois', '↑ +5%'],
              ['Archivages', '28', 'Ce mois', '↓ -3%'],
              ['Utilisateurs actifs', '7', 'Aujourd\'hui', '→ stable'],
            ].map(([metric, value, period, trend], i) => (
              <tr key={metric} className="hover:bg-muted transition-colors"
                style={{ borderBottom: i < 4 ? '1px solid var(--border)' : '' }}>
                <td className="px-4 py-3 text-sm" style={{ color: 'var(--foreground)' }}>{metric}</td>
                <td className="px-4 py-3 text-sm font-semibold" style={{ color: 'var(--primary)' }}>{value}</td>
                <td className="px-4 py-3 text-xs" style={{ color: 'var(--muted-foreground)' }}>{period}</td>
                <td className="px-4 py-3 text-xs" style={{ color: trend.startsWith('↑') ? '#1a6b47' : trend.startsWith('↓') ? '#c0392b' : '#888' }}>{trend}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
