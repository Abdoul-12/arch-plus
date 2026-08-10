import { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { ROLE_COLORS, ROLE_LABELS } from '../data/mock'
import { useStore, type MedicalEntry } from '../data/store'

type Tab = 'overview' | 'history' | 'consultations' | 'examens' | 'ordonnances' | 'documents' | 'activity'

const TABS: { id: Tab; label: string }[] = [
  { id: 'overview', label: 'Vue d\'ensemble' },
  { id: 'history', label: 'Historique' },
  { id: 'consultations', label: 'Consultations archivées' },
  { id: 'examens', label: 'Examens' },
  { id: 'ordonnances', label: 'Ordonnances archivées' },
  { id: 'documents', label: 'Documents' },
  { id: 'activity', label: 'Activité du dossier' },
]

export default function PatientRecord() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { patients, documents, archives, activity, medicalEntries, archivePatient, restoreArchive, updatePatient, addMedicalEntry } = useStore()
  const [tab, setTab] = useState<Tab>('overview')
  const [archiveConfirm, setArchiveConfirm] = useState(false)
  const [medicalForm, setMedicalForm] = useState<MedicalEntry['type'] | null>(null)
  const [medicalTitle, setMedicalTitle] = useState('')
  const [medicalContent, setMedicalContent] = useState('')

  const patient = patients.find(p => p.id === id)
  if (!patient) return (
    <div className="flex items-center justify-center h-64">
      <p style={{ color: 'var(--muted-foreground)' }}>Patient introuvable.</p>
    </div>
  )

  const patientDocs = documents.filter(d => d.patientId === id)
  const patientActivity = activity.filter(l => l.dossier === patient.numeroDossier)
  const patientMedical = medicalEntries.filter(entry => entry.patientId === id)

  const editPatient = () => {
    const telephone = window.prompt('Téléphone du patient', patient.telephone)
    if (telephone === null) return
    const adresse = window.prompt('Adresse du patient', patient.adresse)
    if (adresse === null) return
    updatePatient({ ...patient, telephone, adresse, derniereMaj: new Date().toISOString().slice(0, 10) })
  }

  const saveMedical = () => {
    if (!medicalForm || !medicalTitle.trim() || !medicalContent.trim()) return
    addMedicalEntry({ id: `m-${Date.now()}`, patientId: patient.id, type: medicalForm, titre: medicalTitle, contenu: medicalContent, date: new Date().toISOString().slice(0, 10), auteur: 'Professionnel connecté' })
    setMedicalForm(null); setMedicalTitle(''); setMedicalContent('')
  }

  const age = new Date().getFullYear() - new Date(patient.dateNaissance).getFullYear()

  const statutMap: Record<string, { label: string; bg: string; color: string }> = {
    actif:      { label: 'Actif',      bg: '#e8f3ee', color: '#1a6b47' },
    archive:    { label: 'Archivé',    bg: '#f0e8fd', color: '#6b1ab0' },
    en_attente: { label: 'En attente', bg: '#fff3e0', color: '#8b5e0a' },
  }
  const s = statutMap[patient.statut]

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-5">

      {/* Back */}
      <button onClick={() => navigate('/patients')} className="flex items-center gap-1.5 text-sm hover:opacity-70" style={{ color: 'var(--muted-foreground)' }}>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M19 12H5M12 19l-7-7 7-7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>
        Retour à la liste
      </button>

      {/* Patient header */}
      <div className="rounded-xl p-6" style={{ background: 'var(--card)', border: '1px solid var(--border)' }}>
        <div className="flex items-start gap-5 flex-wrap">
          <div className="flex h-16 w-16 items-center justify-center rounded-full text-xl font-bold flex-shrink-0"
            style={{ background: 'var(--secondary)', color: 'var(--primary)' }}>
            {patient.prenom[0]}{patient.nom[0]}
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-3 flex-wrap">
              <h1 className="text-xl font-semibold" style={{ color: 'var(--foreground)' }}>{patient.prenom} {patient.nom}</h1>
              <span className="rounded-full px-2.5 py-1 text-xs font-medium" style={{ background: s.bg, color: s.color }}>{s.label}</span>
              {patient.allergie && patient.allergie !== 'Aucune connue' && (
                <span className="rounded-full px-2.5 py-1 text-xs font-medium" style={{ background: '#fde8e8', color: '#c0392b' }}>
                  ⚠ Allergie : {patient.allergie}
                </span>
              )}
            </div>
            <p className="text-sm mt-1" style={{ color: 'var(--muted-foreground)' }}>
              {age} ans · {patient.sexe === 'F' ? 'Femme' : 'Homme'} · {patient.service}
            </p>
            <p className="text-xs mt-0.5 font-mono" style={{ color: 'var(--muted-foreground)' }}>
              Dossier {patient.numeroDossier} · MàJ {new Date(patient.derniereMaj).toLocaleDateString('fr-FR')}
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <ActionBtn onClick={() => navigate('/documents')}>+ Document</ActionBtn>
            <ActionBtn onClick={editPatient}>Modifier</ActionBtn>
            <ActionBtn onClick={() => window.print()}>Imprimer</ActionBtn>
            {patient.statut === 'actif' ? (
              <ActionBtn danger onClick={() => setArchiveConfirm(true)}>Archiver</ActionBtn>
            ) : (
              <ActionBtn onClick={() => { const archive = archives.find(item => item.numeroDossier === patient.numeroDossier && item.statut === 'archive'); if (archive) restoreArchive(archive.id) }}>Restaurer</ActionBtn>
            )}
          </div>
        </div>

        {/* Key info row */}
        <div className="mt-5 grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4" style={{ borderTop: '1px solid var(--border)' }}>
          {[
            ['Groupe sanguin', patient.groupeSanguin || 'Inconnu'],
            ['Téléphone', patient.telephone],
            ['Ville', 'Libreville'],
            ["Contact d'urgence", patient.contactUrgence],
          ].map(([label, value]) => (
            <div key={label}>
              <p className="text-xs" style={{ color: 'var(--muted-foreground)' }}>{label}</p>
              <p className="text-sm font-medium mt-0.5" style={{ color: 'var(--foreground)' }}>{value}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Archive confirm modal */}
      {archiveConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ background: 'rgba(0,0,0,0.4)' }}>
          <div className="rounded-2xl p-6 max-w-sm w-full shadow-xl" style={{ background: 'var(--card)' }}>
            <div className="flex h-12 w-12 items-center justify-center rounded-full mx-auto mb-4" style={{ background: '#fde8e8' }}>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" stroke="#c0392b" strokeWidth="2"/><line x1="12" y1="9" x2="12" y2="13" stroke="#c0392b" strokeWidth="2" strokeLinecap="round"/><line x1="12" y1="17" x2="12.01" y2="17" stroke="#c0392b" strokeWidth="2" strokeLinecap="round"/></svg>
            </div>
            <h3 className="text-center text-base font-semibold mb-2" style={{ color: 'var(--foreground)' }}>Archiver ce dossier ?</h3>
            <p className="text-center text-sm mb-6" style={{ color: 'var(--muted-foreground)' }}>
              Le dossier de <strong>{patient.prenom} {patient.nom}</strong> sera archivé. Il restera consultable mais ne sera plus actif.
            </p>
            <div className="flex gap-3">
              <button onClick={() => setArchiveConfirm(false)} className="flex-1 rounded-lg py-2 text-sm hover:opacity-70"
                style={{ border: '1px solid var(--border)', color: 'var(--muted-foreground)' }}>
                Annuler
              </button>
              <button onClick={() => { archivePatient(patient.id); setArchiveConfirm(false); navigate('/archives') }}
                className="flex-1 rounded-lg py-2 text-sm font-medium hover:opacity-90"
                style={{ background: '#c0392b', color: 'white' }}>
                Confirmer l'archivage
              </button>
            </div>
          </div>
        </div>
      )}

      {medicalForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ background: 'rgba(0,0,0,0.4)' }}>
          <div className="rounded-2xl p-6 max-w-lg w-full shadow-xl space-y-4" style={{ background: 'var(--card)' }}>
            <h3 className="text-base font-semibold">Ajouter : {medicalForm}</h3>
            <input value={medicalTitle} onChange={e => setMedicalTitle(e.target.value)} placeholder="Titre" className="w-full rounded-lg px-3 py-2 text-sm" style={{ border: '1px solid var(--border)' }} />
            <textarea value={medicalContent} onChange={e => setMedicalContent(e.target.value)} placeholder="Compte rendu, diagnostic, prescription ou observation…" rows={6} className="w-full rounded-lg px-3 py-2 text-sm" style={{ border: '1px solid var(--border)' }} />
            <div className="flex gap-3"><button onClick={() => setMedicalForm(null)} className="flex-1 rounded-lg py-2 text-sm" style={{ border: '1px solid var(--border)' }}>Annuler</button><button onClick={saveMedical} disabled={!medicalTitle.trim() || !medicalContent.trim()} className="flex-1 rounded-lg py-2 text-sm font-medium disabled:opacity-40" style={{ background: 'var(--primary)', color: 'white' }}>Enregistrer</button></div>
          </div>
        </div>
      )}

      {/* Tabs */}
      <div className="rounded-xl overflow-hidden" style={{ background: 'var(--card)', border: '1px solid var(--border)' }}>
        <div className="flex overflow-x-auto" style={{ borderBottom: '1px solid var(--border)' }}>
          {TABS.map(t => (
            <button key={t.id} onClick={() => setTab(t.id)}
              className="flex-shrink-0 px-4 py-3 text-sm transition-colors"
              style={{
                color: tab === t.id ? 'var(--primary)' : 'var(--muted-foreground)',
                borderBottom: tab === t.id ? '2px solid var(--primary)' : '2px solid transparent',
                fontWeight: tab === t.id ? 500 : 400,
                background: 'transparent',
              }}>
              {t.label}
            </button>
          ))}
        </div>

        <div className="p-5">
          {tab === 'overview' && (
            <div className="grid sm:grid-cols-2 gap-6">
              <InfoSection title="Informations administratives" rows={[
                ['Adresse', patient.adresse],
                ['Téléphone', patient.telephone],
                ['E-mail', patient.email || '—'],
                ['Nationalité', 'Gabonaise'],
              ]} />
              <InfoSection title="Informations médicales" rows={[
                ['Groupe sanguin', patient.groupeSanguin || 'Inconnu'],
                ['Allergies', patient.allergie],
                ['Service', patient.service],
                ['Statut du dossier', s.label],
              ]} />
              <InfoSection title="Contact d'urgence" rows={[
                ['Nom', patient.contactUrgence || '—'],
                ['Téléphone', patient.telephoneUrgence || '—'],
              ]} />
            </div>
          )}

          {tab === 'documents' && (
            <div className="space-y-3">
              {patientDocs.length === 0 ? (
                <EmptyState label="Aucun document pour ce patient." />
              ) : patientDocs.map(doc => (
                <div key={doc.id} className="flex items-center gap-4 rounded-lg px-4 py-3"
                  style={{ border: '1px solid var(--border)', background: 'var(--muted)' }}>
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg flex-shrink-0"
                    style={{ background: doc.format === 'PDF' ? '#fde8e8' : '#e8f0fd' }}>
                    <span className="text-xs font-bold" style={{ color: doc.format === 'PDF' ? '#c0392b' : '#1a4bc0' }}>{doc.format}</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate" style={{ color: 'var(--foreground)' }}>{doc.nom}</p>
                    <p className="text-xs" style={{ color: 'var(--muted-foreground)' }}>{doc.type} · {doc.taille} · {new Date(doc.dateAjout).toLocaleDateString('fr-FR')}</p>
                  </div>
                  <span className="rounded-full px-2 py-0.5 text-xs" style={{ background: doc.statut === 'classe' ? '#e8f3ee' : '#fff3e0', color: doc.statut === 'classe' ? '#1a6b47' : '#8b5e0a' }}>
                    {doc.statut === 'classe' ? 'Classé' : 'En attente'}
                  </span>
                </div>
              ))}
            </div>
          )}

          {tab === 'activity' && (
            <div className="space-y-2">
              {patientActivity.length === 0 ? (
                <EmptyState label="Aucune activité enregistrée pour ce dossier." />
              ) : patientActivity.map(log => {
                const rc = ROLE_COLORS[log.role]
                return (
                  <div key={log.id} className="flex items-center gap-4 rounded-lg px-4 py-3"
                    style={{ border: '1px solid var(--border)' }}>
                    <div>
                      <p className="text-sm font-medium" style={{ color: 'var(--foreground)' }}>{log.action}</p>
                      <p className="text-xs mt-0.5" style={{ color: 'var(--muted-foreground)' }}>{log.utilisateur} · <span className="rounded-full px-1.5 py-px text-[10px]" style={{ background: rc.bg, color: rc.text }}>{ROLE_LABELS[log.role]}</span></p>
                    </div>
                    <div className="ml-auto text-right">
                      <p className="text-xs" style={{ color: 'var(--muted-foreground)' }}>{log.date}</p>
                      <span className="text-xs" style={{ color: log.resultat === 'succès' ? '#1a6b47' : '#c0392b' }}>{log.resultat}</span>
                    </div>
                  </div>
                )
              })}
            </div>
          )}

          {(tab === 'history' || tab === 'consultations' || tab === 'examens' || tab === 'ordonnances') && (() => {
            const expected = tab === 'consultations' ? ['consultation', 'diagnostic', 'observation'] : tab === 'examens' ? ['examen'] : tab === 'ordonnances' ? ['ordonnance'] : ['consultation', 'diagnostic', 'ordonnance', 'examen', 'observation']
            const entries = patientMedical.filter(entry => expected.includes(entry.type))
            const defaultType = tab === 'examens' ? 'examen' : tab === 'ordonnances' ? 'ordonnance' : 'consultation'
            return <div className="space-y-3"><div className="flex justify-end gap-2"><button onClick={() => setMedicalForm(defaultType)} className="rounded-lg px-3 py-2 text-xs font-medium" style={{ background: 'var(--primary)', color: 'white' }}>+ Ajouter</button>{tab === 'consultations' && <><button onClick={() => setMedicalForm('diagnostic')} className="rounded-lg px-3 py-2 text-xs" style={{ border: '1px solid var(--border)' }}>Diagnostic</button><button onClick={() => setMedicalForm('observation')} className="rounded-lg px-3 py-2 text-xs" style={{ border: '1px solid var(--border)' }}>Observation</button></>}</div>{entries.length === 0 ? <EmptyState label={`Aucune donnée pour l'onglet "${TABS.find(t => t.id === tab)?.label}".`} /> : entries.map(entry => <div key={entry.id} className="rounded-lg p-4" style={{ border: '1px solid var(--border)' }}><div className="flex justify-between gap-3"><strong className="text-sm">{entry.titre}</strong><span className="text-xs" style={{ color: 'var(--muted-foreground)' }}>{entry.date}</span></div><p className="text-sm mt-2 whitespace-pre-wrap">{entry.contenu}</p><p className="text-xs mt-2" style={{ color: 'var(--muted-foreground)' }}>{entry.type} · {entry.auteur}</p></div>)}</div>
          })()}
        </div>
      </div>
    </div>
  )
}

