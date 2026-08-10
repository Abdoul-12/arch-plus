import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { activityLog as seedActivity, archives as seedArchives, documents as seedDocuments, patients as seedPatients, users as seedUsers, type ActivityEntry, type ArchiveEntry, type Document, type Patient, type User } from './mock'

type Session = { userId: string } | null
export type MedicalEntry = { id: string; patientId: string; type: 'consultation' | 'diagnostic' | 'ordonnance' | 'examen' | 'observation'; titre: string; contenu: string; date: string; auteur: string }

type Store = {
  patients: Patient[]
  documents: Document[]
  archives: ArchiveEntry[]
  users: User[]
  activity: ActivityEntry[]
  medicalEntries: MedicalEntry[]
  session: Session
  currentUser: User | null
  login: (email: string, password: string) => boolean
  logout: () => void
  addPatient: (patient: Patient) => void
  updatePatient: (patient: Patient) => void
  addDocument: (document: Document) => void
  addUser: (user: User) => void
  updateUser: (user: User) => void
  deleteUser: (id: string) => void
  toggleUser: (id: string) => void
  archivePatient: (patientId: string, motif?: string) => void
  restoreArchive: (archiveId: string) => void
  verifyArchive: (archiveId: string) => void
  addMedicalEntry: (entry: MedicalEntry) => void
  importBackup: (data: string) => boolean
  exportBackup: () => string
  resetDemo: () => void
}

const StoreContext = createContext<Store | null>(null)

function load<T>(key: string, fallback: T): T {
  try {
    const value = localStorage.getItem(key)
    return value ? JSON.parse(value) : fallback
  } catch {
    return fallback
  }
}

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [patients, setPatients] = useState(() => load('archplus.patients', seedPatients))
  const [documents, setDocuments] = useState(() => load('archplus.documents', seedDocuments))
  const [archives, setArchives] = useState(() => load('archplus.archives', seedArchives))
  const [users, setUsers] = useState(() => load('archplus.users', seedUsers))
  const [activity, setActivity] = useState(() => load('archplus.activity', seedActivity))
  const [medicalEntries, setMedicalEntries] = useState<MedicalEntry[]>(() => load('archplus.medical', []))
  const [session, setSession] = useState<Session>(() => load('archplus.session', null))

  useEffect(() => localStorage.setItem('archplus.patients', JSON.stringify(patients)), [patients])
  useEffect(() => localStorage.setItem('archplus.documents', JSON.stringify(documents)), [documents])
  useEffect(() => localStorage.setItem('archplus.archives', JSON.stringify(archives)), [archives])
  useEffect(() => localStorage.setItem('archplus.users', JSON.stringify(users)), [users])
  useEffect(() => localStorage.setItem('archplus.activity', JSON.stringify(activity)), [activity])
  useEffect(() => localStorage.setItem('archplus.medical', JSON.stringify(medicalEntries)), [medicalEntries])
  useEffect(() => session ? localStorage.setItem('archplus.session', JSON.stringify(session)) : localStorage.removeItem('archplus.session'), [session])

  const currentUser = users.find(user => user.id === session?.userId && user.actif) ?? null

  const log = (action: string, dossier = '—', resultat: ActivityEntry['resultat'] = 'succès') => setActivity(items => [{
    id: `l-${Date.now()}`, date: new Date().toLocaleString('fr-FR'), utilisateur: currentUser ? `${currentUser.nom} ${currentUser.prenom}` : 'Système',
    role: currentUser?.role ?? 'administrateur', action, dossier, appareil: 'Navigateur web', resultat,
  }, ...items])

  const value = useMemo<Store>(() => ({
    patients,
    documents,
    archives,
    users,
    activity,
    medicalEntries,
    session,
    currentUser,
    login(email, password) {
      const user = users.find(item => item.email.toLowerCase() === email.trim().toLowerCase() && item.actif)
      if (!user || password !== 'Arch+2026') return false
      setSession({ userId: user.id })
      return true
    },
    logout: () => { log('Déconnexion du système'); setSession(null) },
    addPatient: patient => { setPatients(items => [patient, ...items]); log('Création dossier patient', patient.numeroDossier) },
    updatePatient: patient => { setPatients(items => items.map(item => item.id === patient.id ? patient : item)); log('Modification dossier patient', patient.numeroDossier) },
    addDocument: document => { setDocuments(items => [document, ...items]); const patient = patients.find(item => item.id === document.patientId); log('Ajout document médical', patient?.numeroDossier) },
    addUser: user => { setUsers(items => [user, ...items]); log('Création compte utilisateur') },
    updateUser: user => { setUsers(items => items.map(item => item.id === user.id ? user : item)); log('Modification compte utilisateur') },
    deleteUser: id => { setUsers(items => items.filter(item => item.id !== id)); log('Suppression compte utilisateur') },
    toggleUser: id => { setUsers(items => items.map(user => user.id === id ? { ...user, actif: !user.actif } : user)); log('Activation/désactivation compte utilisateur') },
    archivePatient(patientId, motif = 'Archivage manuel') {
      const patient = patients.find(item => item.id === patientId)
      if (!patient) return
      setPatients(items => items.map(item => item.id === patientId ? { ...item, statut: 'archive' } : item))
      setArchives(items => [{
        id: `a-${Date.now()}`,
        numeroDossier: patient.numeroDossier,
        patient: `${patient.nom} ${patient.prenom}`,
        service: patient.service,
        dateArchivage: new Date().toISOString().slice(0, 10),
        auteur: currentUser ? `${currentUser.nom} ${currentUser.prenom}` : 'Système',
        motif,
        dureeConservation: '10 ans',
        statut: 'archive',
        integrite: 'ok',
      }, ...items])
      log('Archivage dossier', patient.numeroDossier)
    },
    restoreArchive(archiveId) {
      const archive = archives.find(item => item.id === archiveId)
      if (!archive) return
      setArchives(items => items.map(item => item.id === archiveId ? { ...item, statut: 'restaure' } : item))
      setPatients(items => items.map(item => item.numeroDossier === archive.numeroDossier ? { ...item, statut: 'actif' } : item))
      log('Restauration dossier', archive.numeroDossier)
    },
    verifyArchive(archiveId) { setArchives(items => items.map(item => item.id === archiveId ? { ...item, integrite: 'ok' } : item)); log('Vérification intégrité archive') },
    addMedicalEntry(entry) { setMedicalEntries(items => [entry, ...items]); const patient = patients.find(item => item.id === entry.patientId); log(`Ajout ${entry.type}`, patient?.numeroDossier) },
    exportBackup: () => JSON.stringify({ version: 1, exportedAt: new Date().toISOString(), patients, documents, archives, users, activity, medicalEntries }, null, 2),
    importBackup(data) {
      try {
        const backup = JSON.parse(data)
        if (!Array.isArray(backup.patients) || !Array.isArray(backup.users)) return false
        setPatients(backup.patients); setDocuments(backup.documents ?? []); setArchives(backup.archives ?? []); setUsers(backup.users); setActivity(backup.activity ?? []); setMedicalEntries(backup.medicalEntries ?? [])
        return true
      } catch { return false }
    },
    resetDemo() {
      setPatients(seedPatients); setDocuments(seedDocuments); setArchives(seedArchives); setUsers(seedUsers); setSession(null)
      Object.keys(localStorage).filter(key => key.startsWith('archplus.')).forEach(key => localStorage.removeItem(key))
    },
  }), [patients, documents, archives, users, activity, medicalEntries, session, currentUser])

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
}

export function useStore() {
  const store = useContext(StoreContext)
  if (!store) throw new Error('useStore must be used inside StoreProvider')
  return store
}
