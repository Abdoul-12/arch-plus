import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { SERVICES } from '../data/mock'
import type { Role } from '../data/mock'
import type { User } from '../data/mock'
import { useStore } from '../data/store'

const ROLES: { value: Role; label: string }[] = [
  { value: 'administrateur', label: 'Administrateur' },
  { value: 'medecin', label: 'Médecin' },
  { value: 'secretaire', label: 'Secrétaire médicale' },
  { value: 'archives', label: 'Personnel des archives' },
  { value: 'direction', label: 'Direction' },
]

interface FormData {
  prenom: string; nom: string; email: string; telephone: string
  role: Role | ''; service: string; motDePasse: string; confirmation: string
}

interface Errors { prenom?: string; nom?: string; email?: string; telephone?: string; role?: string; service?: string; motDePasse?: string; confirmation?: string }

function validate(data: FormData): Errors {
  const e: Errors = {}
  if (!data.prenom.trim()) e.prenom = 'Le prénom est requis.'
  if (!data.nom.trim()) e.nom = 'Le nom est requis.'
  if (!data.email.trim()) e.email = "L'adresse e-mail est requise."
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) e.email = 'Adresse e-mail invalide.'
  if (data.telephone && !/^[+\d\s\-()]{7,15}$/.test(data.telephone)) e.telephone = 'Numéro invalide.'
  if (!data.role) e.role = 'Veuillez sélectionner un rôle.'
  if (!data.service) e.service = 'Veuillez sélectionner un service.'
  if (!data.motDePasse) e.motDePasse = 'Le mot de passe est requis.'
  else if (data.motDePasse.length < 8) e.motDePasse = 'Minimum 8 caractères.'
  if (!data.confirmation) e.confirmation = 'Veuillez confirmer le mot de passe.'
  else if (data.confirmation !== data.motDePasse) e.confirmation = 'Les mots de passe ne correspondent pas.'
  return e
}

function PasswordStrength({ password }: { password: string }) {
  if (!password) return null
  const score = (password.length >= 8 ? 1 : 0) + (/[A-Z]/.test(password) ? 1 : 0) + (/[0-9]/.test(password) ? 1 : 0) + (/[^A-Za-z0-9]/.test(password) ? 1 : 0)
  const levels = [{ label: 'Très faible', color: '#c0392b' }, { label: 'Faible', color: '#e8870a' }, { label: 'Moyen', color: '#f0c040' }, { label: 'Fort', color: '#2da06e' }, { label: 'Très fort', color: '#1a6b47' }]
  const lv = levels[Math.min(score, 4)]
  return (
    <div className="mt-1.5 space-y-1">
      <div className="flex gap-1">
        {Array.from({ length: 4 }, (_, i) => (
          <div key={i} className="h-1 flex-1 rounded-full transition-all duration-300" style={{ backgroundColor: i < score ? lv.color : 'var(--border)' }} />
        ))}
      </div>
      <p className="text-xs" style={{ color: lv.color }}>{lv.label}</p>
    </div>
  )
}

