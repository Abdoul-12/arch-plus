import { useEffect, useState } from 'react'
import { ROLE_LABELS, ROLE_COLORS, type Role } from '../data/mock'

const PERMISSIONS = [
  { key: 'consulter', label: 'Consulter' },
  { key: 'creer', label: 'Créer' },
  { key: 'modifier', label: 'Modifier' },
  { key: 'archiver', label: 'Archiver' },
  { key: 'restaurer', label: 'Restaurer' },
  { key: 'telecharger', label: 'Télécharger' },
  { key: 'exporter', label: 'Exporter' },
  { key: 'administrer', label: 'Administrer' },
]

const ROLES: Role[] = ['administrateur', 'medecin', 'secretaire', 'archives', 'direction']

type Matrix = Record<Role, Record<string, boolean>>

const initialMatrix: Matrix = {
  administrateur: { consulter: true, creer: true, modifier: true, archiver: true, restaurer: true, telecharger: true, exporter: true, administrer: true },
  medecin:        { consulter: true, creer: false, modifier: false, archiver: false, restaurer: false, telecharger: true, exporter: false, administrer: false },
  secretaire:     { consulter: true, creer: true, modifier: true, archiver: false, restaurer: false, telecharger: true, exporter: false, administrer: false },
  archives:       { consulter: true, creer: false, modifier: false, archiver: true, restaurer: true, telecharger: true, exporter: true, administrer: false },
  direction:      { consulter: true, creer: false, modifier: false, archiver: false, restaurer: false, telecharger: false, exporter: true, administrer: false },
}

export default function Roles() {
  const [matrix, setMatrix] = useState<Matrix>(() => { try { return JSON.parse(localStorage.getItem('archplus.permissions') || '') } catch { return initialMatrix } })
  const [saved, setSaved] = useState(false)
  useEffect(() => localStorage.setItem('archplus.permissions', JSON.stringify(matrix)), [matrix])

  const toggle = (role: Role, perm: string) => {
    if (role === 'administrateur') return
    setMatrix(m => ({
      ...m,
      [role]: { ...m[role], [perm]: !m[role][perm] },
    }))
  }

  const save = async () => {
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  return (
    <div className="p-6 max-w-6xl mx-auto space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-semibold" style={{ color: 'var(--foreground)' }}>Rôles et permissions</h1>
          <p className="text-sm mt-0.5" style={{ color: 'var(--muted-foreground)' }}>Définissez les accès par rôle utilisateur</p>
        </div>
        <button onClick={save}
          className="rounded-lg px-4 py-2.5 text-sm font-medium hover:opacity-90"
          style={{ background: saved ? '#1a6b47' : 'var(--primary)', color: 'var(--primary-foreground)' }}>
          {saved ? '✓ Enregistré' : 'Enregistrer les modifications'}
        </button>
      </div>

      <div className="rounded-xl px-4 py-3 text-sm" style={{ background: '#e8f0fd', border: '1px solid #b8d0f5', color: '#1a4bc0' }}>
        ℹ Les permissions de l'Administrateur sont fixes et ne peuvent pas être modifiées.
        Modifier les permissions d'un rôle affecte immédiatement tous les utilisateurs ayant ce rôle.
      </div>

      {/* Matrix table */}
      <div className="rounded-xl overflow-hidden" style={{ background: 'var(--card)', border: '1px solid var(--border)' }}>
        <table className="w-full">
          <thead>
            <tr style={{ borderBottom: '1px solid var(--border)', background: 'var(--muted)' }}>
              <th className="px-4 py-3 text-left text-xs font-medium" style={{ color: 'var(--muted-foreground)' }}>Permission</th>
              {ROLES.map(role => {
                const rc = ROLE_COLORS[role]
                return (
                  <th key={role} className="px-4 py-3 text-center text-xs font-medium">
                    <span className="rounded-full px-2.5 py-1" style={{ background: rc.bg, color: rc.text }}>
                      {ROLE_LABELS[role]}
                    </span>
                  </th>
                )
              })}
            </tr>
          </thead>
          <tbody>
            {PERMISSIONS.map((perm, i) => (
              <tr key={perm.key} className="hover:bg-muted transition-colors"
                style={{ borderBottom: i < PERMISSIONS.length - 1 ? '1px solid var(--border)' : '' }}>
                <td className="px-4 py-3 text-sm font-medium" style={{ color: 'var(--foreground)' }}>{perm.label}</td>
                {ROLES.map(role => {
                  const checked = matrix[role][perm.key]
                  const isAdmin = role === 'administrateur'
                  return (
                    <td key={role} className="px-4 py-3 text-center">
                      <button
                        onClick={() => toggle(role, perm.key)}
                        disabled={isAdmin}
                        className="mx-auto flex h-5 w-9 items-center rounded-full transition-all duration-200 disabled:cursor-default"
                        style={{
                          background: checked ? 'var(--primary)' : 'var(--muted)',
                          padding: '2px',
                          opacity: isAdmin ? 0.7 : 1,
                        }}
                      >
                        <div className="h-4 w-4 rounded-full bg-white shadow-sm transition-all duration-200"
                          style={{ transform: checked ? 'translateX(16px)' : 'translateX(0)' }} />
                      </button>
                    </td>
                  )
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Legend */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {PERMISSIONS.map(p => (
          <div key={p.key} className="rounded-lg px-3 py-2" style={{ background: 'var(--muted)' }}>
            <p className="text-xs font-medium" style={{ color: 'var(--foreground)' }}>{p.label}</p>
            <p className="text-xs mt-0.5" style={{ color: 'var(--muted-foreground)' }}>
              {p.key === 'consulter' && 'Accès en lecture aux dossiers autorisés'}
              {p.key === 'creer' && 'Création de nouveaux dossiers ou utilisateurs'}
              {p.key === 'modifier' && 'Modification des informations existantes'}
              {p.key === 'archiver' && 'Archivage de dossiers ou documents'}
              {p.key === 'restaurer' && 'Restauration de dossiers archivés'}
              {p.key === 'telecharger' && 'Téléchargement de documents'}
              {p.key === 'exporter' && 'Export de rapports et données'}
              {p.key === 'administrer' && 'Gestion du système et des utilisateurs'}
            </p>
          </div>
        ))}
      </div>
    </div>
  )
}
