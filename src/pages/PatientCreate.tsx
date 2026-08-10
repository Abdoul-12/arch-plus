import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { SERVICES } from '../data/mock'
import type { Patient } from '../data/mock'
import { useStore } from '../data/store'

type Step = 1 | 2 | 3 | 4 | 5 | 6

const STEPS = [
  { n: 1 as Step, label: 'Identité' },
  { n: 2 as Step, label: 'Coordonnées' },
  { n: 3 as Step, label: 'Administratif' },
  { n: 4 as Step, label: "Contact d'urgence" },
  { n: 5 as Step, label: 'Documents' },
  { n: 6 as Step, label: 'Confirmation' },
]

interface FormData {
  prenom: string; nom: string; dateNaissance: string; sexe: string; lieuNaissance: string; nationalite: string
  telephone: string; email: string; adresse: string; ville: string; codePostal: string
  service: string; groupeSanguin: string; allergie: string; numeroDossier: string
  contactNom: string; contactLien: string; contactTel: string
  fichiers: string[]
}

const empty: FormData = {
  prenom: '', nom: '', dateNaissance: '', sexe: '', lieuNaissance: '', nationalite: 'Gabonaise',
  telephone: '', email: '', adresse: '', ville: 'Libreville', codePostal: '',
  service: '', groupeSanguin: '', allergie: '', numeroDossier: `DOS-${new Date().getFullYear()}-${String(Date.now()).slice(-6)}`,
  contactNom: '', contactLien: '', contactTel: '',
  fichiers: [],
}

