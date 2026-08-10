import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useStore } from '../data/store'

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPw, setShowPw] = useState(false)
  const [remember, setRemember] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()
  const { login, currentUser } = useStore()

  useEffect(() => { if (currentUser) navigate('/dashboard') }, [currentUser, navigate])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    if (!email || !password) {
      setError('Veuillez renseigner vos identifiants.')
      return
    }
    setLoading(true)
    await new Promise(r => setTimeout(r, 900))
    setLoading(false)
    if (!login(email, password)) {
      setError('Identifiants incorrects. Vérifiez votre adresse e-mail et votre mot de passe.')
      return
    }
    navigate('/dashboard')
  }

  return (
    <div className="min-h-screen flex" style={{ background: 'var(--background)', fontFamily: "'Inter', system-ui, sans-serif" }}>

      {/* Left panel */}
      <div className="hidden lg:flex w-[480px] flex-shrink-0 flex-col relative overflow-hidden" style={{ background: 'var(--primary)' }}>
        <div className="absolute inset-0 opacity-10"
          style={{ backgroundImage: 'radial-gradient(circle at 20% 50%, white 1px, transparent 1px), radial-gradient(circle at 80% 20%, white 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
        <div className="relative flex flex-col justify-between h-full p-12">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl" style={{ background: 'rgba(255,255,255,0.15)' }}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                <path d="M12 2L2 7v10l10 5 10-5V7L12 2z" stroke="white" strokeWidth="1.8" strokeLinejoin="round" />
                <path d="M12 7v5M9.5 9.5h5" stroke="white" strokeWidth="1.8" strokeLinecap="round" />
              </svg>
            </div>
            <span className="text-xl font-semibold text-white tracking-tight">Arch<span style={{ color: '#7de8b6' }}>+</span></span>
          </div>

          <div>
            <h1 className="text-4xl font-bold text-white leading-tight mb-4">
              Gestion sécurisée<br />des dossiers<br />médicaux
            </h1>
            <p className="text-sm leading-relaxed mb-10" style={{ color: 'rgba(255,255,255,0.65)' }}>
              Plateforme d'archivage et de gestion documentaire pour les établissements de santé du Gabon.
            </p>

            <div className="grid grid-cols-2 gap-4">
              {[
                { n: '2 847', label: 'Dossiers patients' },
                { n: '12 304', label: 'Documents archivés' },
                { n: '8', label: 'Services actifs' },
                { n: '99.8%', label: 'Disponibilité' },
              ].map(stat => (
                <div key={stat.label} className="rounded-xl p-4" style={{ background: 'rgba(255,255,255,0.1)' }}>
                  <p className="text-2xl font-bold text-white">{stat.n}</p>
                  <p className="text-xs mt-0.5" style={{ color: 'rgba(255,255,255,0.6)' }}>{stat.label}</p>
                </div>
              ))}
            </div>
          </div>

          <p className="text-xs" style={{ color: 'rgba(255,255,255,0.35)' }}>
            CHUL — Centre Hospitalier Universitaire de Libreville
          </p>
        </div>
      </div>

      {/* Right panel */}
      <div className="flex flex-1 flex-col items-center justify-center p-8">
        <div className="w-full max-w-sm">
          {/* Mobile logo */}
          <div className="lg:hidden mb-8 flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg" style={{ background: 'var(--primary)' }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                <path d="M12 2L2 7v10l10 5 10-5V7L12 2z" stroke="white" strokeWidth="2" strokeLinejoin="round" />
                <path d="M12 7v5M9.5 9.5h5" stroke="white" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </div>
            <span className="text-lg font-semibold" style={{ color: 'var(--foreground)' }}>Arch<span style={{ color: 'var(--primary)' }}>+</span></span>
          </div>

          <h2 className="mb-1 text-2xl font-semibold" style={{ color: 'var(--foreground)' }}>Connexion</h2>
          <p className="mb-8 text-sm" style={{ color: 'var(--muted-foreground)' }}>
            Accédez à votre espace sécurisé Arch+.
          </p>

          {error && (
            <div className="mb-5 flex items-start gap-2.5 rounded-lg px-4 py-3" style={{ background: '#fde8e8', border: '1px solid #f5c6c6' }}>
              <svg className="mt-0.5 flex-shrink-0" width="15" height="15" viewBox="0 0 24 24" fill="none">
                <circle cx="12" cy="12" r="10" stroke="#c0392b" strokeWidth="2"/>
                <path d="M12 8v4M12 16h.01" stroke="#c0392b" strokeWidth="2" strokeLinecap="round"/>
              </svg>
              <p className="text-xs" style={{ color: '#c0392b' }}>{error}</p>
            </div>
          )}

          <div className="mb-4 rounded-lg px-3 py-2 text-xs" style={{ background: 'var(--secondary)', color: 'var(--secondary-foreground)' }}>
            Démonstration : <strong>marie.ondo@chul-lb.ga</strong> · mot de passe <strong>Arch+2026</strong>
          </div>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <label className="block text-sm font-medium" style={{ color: 'var(--foreground)' }}>
                Adresse e-mail ou identifiant
              </label>
              <input
                type="text"
                value={email}
                onChange={e => { setEmail(e.target.value); setError('') }}
                placeholder="marie.ondo@chul-lb.ga"
                className="w-full rounded-lg px-3.5 py-2.5 text-sm outline-none"
                style={{ border: '1px solid var(--border)', background: 'white', color: 'var(--foreground)' }}
                autoComplete="username"
              />
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <label className="text-sm font-medium" style={{ color: 'var(--foreground)' }}>Mot de passe</label>
                <a href="#" className="text-xs underline underline-offset-2 hover:opacity-70" style={{ color: 'var(--primary)' }}>
                  Mot de passe oublié ?
                </a>
              </div>
              <div className="relative">
                <input
                  type={showPw ? 'text' : 'password'}
                  value={password}
                  onChange={e => { setPassword(e.target.value); setError('') }}
                  placeholder="••••••••"
                  className="w-full rounded-lg px-3.5 py-2.5 pr-10 text-sm outline-none"
                  style={{ border: '1px solid var(--border)', background: 'white', color: 'var(--foreground)' }}
                  autoComplete="current-password"
                />
                <button type="button" onClick={() => setShowPw(v => !v)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 hover:opacity-70"
                  style={{ color: 'var(--muted-foreground)' }} tabIndex={-1}>
                  {showPw
                    ? <svg width="17" height="17" viewBox="0 0 24 24" fill="none"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/><line x1="1" y1="1" x2="23" y2="23" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/></svg>
                    : <svg width="17" height="17" viewBox="0 0 24 24" fill="none"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8S1 12 1 12z" stroke="currentColor" strokeWidth="1.8"/><circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="1.8"/></svg>
                  }
                </button>
              </div>
            </div>

            <label className="flex items-center gap-2.5 cursor-pointer select-none">
              <div
                onClick={() => setRemember(v => !v)}
                className="flex h-4 w-4 items-center justify-center rounded transition-colors cursor-pointer"
                style={{ background: remember ? 'var(--primary)' : 'white', border: `1.5px solid ${remember ? 'var(--primary)' : 'var(--border)'}` }}
              >
                {remember && <svg width="10" height="10" viewBox="0 0 12 12" fill="none"><path d="M2 6l3 3 5-5" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>}
              </div>
              <span className="text-sm" style={{ color: 'var(--muted-foreground)' }}>Se souvenir de moi</span>
            </label>

            <button
              type="submit"
              disabled={loading}
              className="flex w-full items-center justify-center gap-2 rounded-lg py-2.5 text-sm font-medium transition-opacity hover:opacity-90 disabled:opacity-60 mt-2"
              style={{ background: 'var(--primary)', color: 'var(--primary-foreground)' }}
            >
              {loading ? (
                <>
                  <svg className="animate-spin" width="15" height="15" viewBox="0 0 24 24" fill="none">
                    <circle cx="12" cy="12" r="10" stroke="rgba(255,255,255,0.3)" strokeWidth="3"/>
                    <path d="M12 2a10 10 0 0 1 10 10" stroke="white" strokeWidth="3" strokeLinecap="round"/>
                  </svg>
                  Connexion en cours…
                </>
              ) : 'Se connecter'}
            </button>
          </form>

          <p className="mt-8 text-xs text-center" style={{ color: 'var(--muted-foreground)' }}>
            Problème de connexion ? Contactez l'administrateur système.
          </p>
          <p className="mt-2 text-xs text-center" style={{ color: 'var(--muted-foreground)' }}>
            Déconnexion automatique après 30 min d'inactivité.
          </p>
        </div>
      </div>
    </div>
  )
}