export default function AccountCreate() {
  const navigate = useNavigate()
  const { addUser } = useStore()
  const [form, setForm] = useState<FormData>({ prenom: '', nom: '', email: '', telephone: '', role: '', service: '', motDePasse: '', confirmation: '' })
  const [errors, setErrors] = useState<Errors>({})
  const [showPw, setShowPw] = useState(false)
  const [showConf, setShowConf] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)

  const update = (field: keyof FormData) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setForm(f => ({ ...f, [field]: e.target.value }))
    if ((errors as Record<string, string>)[field]) setErrors(er => ({ ...er, [field]: undefined }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const errs = validate(form)
    if (Object.keys(errs).length > 0) { setErrors(errs); return }
    setLoading(true)
    await new Promise(r => setTimeout(r, 1000))
    const user: User = {
      id: `u-${Date.now()}`, nom: form.nom, prenom: form.prenom, email: form.email,
      role: form.role as Role, service: form.service, actif: true, derniereConnexion: 'Jamais',
      dateCreation: new Date().toISOString().slice(0, 10),
    }
    addUser(user)
    setLoading(false)
    setSubmitted(true)
  }

  const roleLabel = ROLES.find(r => r.value === form.role)?.label ?? ''

  if (submitted) {
    return (
      <div className="flex flex-col items-center justify-center min-h-full p-8">
        <div className="w-full max-w-md rounded-2xl p-10 text-center shadow-sm" style={{ background: 'var(--card)', border: '1px solid var(--border)' }}>
          <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full" style={{ background: 'var(--secondary)' }}>
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none"><path d="M5 13l4 4L19 7" stroke="var(--primary)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
          </div>
          <h2 className="mb-2 text-xl font-semibold" style={{ color: 'var(--foreground)' }}>Compte créé avec succès</h2>
          <p className="mb-1 text-sm" style={{ color: 'var(--muted-foreground)' }}>
            Le compte de <strong style={{ color: 'var(--foreground)' }}>{form.prenom} {form.nom}</strong> a été créé.
          </p>
          <p className="mb-6 text-sm" style={{ color: 'var(--muted-foreground)' }}>
            Rôle : <strong style={{ color: 'var(--primary)' }}>{roleLabel}</strong>
          </p>
          <p className="mb-6 rounded-lg px-4 py-3 text-xs" style={{ background: 'var(--secondary)', color: 'var(--muted-foreground)' }}>
            Un e-mail de confirmation a été envoyé à <strong>{form.email}</strong>.
          </p>
          <div className="flex gap-3">
            <button onClick={() => { setSubmitted(false); setForm({ prenom: '', nom: '', email: '', telephone: '', role: '', service: '', motDePasse: '', confirmation: '' }); setErrors({}) }}
              className="flex-1 rounded-lg py-2.5 text-sm font-medium hover:opacity-90"
              style={{ background: 'var(--secondary)', color: 'var(--primary)' }}>
              Nouveau compte
            </button>
            <button onClick={() => navigate('/utilisateurs')}
              className="flex-1 rounded-lg py-2.5 text-sm font-medium hover:opacity-90"
              style={{ background: 'var(--primary)', color: 'var(--primary-foreground)' }}>
              Retour à la liste
            </button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="p-6 max-w-2xl mx-auto space-y-5">
      <div className="flex items-center gap-3">
        <button onClick={() => navigate('/utilisateurs')} className="p-2 rounded-lg hover:bg-muted" style={{ color: 'var(--muted-foreground)' }}>
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none"><path d="M19 12H5M12 19l-7-7 7-7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>
        </button>
        <div>
          <h1 className="text-xl font-semibold" style={{ color: 'var(--foreground)' }}>Créer un compte utilisateur</h1>
          <p className="text-sm" style={{ color: 'var(--muted-foreground)' }}>Nouveau membre du personnel Arch+</p>
        </div>
      </div>

      <div className="flex items-start gap-3 rounded-lg px-4 py-3" style={{ background: '#e8f3ee', border: '1px solid #b8d9c7' }}>
        <svg className="mt-0.5 flex-shrink-0" width="15" height="15" viewBox="0 0 24 24" fill="none">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" stroke="var(--primary)" strokeWidth="1.8" strokeLinejoin="round"/>
        </svg>
        <p className="text-xs leading-relaxed" style={{ color: '#1a6b47' }}>
          Compte créé par un administrateur. Le mot de passe provisoire sera envoyé par e-mail à l'utilisateur.
        </p>
      </div>

      <form onSubmit={handleSubmit} noValidate className="rounded-xl p-6 space-y-5" style={{ background: 'var(--card)', border: '1px solid var(--border)' }}>
        <div className="grid grid-cols-2 gap-4">
          <Field label="Prénom" required error={errors.prenom}>
            <input type="text" value={form.prenom} onChange={update('prenom')} placeholder="Jean" className={ic(!!errors.prenom)} autoComplete="given-name" />
          </Field>
          <Field label="Nom" required error={errors.nom}>
            <input type="text" value={form.nom} onChange={update('nom')} placeholder="Mboumba" className={ic(!!errors.nom)} autoComplete="family-name" />
          </Field>
        </div>

        <Field label="Adresse e-mail" required error={errors.email}>
          <input type="email" value={form.email} onChange={update('email')} placeholder="jean.mboumba@chul-lb.ga" className={ic(!!errors.email)} />
        </Field>

        <Field label="Téléphone" error={errors.telephone}>
          <input type="tel" value={form.telephone} onChange={update('telephone')} placeholder="+241 06 00 00 00" className={ic(!!errors.telephone)} />
        </Field>

        <div className="grid grid-cols-2 gap-4">
          <Field label="Rôle" required error={errors.role}>
            <select value={form.role} onChange={update('role')} className={sc(!!errors.role)}>
              <option value="">Sélectionner…</option>
              {ROLES.map(r => <option key={r.value} value={r.value}>{r.label}</option>)}
            </select>
          </Field>
          <Field label="Service" required error={errors.service}>
            <select value={form.service} onChange={update('service')} className={sc(!!errors.service)}>
              <option value="">Sélectionner…</option>
              {SERVICES.map(s => <option key={s} value={s}>{s}</option>)}
            </select>
          </Field>
        </div>

        <Field label="Mot de passe provisoire" required error={errors.motDePasse}>
          <div className="relative">
            <input type={showPw ? 'text' : 'password'} value={form.motDePasse} onChange={update('motDePasse')} placeholder="8 caractères minimum" className={ic(!!errors.motDePasse) + ' pr-10'} autoComplete="new-password" />
            <button type="button" onClick={() => setShowPw(v => !v)} tabIndex={-1} className="absolute right-3 top-1/2 -translate-y-1/2 hover:opacity-70" style={{ color: 'var(--muted-foreground)' }}>
              {showPw ? <EyeOff /> : <EyeOn />}
            </button>
          </div>
          <PasswordStrength password={form.motDePasse} />
        </Field>

        <Field label="Confirmer le mot de passe" required error={errors.confirmation}>
          <div className="relative">
            <input type={showConf ? 'text' : 'password'} value={form.confirmation} onChange={update('confirmation')} placeholder="Répétez le mot de passe" className={ic(!!errors.confirmation) + ' pr-10'} autoComplete="new-password" />
            <button type="button" onClick={() => setShowConf(v => !v)} tabIndex={-1} className="absolute right-3 top-1/2 -translate-y-1/2 hover:opacity-70" style={{ color: 'var(--muted-foreground)' }}>
              {showConf ? <EyeOff /> : <EyeOn />}
            </button>
          </div>
        </Field>

        {form.role && (
          <div className="flex items-center gap-2 rounded-lg px-4 py-3" style={{ background: 'var(--secondary)', border: '1px solid var(--border)' }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="8" r="4" stroke="var(--primary)" strokeWidth="1.8"/><path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" stroke="var(--primary)" strokeWidth="1.8" strokeLinecap="round"/></svg>
            <span className="text-xs" style={{ color: 'var(--muted-foreground)' }}>Rôle attribué :</span>
            <span className="rounded-full px-2.5 py-0.5 text-xs font-medium" style={{ background: 'var(--primary)', color: 'var(--primary-foreground)' }}>{roleLabel}</span>
          </div>
        )}

        <div className="flex gap-3 pt-1">
          <button type="button" onClick={() => { setForm({ prenom: '', nom: '', email: '', telephone: '', role: '', service: '', motDePasse: '', confirmation: '' }); setErrors({}) }}
            className="flex-1 rounded-lg border py-2.5 text-sm font-medium hover:bg-muted"
            style={{ border: '1px solid var(--border)', color: 'var(--muted-foreground)' }}>
            Réinitialiser
          </button>
          <button type="submit" disabled={loading}
            className="flex-1 rounded-lg py-2.5 text-sm font-medium hover:opacity-90 disabled:opacity-60 flex items-center justify-center gap-2"
            style={{ background: 'var(--primary)', color: 'var(--primary-foreground)' }}>
            {loading ? (
              <><svg className="animate-spin" width="15" height="15" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="10" stroke="rgba(255,255,255,.3)" strokeWidth="3"/><path d="M12 2a10 10 0 0 1 10 10" stroke="white" strokeWidth="3" strokeLinecap="round"/></svg>Création…</>
            ) : 'Créer le compte'}
          </button>
        </div>
      </form>
    </div>
  )
}

function Field({ label, required, error, children }: { label: string; required?: boolean; error?: string; children: React.ReactNode }) {
  return (
    <div className="space-y-1.5">
      <label className="block text-sm font-medium" style={{ color: 'var(--foreground)' }}>
        {label}{required && <span className="ml-0.5" style={{ color: '#c0392b' }}>*</span>}
      </label>
      {children}
      {error && <p className="flex items-center gap-1.5 text-xs" style={{ color: '#c0392b' }}><span>⚠</span>{error}</p>}
    </div>
  )
}

function ic(err: boolean) {
  return `w-full rounded-lg px-3.5 py-2.5 text-sm outline-none transition-all bg-white ${err ? 'border-2 border-[#c0392b]' : 'border border-[var(--border)] focus:border-[var(--primary)] focus:ring-2 focus:ring-[var(--primary)]/20'}`
}
function sc(err: boolean) {
  return `w-full rounded-lg px-3.5 py-2.5 text-sm outline-none transition-all appearance-none cursor-pointer bg-white ${err ? 'border-2 border-[#c0392b]' : 'border border-[var(--border)] focus:border-[var(--primary)] focus:ring-2 focus:ring-[var(--primary)]/20'}`
}

function EyeOn() { return <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8S1 12 1 12z" stroke="currentColor" strokeWidth="1.8"/><circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="1.8"/></svg> }
function EyeOff() { return <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/><line x1="1" y1="1" x2="23" y2="23" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/></svg> }
