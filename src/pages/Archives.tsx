import { useState } from 'react'
import { SERVICES } from '../data/mock'
import { useStore } from '../data/store'

export default function Archives() {
  const { archives, restoreArchive, verifyArchive } = useStore()
  const [search, setSearch] = useState('')
  const [filterService, setFilterService] = useState('')
  const [filterStatut, setFilterStatut] = useState('')
  const [restoreId, setRestoreId] = useState<string | null>(null)

  const filtered = archives.filter(a => {
    const q = search.toLowerCase()
    const ms = !q || a.patient.toLowerCase().includes(q) || a.numeroDossier.toLowerCase().includes(q)
    const msv = !filterService || a.service === filterService
    const mst = !filterStatut || a.statut === filterStatut
    return ms && msv && mst
  })

  const entry = archives.find(a => a.id === restoreId)

  const exportReport = () => {
    const rows = [['Dossier', 'Patient', 'Service', 'Date', 'Statut'], ...filtered.map(a => [a.numeroDossier, a.patient, a.service, a.dateArchivage, a.statut])]
    const blob = new Blob([rows.map(row => row.map(cell => `"${cell}"`).join(';')).join('\n')], { type: 'text/csv;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a'); link.href = url; link.download = `rapport-archives-${new Date().toISOString().slice(0, 10)}.csv`; link.click(); URL.revokeObjectURL(url)
  }

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-semibold" style={{ color: 'var(--foreground)' }}>Archives</h1>
          <p className="text-sm mt-0.5" style={{ color: 'var(--muted-foreground)' }}>Gestion et conservation des dossiers archivés</p>
        </div>
        <button onClick={exportReport} className="flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-medium hover:opacity-90"
          style={{ background: 'var(--secondary)', color: 'var(--primary)', border: '1px solid var(--border)' }}>
          ↓ Exporter rapport
        </button>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-3 rounded-xl p-4" style={{ background: 'var(--card)', border: '1px solid var(--border)' }}>
        <div className="relative flex-1 min-w-44">
          <svg className="absolute left-3 top-1/2 -translate-y-1/2" width="13" height="13" viewBox="0 0 24 24" fill="none" style={{ color: 'var(--muted-foreground)' }}>
            <circle cx="11" cy="11" r="8" stroke="currentColor" strokeWidth="1.8"/><line x1="21" y1="21" x2="16.65" y2="16.65" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
          </svg>
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Patient, numéro…"
            className="w-full rounded-lg pl-8 pr-3 py-2 text-sm outline-none"
            style={{ border: '1px solid var(--border)', background: 'var(--background)', color: 'var(--foreground)' }} />
        </div>
        <select value={filterService} onChange={e => setFilterService(e.target.value)}
          className="rounded-lg px-3 py-2 text-sm outline-none"
          style={{ border: '1px solid var(--border)', background: 'var(--background)', color: 'var(--foreground)' }}>
          <option value="">Tous les services</option>
          {SERVICES.map(s => <option key={s}>{s}</option>)}
        </select>
        <select value={filterStatut} onChange={e => setFilterStatut(e.target.value)}
          className="rounded-lg px-3 py-2 text-sm outline-none"
          style={{ border: '1px solid var(--border)', background: 'var(--background)', color: 'var(--foreground)' }}>
          <option value="">Tous les statuts</option>
          <option value="archive">Archivé</option>
          <option value="restaure">Restauré</option>
        </select>
      </div>

      {/* Table */}
      <div className="rounded-xl overflow-hidden" style={{ background: 'var(--card)', border: '1px solid var(--border)' }}>
        <table className="w-full">
          <thead>
            <tr style={{ borderBottom: '1px solid var(--border)', background: 'var(--muted)' }}>
              {['N° Dossier', 'Patient', 'Service', 'Date archivage', 'Auteur', 'Motif', 'Conservation', 'Intégrité', 'Statut', 'Actions'].map(h => (
                <th key={h} className="px-4 py-3 text-left text-xs font-medium" style={{ color: 'var(--muted-foreground)' }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map((a, i) => (
              <tr key={a.id} className="hover:bg-muted transition-colors"
                style={{ borderBottom: i < filtered.length - 1 ? '1px solid var(--border)' : '' }}>
                <td className="px-4 py-3 text-xs font-mono" style={{ color: 'var(--muted-foreground)' }}>{a.numeroDossier}</td>
                <td className="px-4 py-3 text-sm font-medium" style={{ color: 'var(--foreground)' }}>{a.patient}</td>
                <td className="px-4 py-3 text-xs" style={{ color: 'var(--muted-foreground)' }}>{a.service}</td>
                <td className="px-4 py-3 text-xs" style={{ color: 'var(--muted-foreground)' }}>
                  {new Date(a.dateArchivage).toLocaleDateString('fr-FR')}
                </td>
                <td className="px-4 py-3 text-xs" style={{ color: 'var(--muted-foreground)' }}>{a.auteur}</td>
                <td className="px-4 py-3 text-xs" style={{ color: 'var(--muted-foreground)' }}>{a.motif}</td>
                <td className="px-4 py-3 text-xs" style={{ color: 'var(--muted-foreground)' }}>{a.dureeConservation}</td>
                <td className="px-4 py-3">
                  {a.integrite === 'ok' ? (
                    <span className="rounded-full px-2 py-0.5 text-xs" style={{ background: '#e8f3ee', color: '#1a6b47' }}>✓ OK</span>
                  ) : (
                    <span className="rounded-full px-2 py-0.5 text-xs" style={{ background: '#fff3e0', color: '#8b5e0a' }}>⚠ Vérifier</span>
                  )}
                </td>
                <td className="px-4 py-3">
                  <span className="rounded-full px-2.5 py-1 text-xs font-medium"
                    style={{ background: a.statut === 'archive' ? '#f0e8fd' : '#e8f3ee', color: a.statut === 'archive' ? '#6b1ab0' : '#1a6b47' }}>
                    {a.statut === 'archive' ? 'Archivé' : 'Restauré'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  {a.integrite === 'warning' && <button onClick={() => verifyArchive(a.id)} className="rounded px-2 py-1 text-xs hover:opacity-70 mr-1" style={{ background: '#fff3e0', color: '#8b5e0a' }}>Vérifier</button>}
                  {a.statut === 'archive' && (
                    <button onClick={() => setRestoreId(a.id)}
                      className="rounded px-2 py-1 text-xs hover:opacity-70"
                      style={{ background: 'var(--secondary)', color: 'var(--primary)' }}>
                      Restaurer
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Restore confirm */}
      {restoreId && entry && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ background: 'rgba(0,0,0,0.4)' }}>
          <div className="w-full max-w-sm rounded-2xl p-6 shadow-xl" style={{ background: 'var(--card)' }}>
            <div className="flex h-12 w-12 items-center justify-center rounded-full mx-auto mb-4" style={{ background: 'var(--secondary)' }}>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" stroke="var(--primary)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/><path d="M3 3v5h5" stroke="var(--primary)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
            </div>
            <h3 className="text-center text-base font-semibold mb-2" style={{ color: 'var(--foreground)' }}>Restaurer ce dossier ?</h3>
            <p className="text-center text-sm mb-6" style={{ color: 'var(--muted-foreground)' }}>
              Le dossier <strong>{entry.numeroDossier}</strong> ({entry.patient}) sera restauré et rendu actif.
            </p>
            <div className="flex gap-3">
              <button onClick={() => setRestoreId(null)} className="flex-1 rounded-lg py-2 text-sm hover:opacity-70"
                style={{ border: '1px solid var(--border)', color: 'var(--muted-foreground)' }}>Annuler</button>
              <button onClick={() => { if (restoreId) restoreArchive(restoreId); setRestoreId(null) }}
                className="flex-1 rounded-lg py-2 text-sm font-medium hover:opacity-90"
                style={{ background: 'var(--primary)', color: 'var(--primary-foreground)' }}>
                Confirmer
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
