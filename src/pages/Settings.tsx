import { useRef, useState } from 'react'
import { useStore } from '../data/store'

const SECTIONS = ['Établissement', 'Services', 'Archivage', 'Fichiers autorisés', 'Notifications', 'Sécurité', 'Sauvegardes']

export default function Settings() {
  const { exportBackup, importBackup } = useStore()
  const backupInput = useRef<HTMLInputElement>(null)
  const [section, setSection] = useState('Établissement')
  const [saved, setSaved] = useState(false)
  const [nom, setNom] = useState('Centre Hospitalier Universitaire de Libreville')
  const [ville, setVille] = useState('Libreville')
  const [pays, setPays] = useState('Gabon')
  const [tel, setTel] = useState('+241 01 76 00 00')
  const [email, setEmail] = useState('contact@chul-lb.ga')
  const [autoLogout, setAutoLogout] = useState('30')
  const [twoFactor, setTwoFactor] = useState(false)
  const [notifEmail, setNotifEmail] = useState(true)
  const [notifSys, setNotifSys] = useState(true)
  const [backupFreq, setBackupFreq] = useState('daily')
  const [retention, setRetention] = useState('10')
  const [services, setServices] = useState(() => { try { return JSON.parse(localStorage.getItem('archplus.services') || '') } catch { return ['Urgences', 'Médecine interne', 'Chirurgie', 'Pédiatrie', 'Gynécologie-Obstétrique', 'Radiologie', 'Laboratoire', 'Cardiologie', 'Neurologie', 'Administration générale'] } })

  const save = async () => {
    localStorage.setItem('archplus.settings', JSON.stringify({ nom, ville, pays, tel, email, autoLogout, twoFactor, notifEmail, notifSys, backupFreq, retention }))
    localStorage.setItem('archplus.services', JSON.stringify(services))
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  const downloadBackup = () => {
    const blob = new Blob([exportBackup()], { type: 'application/json' }); const url = URL.createObjectURL(blob)
    const link = document.createElement('a'); link.href = url; link.download = `archplus-sauvegarde-${new Date().toISOString().slice(0, 10)}.json`; link.click(); URL.revokeObjectURL(url)
  }

  const restoreBackup = async (file?: File) => {
    if (!file) return
    const ok = importBackup(await file.text())
    window.alert(ok ? 'Sauvegarde restaurée avec succès.' : 'Fichier de sauvegarde invalide.')
  }

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <div className="mb-6">
        <h1 className="text-xl font-semibold" style={{ color: 'var(--foreground)' }}>Paramètres</h1>
        <p className="text-sm mt-0.5" style={{ color: 'var(--muted-foreground)' }}>Configuration du système Arch+</p>
      </div>

      <div className="flex gap-6">
        {/* Sidebar */}
        <nav className="w-48 flex-shrink-0 space-y-0.5">
          {SECTIONS.map(s => (
            <button key={s} onClick={() => setSection(s)}
              className="flex w-full items-center rounded-lg px-3 py-2.5 text-sm transition-colors text-left"
              style={{
                background: section === s ? 'var(--secondary)' : '',
                color: section === s ? 'var(--primary)' : 'var(--muted-foreground)',
                fontWeight: section === s ? 500 : 400,
              }}>
              {s}
            </button>
          ))}
        </nav>

        {/* Content */}
        <div className="flex-1 rounded-xl p-6 space-y-6" style={{ background: 'var(--card)', border: '1px solid var(--border)' }}>

          {section === 'Établissement' && (
            <>
              <SectionHeader title="Informations de l'établissement" />
              <div className="grid grid-cols-2 gap-4">
                <div className="col-span-2 space-y-1.5">
                  <Label>Nom de l'établissement</Label>
                  <input className={inp()} value={nom} onChange={e => setNom(e.target.value)} />
                </div>
                <div className="space-y-1.5">
                  <Label>Ville</Label>
                  <input className={inp()} value={ville} onChange={e => setVille(e.target.value)} />
                </div>
                <div className="space-y-1.5">
                  <Label>Pays</Label>
                  <input className={inp()} value={pays} onChange={e => setPays(e.target.value)} />
                </div>
                <div className="space-y-1.5">
                  <Label>Téléphone</Label>
                  <input className={inp()} value={tel} onChange={e => setTel(e.target.value)} />
                </div>
                <div className="space-y-1.5">
                  <Label>E-mail</Label>
                  <input type="email" className={inp()} value={email} onChange={e => setEmail(e.target.value)} />
                </div>
              </div>
            </>
          )}

          {section === 'Sécurité' && (
            <>
              <SectionHeader title="Paramètres de sécurité" />
              <div className="space-y-5">
                <div className="flex items-center justify-between py-3" style={{ borderBottom: '1px solid var(--border)' }}>
                  <div>
                    <p className="text-sm font-medium" style={{ color: 'var(--foreground)' }}>Déconnexion automatique</p>
                    <p className="text-xs mt-0.5" style={{ color: 'var(--muted-foreground)' }}>Durée d'inactivité avant déconnexion</p>
                  </div>
                  <select value={autoLogout} onChange={e => setAutoLogout(e.target.value)}
                    className="rounded-lg px-3 py-2 text-sm outline-none"
                    style={{ border: '1px solid var(--border)', background: 'white' }}>
                    <option value="15">15 minutes</option>
                    <option value="30">30 minutes</option>
                    <option value="60">1 heure</option>
                  </select>
                </div>
                <div className="flex items-center justify-between py-3" style={{ borderBottom: '1px solid var(--border)' }}>
                  <div>
                    <p className="text-sm font-medium" style={{ color: 'var(--foreground)' }}>Authentification à deux facteurs</p>
                    <p className="text-xs mt-0.5" style={{ color: 'var(--muted-foreground)' }}>Exiger un code en plus du mot de passe</p>
                  </div>
                  <Toggle value={twoFactor} onChange={setTwoFactor} />
                </div>
                <div className="rounded-lg px-4 py-3" style={{ background: '#fff3e0', border: '1px solid #f5d899' }}>
                  <p className="text-xs font-medium" style={{ color: '#8b5e0a' }}>⚠ Politique de mots de passe</p>
                  <p className="text-xs mt-1" style={{ color: '#a07020' }}>Minimum 8 caractères, dont une majuscule, un chiffre et un caractère spécial. Renouvellement obligatoire tous les 90 jours.</p>
                </div>
              </div>
            </>
          )}

          {section === 'Archivage' && (
            <>
              <SectionHeader title="Règles d'archivage" />
              <div className="space-y-4">
                <div className="space-y-1.5">
                  <Label>Durée de conservation par défaut (années)</Label>
                  <select className={inp()} value={retention} onChange={e => setRetention(e.target.value)}>
                    <option value="5">5 ans</option>
                    <option value="10">10 ans</option>
                    <option value="20">20 ans</option>
                    <option value="30">30 ans</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <p className="text-sm font-medium" style={{ color: 'var(--foreground)' }}>Durées spéciales par type de dossier</p>
                  {[
                    ['Dossiers pédiatriques', '20 ans après la majorité'],
                    ['Dossiers obstétricaux', '20 ans'],
                    ['Dossiers de patients décédés', '30 ans'],
                    ['Imagerie médicale', '10 ans'],
                  ].map(([type, duration]) => (
                    <div key={type} className="flex justify-between items-center rounded-lg px-4 py-3"
                      style={{ border: '1px solid var(--border)', background: 'var(--muted)' }}>
                      <span className="text-sm" style={{ color: 'var(--foreground)' }}>{type}</span>
                      <span className="text-xs" style={{ color: 'var(--primary)', fontWeight: 500 }}>{duration}</span>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}

          {section === 'Fichiers autorisés' && (
            <>
              <SectionHeader title="Formats de fichiers autorisés" />
              <div className="space-y-3">
                {[
                  { ext: 'PDF', desc: 'Documents textuels, comptes-rendus, ordonnances', enabled: true },
                  { ext: 'JPG / JPEG', desc: 'Photos, numérisation d\'images', enabled: true },
                  { ext: 'PNG', desc: 'Images haute qualité', enabled: true },
                  { ext: 'DICOM', desc: 'Imagerie médicale spécialisée', enabled: false },
                  { ext: 'DOC / DOCX', desc: 'Documents Word', enabled: false },
                ].map(f => (
                  <div key={f.ext} className="flex items-center justify-between rounded-lg px-4 py-3"
                    style={{ border: '1px solid var(--border)' }}>
                    <div className="flex items-center gap-3">
                      <span className="rounded px-2 py-0.5 text-xs font-bold"
                        style={{ background: f.enabled ? '#e8f0fd' : '#f5f5f5', color: f.enabled ? '#1a4bc0' : '#888' }}>
                        {f.ext}
                      </span>
                      <span className="text-sm" style={{ color: 'var(--muted-foreground)' }}>{f.desc}</span>
                    </div>
                    <span className="text-xs font-medium" style={{ color: f.enabled ? '#1a6b47' : '#888' }}>
                      {f.enabled ? '✓ Activé' : '✗ Désactivé'}
                    </span>
                  </div>
                ))}
              </div>
            </>
          )}

          {section === 'Notifications' && (
            <>
              <SectionHeader title="Préférences de notifications" />
              <div className="space-y-4">
                {[
                  { label: 'Notifications par e-mail', desc: 'Alertes et résumés envoyés par e-mail', value: notifEmail, onChange: setNotifEmail },
                  { label: 'Notifications système', desc: 'Alertes dans l\'interface Arch+', value: notifSys, onChange: setNotifSys },
                ].map(n => (
                  <div key={n.label} className="flex items-center justify-between py-3" style={{ borderBottom: '1px solid var(--border)' }}>
                    <div>
                      <p className="text-sm font-medium" style={{ color: 'var(--foreground)' }}>{n.label}</p>
                      <p className="text-xs mt-0.5" style={{ color: 'var(--muted-foreground)' }}>{n.desc}</p>
                    </div>
                    <Toggle value={n.value} onChange={n.onChange} />
                  </div>
                ))}
              </div>
            </>
          )}

          {section === 'Sauvegardes' && (
            <>
              <SectionHeader title="Configuration des sauvegardes" />
              <div className="space-y-4">
                <div className="flex gap-3 flex-wrap"><button onClick={downloadBackup} className="rounded-lg px-4 py-2 text-sm font-medium" style={{ background: 'var(--primary)', color: 'white' }}>Télécharger une sauvegarde</button><button onClick={() => backupInput.current?.click()} className="rounded-lg px-4 py-2 text-sm" style={{ border: '1px solid var(--border)' }}>Restaurer une sauvegarde</button><input ref={backupInput} type="file" accept="application/json,.json" className="hidden" onChange={e => restoreBackup(e.target.files?.[0])} /></div>
                <div className="space-y-1.5">
                  <Label>Fréquence de sauvegarde automatique</Label>
                  <select className={inp()} value={backupFreq} onChange={e => setBackupFreq(e.target.value)}>
                    <option value="hourly">Toutes les heures</option>
                    <option value="daily">Quotidienne</option>
                    <option value="weekly">Hebdomadaire</option>
                  </select>
                </div>
                <div className="rounded-xl p-4 space-y-3" style={{ background: 'var(--muted)', border: '1px solid var(--border)' }}>
                  <p className="text-sm font-medium" style={{ color: 'var(--foreground)' }}>Dernières sauvegardes</p>
                  {[
                    { date: '12/07/2025 02:00', size: '4.2 Go', status: 'Réussie' },
                    { date: '11/07/2025 02:00', size: '4.1 Go', status: 'Réussie' },
                    { date: '10/07/2025 02:00', size: '4.0 Go', status: 'Réussie' },
                  ].map(b => (
                    <div key={b.date} className="flex items-center justify-between">
                      <span className="text-xs" style={{ color: 'var(--foreground)' }}>{b.date}</span>
                      <span className="text-xs" style={{ color: 'var(--muted-foreground)' }}>{b.size}</span>
                      <span className="text-xs font-medium" style={{ color: '#1a6b47' }}>✓ {b.status}</span>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}

          {section === 'Services' && (
            <>
              <SectionHeader title="Services de l'établissement" />
              <div className="space-y-2">
                {services.map((s: string) => (
                  <div key={s} className="flex items-center justify-between rounded-lg px-4 py-3"
                    style={{ border: '1px solid var(--border)', background: 'var(--muted)' }}>
                    <span className="text-sm" style={{ color: 'var(--foreground)' }}>{s}</span>
                    <div className="flex gap-2">
                      <button onClick={() => { const value = window.prompt('Nom du service', s); if (value?.trim()) setServices((items: string[]) => items.map(item => item === s ? value.trim() : item)) }} className="text-xs hover:opacity-70" style={{ color: 'var(--primary)' }}>Modifier</button>
                      <button onClick={() => setServices((items: string[]) => items.filter(item => item !== s))} className="text-xs hover:opacity-70" style={{ color: '#c0392b' }}>Supprimer</button>
                    </div>
                  </div>
                ))}
                <button onClick={() => { const value = window.prompt('Nom du nouveau service'); if (value?.trim()) setServices((items: string[]) => [...items, value.trim()]) }} className="w-full rounded-lg py-2.5 text-sm hover:opacity-70 mt-2"
                  style={{ border: '1px dashed var(--border)', color: 'var(--primary)' }}>
                  + Ajouter un service
                </button>
              </div>
            </>
          )}

          <div className="flex justify-end pt-2" style={{ borderTop: '1px solid var(--border)' }}>
            <button onClick={save}
              className="rounded-lg px-5 py-2.5 text-sm font-medium hover:opacity-90"
              style={{ background: saved ? '#1a6b47' : 'var(--primary)', color: 'var(--primary-foreground)' }}>
              {saved ? '✓ Enregistré' : 'Enregistrer'}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

function SectionHeader({ title }: { title: string }) {
  return <h2 className="text-base font-semibold pb-4" style={{ color: 'var(--foreground)', borderBottom: '1px solid var(--border)' }}>{title}</h2>
}

function Label({ children }: { children: React.ReactNode }) {
  return <label className="block text-sm font-medium" style={{ color: 'var(--foreground)' }}>{children}</label>
}

function inp() {
  return 'w-full rounded-lg px-3.5 py-2.5 text-sm outline-none border border-[var(--border)] bg-white focus:border-[var(--primary)] focus:ring-2 focus:ring-[var(--primary)]/20'
}

function Toggle({ value, onChange }: { value: boolean; onChange: (v: boolean) => void }) {
  return (
    <button onClick={() => onChange(!value)}
      className="flex h-5 w-9 items-center rounded-full transition-all duration-200"
      style={{ background: value ? 'var(--primary)' : 'var(--muted)', padding: '2px' }}>
      <div className="h-4 w-4 rounded-full bg-white shadow-sm transition-all duration-200"
        style={{ transform: value ? 'translateX(16px)' : 'translateX(0)' }} />
    </button>
  )
}
