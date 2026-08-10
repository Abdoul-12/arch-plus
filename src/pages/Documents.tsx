import { useState, useRef } from 'react'
import type { Document } from '../data/mock'
import { useStore } from '../data/store'

const DOC_TYPES = ['Compte-rendu', 'Résultats examens', 'Ordonnance', 'Imagerie', 'Dossier initial', 'Certificat', 'Autre']
const SERVICES = ['Urgences', 'Médecine interne', 'Chirurgie', 'Pédiatrie', 'Gynécologie-Obstétrique', 'Radiologie', 'Laboratoire', 'Cardiologie', 'Neurologie']

export default function Documents() {
  const { documents, patients, addDocument } = useStore()
  const [showUpload, setShowUpload] = useState(false)
  const [dragOver, setDragOver] = useState(false)
  const [uploading, setUploading] = useState(false)
  const [uploadDone, setUploadDone] = useState(false)
  const [uploadFile, setUploadFile] = useState<string>('')
  const [docType, setDocType] = useState('')
  const [docService, setDocService] = useState('')
  const [docDate, setDocDate] = useState('')
  const [docDesc, setDocDesc] = useState('')
  const [docPatient, setDocPatient] = useState('')
  const [progress, setProgress] = useState(0)
  const fileRef = useRef<HTMLInputElement>(null)

  const simulateUpload = (name: string) => {
    setUploadFile(name)
    setProgress(0)
    setUploading(true)
    setUploadDone(false)
    let p = 0
    const iv = setInterval(() => {
      p += Math.random() * 25
      if (p >= 100) { p = 100; clearInterval(iv); setUploading(false); setUploadDone(true) }
      setProgress(Math.min(p, 100))
    }, 200)
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault(); setDragOver(false)
    const file = e.dataTransfer.files[0]
    if (file) simulateUpload(file.name)
  }

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) simulateUpload(file.name)
  }

  const saveDocument = () => {
    if (!uploadDone || !docType || !docPatient) return
    const extension = uploadFile.split('.').pop()?.toUpperCase() || 'PDF'
    const document: Document = {
      id: `d-${Date.now()}`, nom: uploadFile, type: docType, format: extension,
      taille: 'Fichier local', service: docService || 'Non classé', dateAjout: docDate || new Date().toISOString().slice(0, 10),
      patientId: docPatient, description: docDesc, statut: 'classe',
    }
    addDocument(document)
    setShowUpload(false)
  }

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-semibold" style={{ color: 'var(--foreground)' }}>Documents</h1>
          <p className="text-sm mt-0.5" style={{ color: 'var(--muted-foreground)' }}>Numérisation et classement des documents médicaux</p>
        </div>
        <button onClick={() => { setShowUpload(true); setUploadDone(false); setUploadFile('') }}
          className="flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-medium hover:opacity-90"
          style={{ background: 'var(--primary)', color: 'var(--primary-foreground)' }}>
          + Ajouter un document
        </button>
      </div>

      {/* Upload modal */}
      {showUpload && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ background: 'rgba(0,0,0,0.45)' }}>
          <div className="w-full max-w-lg rounded-2xl p-6 shadow-xl space-y-5" style={{ background: 'var(--card)' }}>
            <div className="flex items-center justify-between">
              <h2 className="text-base font-semibold" style={{ color: 'var(--foreground)' }}>Ajouter un document</h2>
              <button onClick={() => setShowUpload(false)} className="hover:opacity-70" style={{ color: 'var(--muted-foreground)' }}>✕</button>
            </div>

            {/* Drop zone */}
            <div
              className="rounded-xl border-2 border-dashed flex flex-col items-center justify-center py-8 gap-3 cursor-pointer transition-colors"
              style={{ borderColor: dragOver ? 'var(--primary)' : 'var(--border)', background: dragOver ? 'var(--secondary)' : '' }}
              onDragOver={e => { e.preventDefault(); setDragOver(true) }}
              onDragLeave={() => setDragOver(false)}
              onDrop={handleDrop}
              onClick={() => fileRef.current?.click()}
            >
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" style={{ color: 'var(--muted-foreground)' }}>
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" stroke="currentColor" strokeWidth="1.5"/>
                <polyline points="17 8 12 3 7 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                <line x1="12" y1="3" x2="12" y2="15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
              </svg>
              {uploadFile ? (
                <p className="text-sm font-medium" style={{ color: 'var(--foreground)' }}>{uploadFile}</p>
              ) : (
                <>
                  <p className="text-sm font-medium" style={{ color: 'var(--foreground)' }}>Glissez un fichier ici</p>
                  <p className="text-xs" style={{ color: 'var(--muted-foreground)' }}>PDF, JPG, PNG · Max 10 Mo</p>
                </>
              )}
              <input ref={fileRef} type="file" className="hidden" accept=".pdf,.jpg,.png" onChange={handleFileSelect} />
            </div>

            {/* Progress */}
            {(uploading || uploadDone) && (
              <div className="space-y-1.5">
                <div className="flex justify-between text-xs">
                  <span style={{ color: 'var(--muted-foreground)' }}>{uploading ? 'Téléversement…' : 'Téléversement terminé'}</span>
                  <span style={{ color: uploadDone ? '#1a6b47' : 'var(--muted-foreground)' }}>{Math.round(progress)}%</span>
                </div>
                <div className="h-1.5 rounded-full overflow-hidden" style={{ background: 'var(--muted)' }}>
                  <div className="h-full rounded-full transition-all duration-200" style={{ width: `${progress}%`, background: uploadDone ? '#1a6b47' : 'var(--primary)' }} />
                </div>
              </div>
            )}

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-sm font-medium" style={{ color: 'var(--foreground)' }}>Type de document</label>
                <select className="w-full rounded-lg px-3 py-2 text-sm outline-none" style={{ border: '1px solid var(--border)', background: 'white' }}
                  value={docType} onChange={e => setDocType(e.target.value)}>
                  <option value="">Sélectionner…</option>
                  {DOC_TYPES.map(t => <option key={t}>{t}</option>)}
                </select>
              </div>
              <div className="space-y-1.5">
                <label className="text-sm font-medium" style={{ color: 'var(--foreground)' }}>Service</label>
                <select className="w-full rounded-lg px-3 py-2 text-sm outline-none" style={{ border: '1px solid var(--border)', background: 'white' }}
                  value={docService} onChange={e => setDocService(e.target.value)}>
                  <option value="">Sélectionner…</option>
                  {SERVICES.map(s => <option key={s}>{s}</option>)}
                </select>
              </div>
              <div className="space-y-1.5">
                <label className="text-sm font-medium" style={{ color: 'var(--foreground)' }}>Date du document</label>
                <input type="date" className="w-full rounded-lg px-3 py-2 text-sm outline-none" style={{ border: '1px solid var(--border)', background: 'white' }}
                  value={docDate} onChange={e => setDocDate(e.target.value)} />
              </div>
              <div className="space-y-1.5">
                <label className="text-sm font-medium" style={{ color: 'var(--foreground)' }}>Patient associé</label>
                <select className="w-full rounded-lg px-3 py-2 text-sm outline-none" style={{ border: '1px solid var(--border)', background: 'white' }}
                  value={docPatient} onChange={e => setDocPatient(e.target.value)}>
                  <option value="">Sélectionner…</option>
                  {patients.map(p => <option key={p.id} value={p.id}>{p.prenom} {p.nom}</option>)}
                </select>
              </div>
            </div>
            <div className="space-y-1.5">
              <label className="text-sm font-medium" style={{ color: 'var(--foreground)' }}>Description</label>
              <input type="text" placeholder="Brève description du document…" className="w-full rounded-lg px-3 py-2 text-sm outline-none"
                style={{ border: '1px solid var(--border)', background: 'white' }}
                value={docDesc} onChange={e => setDocDesc(e.target.value)} />
            </div>

            <div className="flex gap-3 pt-1">
              <button onClick={() => setShowUpload(false)} className="flex-1 rounded-lg py-2.5 text-sm hover:opacity-70"
                style={{ border: '1px solid var(--border)', color: 'var(--muted-foreground)' }}>
                Annuler
              </button>
              <button
                disabled={!uploadDone || !docType || !docPatient}
                className="flex-1 rounded-lg py-2.5 text-sm font-medium hover:opacity-90 disabled:opacity-40"
                style={{ background: 'var(--primary)', color: 'var(--primary-foreground)' }}
                onClick={saveDocument}
              >
                Valider et classer
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Document list */}
      <div className="rounded-xl overflow-hidden" style={{ background: 'var(--card)', border: '1px solid var(--border)' }}>
        <div className="px-5 py-4" style={{ borderBottom: '1px solid var(--border)', background: 'var(--muted)' }}>
          <div className="grid grid-cols-6 gap-4">
            {['Nom du fichier', 'Type', 'Format', 'Service', 'Date', 'Statut'].map(h => (
              <p key={h} className="text-xs font-medium" style={{ color: 'var(--muted-foreground)' }}>{h}</p>
            ))}
          </div>
        </div>
        {documents.map((doc, i) => {
          const p = patients.find(p => p.id === doc.patientId)
          return (
            <div key={doc.id} className="grid grid-cols-6 gap-4 items-center px-5 py-4 hover:bg-muted transition-colors cursor-pointer"
              style={{ borderBottom: i < documents.length - 1 ? '1px solid var(--border)' : '' }}>
              <div>
                <p className="text-sm font-medium truncate" style={{ color: 'var(--foreground)' }}>{doc.nom}</p>
                {p && <p className="text-xs" style={{ color: 'var(--muted-foreground)' }}>{p.prenom} {p.nom}</p>}
              </div>
              <p className="text-xs" style={{ color: 'var(--muted-foreground)' }}>{doc.type}</p>
              <span className="inline-flex items-center rounded px-2 py-0.5 text-xs font-semibold"
                style={{ background: doc.format === 'PDF' ? '#fde8e8' : '#e8f0fd', color: doc.format === 'PDF' ? '#c0392b' : '#1a4bc0' }}>
                {doc.format}
              </span>
              <p className="text-xs" style={{ color: 'var(--muted-foreground)' }}>{doc.service}</p>
              <p className="text-xs" style={{ color: 'var(--muted-foreground)' }}>{new Date(doc.dateAjout).toLocaleDateString('fr-FR')}</p>
              <span className="rounded-full px-2.5 py-1 text-xs font-medium"
                style={{ background: doc.statut === 'classe' ? '#e8f3ee' : '#fff3e0', color: doc.statut === 'classe' ? '#1a6b47' : '#8b5e0a' }}>
                {doc.statut === 'classe' ? 'Classé' : 'En attente'}
              </span>
            </div>
          )
        })}
      </div>
    </div>
  )
}