function InfoSection({ title, rows }: { title: string; rows: [string, string][] }) {
  return (
    <div>
      <h3 className="text-xs font-semibold mb-3 uppercase tracking-wide" style={{ color: 'var(--muted-foreground)' }}>{title}</h3>
      <div className="space-y-2">
        {rows.map(([label, value]) => (
          <div key={label} className="flex justify-between gap-4">
            <span className="text-sm" style={{ color: 'var(--muted-foreground)' }}>{label}</span>
            <span className="text-sm font-medium text-right" style={{ color: 'var(--foreground)' }}>{value}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

function EmptyState({ label }: { label: string }) {
  return (
    <div className="flex flex-col items-center justify-center py-12 gap-2">
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" style={{ color: 'var(--border)' }}>
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" stroke="currentColor" strokeWidth="1.5"/>
        <path d="M14 2v6h6" stroke="currentColor" strokeWidth="1.5"/>
      </svg>
      <p className="text-sm" style={{ color: 'var(--muted-foreground)' }}>{label}</p>
    </div>
  )
}

function ActionBtn({ children, onClick, danger }: { children: React.ReactNode; onClick?: () => void; danger?: boolean }) {
  return (
    <button onClick={onClick}
      className="rounded-lg px-3 py-2 text-xs font-medium transition-colors hover:opacity-80"
      style={{
        border: `1px solid ${danger ? '#c0392b' : 'var(--border)'}`,
        color: danger ? '#c0392b' : 'var(--foreground)',
        background: danger ? '#fde8e8' : 'var(--card)',
      }}>
      {children}
    </button>
  )
}