export default function PatientCreate() {
  const navigate = useNavigate()
  const { addPatient } = useStore()
  const [step, setStep] = useState<Step>(1)
  const [form, setForm] = useState<FormData>(empty)
  const [doublon, setDoublon] = useState(false)
  const [saving, setSaving] = useState(false)
  const [draft, setDraft] = useState(false)

  const set = (field: keyof FormData) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setForm(f => ({ ...f, [field]: e.target.value }))
    if (field === 'nom' && e.target.value.toLowerCase() === 'owono') setDoublon(true)
    else if (field === 'nom') setDoublon(false)
  }

  const saveDraft = () => { setDraft(true); setTimeout(() => setDraft(false), 2000) }

  const confirm = async () => {
    setSaving(true)
    await new Promise(r => setTimeout(r, 1000))
    const patient: Patient = {
      id: `p-${Date.now()}`, numeroDossier: form.numeroDossier, nom: form.nom, prenom: form.prenom,
      dateNaissance: form.dateNaissance, sexe: form.sexe as 'M' | 'F', telephone: form.telephone,
      service: form.service, statut: 'actif', derniereMaj: new Date().toISOString().slice(0, 10),
      adresse: [form.adresse, form.ville].filter(Boolean).join(', '), email: form.email,
      groupeSanguin: form.groupeSanguin, allergie: form.allergie || 'Aucune connue',
      contactUrgence: form.contactNom, telephoneUrgence: form.contactTel,
    }
    addPatient(patient)
    setSaving(false)
    navigate('/patients')
  }

  const canNext = () => {
    if (step === 1) return form.prenom && form.nom && form.dateNaissance && form.sexe
    if (step === 2) return form.telephone && form.adresse
    if (step === 3) return form.service
    return true
  }

  return (
    <div className="p-6 max-w-3xl mx-auto space-y-6" style={{ fontFamily: "'Inter', system-ui, sans-serif" }}>
      {/* Header */}
      <div className="flex items-center gap-3">
        <button onClick={() => navigate('/patients')} className="p-2 rounded-lg hover:bg-muted" style={{ color: 'var(--muted-foreground)' }}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M19 12H5M12 19l-7-7 7-7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>
        </button>
        <div>
          <h1 className="text-xl font-semibold" style={{ color: 'var(--foreground)' }}>Nouveau patient</h1>
          <p className="text-sm" style={{ color: 'var(--muted-foreground)' }}>Création d'un dossier médical</p>
        </div>
        <button onClick={saveDraft} className="ml-auto text-xs px-3 py-1.5 rounded-lg hover:opacity-70"
          style={{ border: '1px solid var(--border)', color: 'var(--muted-foreground)' }}>
          {draft ? '✓ Brouillon sauvegardé' : 'Sauvegarder en brouillon'}
        </button>
      </div>

      {/* Stepper */}
      <div className="flex gap-0">
        {STEPS.map((s, i) => (
          <div key={s.n} className="flex items-center flex-1">
            <div className="flex flex-col items-center gap-1 flex-1">
              <div className={`flex h-8 w-8 items-center justify-center rounded-full text-xs font-semibold transition-all`}
                style={{
                  background: s.n < step ? 'var(--primary)' : s.n === step ? 'var(--primary)' : 'var(--muted)',
                  color: s.n <= step ? 'white' : 'var(--muted-foreground)',
                }}>
                {s.n < step ? '✓' : s.n}
              </div>
              <span className="text-xs text-center leading-tight hidden sm:block"
                style={{ color: s.n === step ? 'var(--primary)' : 'var(--muted-foreground)', fontWeight: s.n === step ? 500 : 400 }}>
                {s.label}
              </span>
            </div>
            {i < STEPS.length - 1 && (
              <div className="flex-1 h-px mb-5" style={{ background: step > s.n ? 'var(--primary)' : 'var(--border)' }} />
            )}
          </div>
        ))}
      </div>

      {/* Doublon alert */}
      {doublon && (
        <div className="flex items-start gap-3 rounded-lg px-4 py-3" style={{ background: '#fff3e0', border: '1px solid #f5c67a' }}>
          <svg className="mt-0.5 flex-shrink-0" width="15" height="15" viewBox="0 0 24 24" fill="none">
            <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" stroke="#e8870a" strokeWidth="2"/>
            <line x1="12" y1="9" x2="12" y2="13" stroke="#e8870a" strokeWidth="2" strokeLinecap="round"/>
            <line x1="12" y1="17" x2="12.01" y2="17" stroke="#e8870a" strokeWidth="2" strokeLinecap="round"/>
          </svg>
          <div>
            <p className="text-sm font-medium" style={{ color: '#8b5e0a' }}>Doublon possible détecté</p>
            <p className="text-xs mt-0.5" style={{ color: '#a07020' }}>
              Un patient nommé "Owono" existe déjà dans le système (DOS-2025-001). Vérifiez avant de continuer.{' '}
              <button className="underline font-medium hover:opacity-70" onClick={() => navigate('/dossiers/p1')}>
                Consulter le dossier existant
              </button>
            </p>
          </div>
        </div>
      )}

      {/* Form card */}
      <div className="rounded-xl p-6 space-y-5" style={{ background: 'var(--card)', border: '1px solid var(--border)' }}>

        {step === 1 && (
          <>
            <SectionTitle>Identité du patient</SectionTitle>
            <div className="grid grid-cols-2 gap-4">
              <Field label="Prénom" required><input className={inp()} value={form.prenom} onChange={set('prenom')} placeholder="Bernadette" /></Field>
              <Field label="Nom" required><input className={inp()} value={form.nom} onChange={set('nom')} placeholder="Owono" /></Field>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <Field label="Date de naissance" required>
                <input type="date" className={inp()} value={form.dateNaissance} onChange={set('dateNaissance')} />
              </Field>
              <Field label="Sexe" required>
                <select className={inp()} value={form.sexe} onChange={set('sexe')}>
                  <option value="">Sélectionner…</option>
                  <option value="F">Féminin</option>
                  <option value="M">Masculin</option>
                </select>
              </Field>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <Field label="Lieu de naissance"><input className={inp()} value={form.lieuNaissance} onChange={set('lieuNaissance')} placeholder="Libreville" /></Field>
              <Field label="Nationalité"><input className={inp()} value={form.nationalite} onChange={set('nationalite')} /></Field>
            </div>
          </>
        )}

        {step === 2 && (
          <>
            <SectionTitle>Coordonnées</SectionTitle>
            <div className="grid grid-cols-2 gap-4">
              <Field label="Téléphone" required><input className={inp()} value={form.telephone} onChange={set('telephone')} placeholder="+241 06 00 00 00" /></Field>
              <Field label="E-mail"><input type="email" className={inp()} value={form.email} onChange={set('email')} placeholder="patient@exemple.ga" /></Field>
            </div>
            <Field label="Adresse" required><input className={inp()} value={form.adresse} onChange={set('adresse')} placeholder="Quartier, rue…" /></Field>
            <div className="grid grid-cols-2 gap-4">
              <Field label="Ville"><input className={inp()} value={form.ville} onChange={set('ville')} /></Field>
              <Field label="Code postal"><input className={inp()} value={form.codePostal} onChange={set('codePostal')} /></Field>
            </div>
          </>
        )}

        {step === 3 && (
          <>
            <SectionTitle>Informations administratives</SectionTitle>
            <div className="grid grid-cols-2 gap-4">
              <Field label="Service responsable" required>
                <select className={inp()} value={form.service} onChange={set('service')}>
                  <option value="">Sélectionner…</option>
                  {SERVICES.map(s => <option key={s} value={s}>{s}</option>)}
                </select>
              </Field>
              <Field label="Groupe sanguin">
                <select className={inp()} value={form.groupeSanguin} onChange={set('groupeSanguin')}>
                  <option value="">Inconnu</option>
                  {['A+','A-','B+','B-','AB+','AB-','O+','O-'].map(g => <option key={g}>{g}</option>)}
                </select>
              </Field>
            </div>
            <Field label="Allergies connues"><input className={inp()} value={form.allergie} onChange={set('allergie')} placeholder="Aucune connue, ou liste des allergènes…" /></Field>
            <div className="rounded-lg px-4 py-3" style={{ background: 'var(--muted)' }}>
              <p className="text-xs" style={{ color: 'var(--muted-foreground)' }}>N° de dossier attribué automatiquement :</p>
              <p className="text-sm font-mono font-semibold mt-0.5" style={{ color: 'var(--primary)' }}>{form.numeroDossier}</p>
            </div>
          </>
        )}

        {step === 4 && (
          <>
            <SectionTitle>Contact d'urgence</SectionTitle>
            <div className="grid grid-cols-2 gap-4">
              <Field label="Nom complet"><input className={inp()} value={form.contactNom} onChange={set('contactNom')} placeholder="Jean Owono" /></Field>
              <Field label="Lien de parenté">
                <select className={inp()} value={form.contactLien} onChange={set('contactLien')}>
                  <option value="">Sélectionner…</option>
                  {['Conjoint(e)','Père','Mère','Enfant','Frère/Sœur','Autre'].map(l => <option key={l}>{l}</option>)}
                </select>
              </Field>
            </div>
            <Field label="Téléphone d'urgence"><input className={inp()} value={form.contactTel} onChange={set('contactTel')} placeholder="+241 07 00 00 00" /></Field>
          </>
        )}

        {step === 5 && (
          <>
            <SectionTitle>Documents initiaux (optionnel)</SectionTitle>
            <div className="rounded-xl border-2 border-dashed flex flex-col items-center justify-center py-10 gap-3 cursor-pointer hover:bg-muted transition-colors"
              style={{ borderColor: 'var(--border)' }}>
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" style={{ color: 'var(--muted-foreground)' }}>
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" stroke="currentColor" strokeWidth="1.5"/>
                <polyline points="17 8 12 3 7 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                <line x1="12" y1="3" x2="12" y2="15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
              </svg>
              <p className="text-sm font-medium" style={{ color: 'var(--foreground)' }}>Glissez vos fichiers ici</p>
              <p className="text-xs" style={{ color: 'var(--muted-foreground)' }}>PDF, JPG, PNG · Max 10 Mo par fichier</p>
              <label className="rounded-lg px-4 py-2 text-sm font-medium cursor-pointer hover:opacity-90"
                style={{ background: 'var(--secondary)', color: 'var(--primary)' }}>
                Sélectionner depuis l'ordinateur
                <input type="file" className="hidden" accept=".pdf,.jpg,.png" multiple onChange={e => {
                  const names = Array.from(e.target.files ?? []).map(f => f.name)
                  setForm(f => ({ ...f, fichiers: [...f.fichiers, ...names] }))
                }} />
              </label>
            </div>
            {form.fichiers.length > 0 && (
              <div className="space-y-2">
                {form.fichiers.map((f, i) => (
                  <div key={i} className="flex items-center justify-between rounded-lg px-3 py-2"
                    style={{ background: 'var(--muted)', border: '1px solid var(--border)' }}>
                    <span className="text-sm" style={{ color: 'var(--foreground)' }}>{f}</span>
                    <button className="text-xs hover:opacity-70" style={{ color: '#c0392b' }}
                      onClick={() => setForm(f => ({ ...f, fichiers: f.fichiers.filter((_, j) => j !== i) }))}>
                      Supprimer
                    </button>
                  </div>
                ))}
              </div>
            )}
          </>
        )}

        {step === 6 && (
          <>
            <SectionTitle>Récapitulatif et confirmation</SectionTitle>
            <div className="space-y-4">
              {[
                { title: 'Identité', rows: [['Prénom', form.prenom], ['Nom', form.nom], ['Date de naissance', form.dateNaissance ? new Date(form.dateNaissance).toLocaleDateString('fr-FR') : '—'], ['Sexe', form.sexe === 'F' ? 'Féminin' : form.sexe === 'M' ? 'Masculin' : '—']] },
                { title: 'Coordonnées', rows: [['Téléphone', form.telephone], ['Email', form.email || '—'], ['Adresse', form.adresse]] },
                { title: 'Administratif', rows: [['Service', form.service], ['Groupe sanguin', form.groupeSanguin || 'Inconnu'], ['N° Dossier', form.numeroDossier]] },
              ].map(section => (
                <div key={section.title} className="rounded-lg" style={{ border: '1px solid var(--border)' }}>
                  <div className="px-4 py-2.5" style={{ background: 'var(--muted)', borderBottom: '1px solid var(--border)' }}>
                    <p className="text-xs font-semibold" style={{ color: 'var(--foreground)' }}>{section.title}</p>
                  </div>
                  <div className="grid grid-cols-2 gap-px">
                    {section.rows.map(([label, value]) => (
                      <div key={label} className="px-4 py-2">
                        <p className="text-xs" style={{ color: 'var(--muted-foreground)' }}>{label}</p>
                        <p className="text-sm font-medium" style={{ color: 'var(--foreground)' }}>{value}</p>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
            <div className="rounded-lg px-4 py-3 text-xs" style={{ background: '#e8f3ee', color: '#1a6b47', border: '1px solid #b8d9c7' }}>
              En confirmant, vous créez définitivement ce dossier patient dans Arch+. Cette action sera enregistrée dans le journal d'activité.
            </div>
          </>
        )}
      </div>

      {/* Navigation */}
      <div className="flex justify-between">
        <button
          onClick={() => step > 1 ? setStep((step - 1) as Step) : navigate('/patients')}
          className="rounded-lg px-4 py-2.5 text-sm font-medium hover:opacity-70"
          style={{ border: '1px solid var(--border)', color: 'var(--muted-foreground)' }}
        >
          ← {step === 1 ? 'Annuler' : 'Précédent'}
        </button>
        {step < 6 ? (
          <button
            onClick={() => setStep((step + 1) as Step)}
            disabled={!canNext()}
            className="rounded-lg px-6 py-2.5 text-sm font-medium hover:opacity-90 disabled:opacity-40"
            style={{ background: 'var(--primary)', color: 'var(--primary-foreground)' }}
          >
            Suivant →
          </button>
        ) : (
          <button
            onClick={confirm}
            disabled={saving}
            className="flex items-center gap-2 rounded-lg px-6 py-2.5 text-sm font-medium hover:opacity-90 disabled:opacity-60"
            style={{ background: 'var(--primary)', color: 'var(--primary-foreground)' }}
          >
            {saving ? (
              <><svg className="animate-spin" width="14" height="14" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="10" stroke="rgba(255,255,255,.3)" strokeWidth="3"/><path d="M12 2a10 10 0 0 1 10 10" stroke="white" strokeWidth="3" strokeLinecap="round"/></svg>Création…</>
            ) : 'Confirmer et créer le dossier'}
          </button>
        )}
      </div>
    </div>
  )
}

function SectionTitle({ children }: { children: React.ReactNode }) {
  return <h2 className="text-sm font-semibold pb-2" style={{ color: 'var(--foreground)', borderBottom: '1px solid var(--border)' }}>{children}</h2>
}

function Field({ label, required, children }: { label: string; required?: boolean; children: React.ReactNode }) {
  return (
    <div className="space-y-1.5">
      <label className="block text-sm font-medium" style={{ color: 'var(--foreground)' }}>
        {label}{required && <span className="ml-0.5" style={{ color: '#c0392b' }}>*</span>}
      </label>
      {children}
    </div>
  )
}

function inp() {
  return 'w-full rounded-lg px-3.5 py-2.5 text-sm outline-none border focus:ring-2 focus:ring-[var(--primary)]/20 focus:border-[var(--primary)] bg-white'
}
