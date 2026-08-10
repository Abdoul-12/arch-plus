import { useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { SERVICES } from '../data/mock'
import { useStore } from '../data/store'

const PAGE_SIZE = 6

export default function Patients() {
  const navigate = useNavigate()
  const [params] = useSearchParams()
  const { patients } = useStore()
  const [search, setSearch] = useState(params.get('q') ?? '')
  const [filterService, setFilterService] = useState('')
  const [filterStatut, setFilterStatut] = useState('')
  const [page, setPage] = useState(1)

  const filtered = patients.filter(p => {
    const q = search.toLowerCase()
    const matchSearch = !q || p.nom.toLowerCase().includes(q) || p.prenom.toLowerCase().includes(q) || p.numeroDossier.toLowerCase().includes(q) || p.telephone.includes(q)
    const matchService = !filterService || p.service === filterService
    const matchStatut = !filterStatut || p.statut === filterStatut
    return matchSearch && matchService && matchStatut
  })

  const totalPages = Math.ceil(filtered.length / PAGE_SIZE)
  const paged = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)

  const statutMap: Record<string, { label: string; bg: string; color: string }> = {
    actif:      { label: 'Actif',      bg: '#e8f3ee', color: '#1a6b47' },
    archive:    { label: 'Archivé',    bg: '#f0e8fd', color: '#6b1ab0' },
    en_attente: { label: 'En attente', bg: '#fff3e0', color: '#8b5e0a' },
  }

  return (
    <div className="p-6 space-y-5 max-w-7xl mx-auto">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-semibold" style={{ color: 'var(--foreground)' }}>Patients</h1>
          <p className="text-sm mt-0.5" style={{ color: 'var(--muted-foreground)' }}>{filtered.length} patient{filtered.length > 1 ? 's' : ''} trouvé{filtered.length > 1 ? 's' : ''}</p>
        </div>
        <button
          onClick={() => navigate('/patients/nouveau')}
          className="flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-medium hover:opacity-90"
          style={{ background: 'var(--primary)', color: 'var(--primary-foreground)' }}
        >
          <span>+</span> Nouveau patient
        </button>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-3 rounded-xl p-4" style={{ background: 'var(--card)', border: '1px solid var(--border)' }}>
        <div className="relative flex-1 min-w-48">
          <svg className="absolute left-3 top-1/2 -translate-y-1/2" width="14" height="14" viewBox="0 0 24 24" fill="none" style={{ color: 'var(--muted-foreground)' }}>
            <circle cx="11" cy="11" r="8" stroke="currentColor" strokeWidth="1.8"/><line x1="21" y1="21" x2="16.65" y2="16.65" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
          </svg>
          <input
            type="text"
            placeholder="Nom, prénom, n° dossier…"
            value={search}
            onChange={e => { setSearch(e.target.value); setPage(1) }}
            className="w-full rounded-lg pl-8 pr-3 py-2 text-sm outline-none"
            style={{ border: '1px solid var(--border)', background: 'var(--background)', color: 'var(--foreground)' }}
          />
        </div>
        <select
          value={filterService}
          onChange={e => { setFilterService(e.target.value); setPage(1) }}
          className="rounded-lg px-3 py-2 text-sm outline-none"
          style={{ border: '1px solid var(--border)', background: 'var(--background)', color: 'var(--foreground)' }}
        >
          <option value="">Tous les services</option>
          {SERVICES.map(s => <option key={s} value={s}>{s}</option>)}
        </select>
        <select
          value={filterStatut}
          onChange={e => { setFilterStatut(e.target.value); setPage(1) }}
          className="rounded-lg px-3 py-2 text-sm outline-none"
          style={{ border: '1px solid var(--border)', background: 'var(--background)', color: 'var(--foreground)' }}
        >
          <option value="">Tous les statuts</option>
          <option value="actif">Actif</option>
          <option value="archive">Archivé</option>
          <option value="en_attente">En attente</option>
        </select>
        {(search || filterService || filterStatut) && (
          <button onClick={() => { setSearch(''); setFilterService(''); setFilterStatut(''); setPage(1) }}
            className="rounded-lg px-3 py-2 text-sm hover:opacity-70"
            style={{ color: 'var(--muted-foreground)', border: '1px solid var(--border)', background: 'var(--background)' }}>
            Réinitialiser
          </button>
        )}
      </div>

      {/* Table */}
      <div className="rounded-xl overflow-hidden" style={{ background: 'var(--card)', border: '1px solid var(--border)' }}>
        {paged.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 gap-2">
            <svg width="40" height="40" viewBox="0 0 24 24" fill="none" style={{ color: 'var(--border)' }}>
              <circle cx="11" cy="11" r="8" stroke="currentColor" strokeWidth="1.5"/><line x1="21" y1="21" x2="16.65" y2="16.65" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
            <p className="text-sm font-medium" style={{ color: 'var(--muted-foreground)' }}>Aucun patient trouvé</p>
            <p className="text-xs" style={{ color: 'var(--muted-foreground)' }}>Modifiez vos filtres ou créez un nouveau dossier.</p>
          </div>
        ) : (
          <table className="w-full">
            <thead>
              <tr style={{ borderBottom: '1px solid var(--border)', background: 'var(--muted)' }}>
                {['N° Dossier', 'Nom complet', 'Naissance', 'Sexe', 'Téléphone', 'Service', 'Statut', 'Dernière MàJ', 'Actions'].map(h => (
                  <th key={h} className="px-4 py-3 text-left text-xs font-medium" style={{ color: 'var(--muted-foreground)' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {paged.map((p, i) => {
                const s = statutMap[p.statut]
                return (
                  <tr
                    key={p.id}
                    className="cursor-pointer transition-colors hover:bg-muted"
                    style={{ borderBottom: i < paged.length - 1 ? '1px solid var(--border)' : '' }}
                    onClick={() => navigate(`/dossiers/${p.id}`)}
                  >
                    <td className="px-4 py-3 text-xs font-mono" style={{ color: 'var(--muted-foreground)' }}>{p.numeroDossier}</td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2.5">
                        <div className="flex h-7 w-7 items-center justify-center rounded-full text-xs font-semibold flex-shrink-0"
                          style={{ background: 'var(--secondary)', color: 'var(--primary)' }}>
                          {p.prenom[0]}{p.nom[0]}
                        </div>
                        <span className="text-sm font-medium" style={{ color: 'var(--foreground)' }}>{p.prenom} {p.nom}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-xs" style={{ color: 'var(--muted-foreground)' }}>
                      {new Date(p.dateNaissance).toLocaleDateString('fr-FR')}
                    </td>
                    <td className="px-4 py-3 text-xs" style={{ color: 'var(--muted-foreground)' }}>
                      {p.sexe === 'F' ? 'Femme' : 'Homme'}
                    </td>
                    <td className="px-4 py-3 text-xs" style={{ color: 'var(--muted-foreground)' }}>{p.telephone}</td>
                    <td className="px-4 py-3 text-xs" style={{ color: 'var(--muted-foreground)' }}>{p.service}</td>
                    <td className="px-4 py-3">
                      <span className="rounded-full px-2.5 py-1 text-xs font-medium" style={{ background: s.bg, color: s.color }}>{s.label}</span>
                    </td>
                    <td className="px-4 py-3 text-xs" style={{ color: 'var(--muted-foreground)' }}>
                      {new Date(p.derniereMaj).toLocaleDateString('fr-FR')}
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex gap-1" onClick={e => e.stopPropagation()}>
                        <button className="rounded px-2 py-1 text-xs hover:opacity-70" style={{ color: 'var(--primary)', background: 'var(--secondary)' }}
                          onClick={() => navigate(`/dossiers/${p.id}`)}>
                          Ouvrir
                        </button>
                      </div>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex items-center justify-between px-4 py-3" style={{ borderTop: '1px solid var(--border)' }}>
            <p className="text-xs" style={{ color: 'var(--muted-foreground)' }}>
              Page {page} sur {totalPages} · {filtered.length} résultats
            </p>
            <div className="flex gap-1">
              <button
                disabled={page === 1}
                onClick={() => setPage(p => p - 1)}
                className="rounded px-3 py-1.5 text-xs disabled:opacity-40 hover:bg-muted"
                style={{ border: '1px solid var(--border)', color: 'var(--foreground)' }}
              >← Précédent</button>
              <button
                disabled={page === totalPages}
                onClick={() => setPage(p => p + 1)}
                className="rounded px-3 py-1.5 text-xs disabled:opacity-40 hover:bg-muted"
                style={{ border: '1px solid var(--border)', color: 'var(--foreground)' }}
              >Suivant →</button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
