export type Role = 'administrateur' | 'medecin' | 'secretaire' | 'archives' | 'direction'

export interface User {
  id: string
  nom: string
  prenom: string
  email: string
  role: Role
  service: string
  actif: boolean
  derniereConnexion: string
  dateCreation: string
}

export interface Patient {
  id: string
  numeroDossier: string
  nom: string
  prenom: string
  dateNaissance: string
  sexe: 'M' | 'F'
  telephone: string
  service: string
  statut: 'actif' | 'archive' | 'en_attente'
  derniereMaj: string
  adresse: string
  email: string
  groupeSanguin: string
  allergie: string
  contactUrgence: string
  telephoneUrgence: string
}

export interface Document {
  id: string
  nom: string
  type: string
  format: string
  taille: string
  service: string
  dateAjout: string
  patientId: string
  description: string
  statut: 'classe' | 'en_attente'
}

export interface ArchiveEntry {
  id: string
  numeroDossier: string
  patient: string
  service: string
  dateArchivage: string
  auteur: string
  motif: string
  dureeConservation: string
  statut: 'archive' | 'restaure'
  integrite: 'ok' | 'warning'
}

export interface ActivityEntry {
  id: string
  date: string
  utilisateur: string
  role: Role
  action: string
  dossier: string
  appareil: string
  resultat: 'succès' | 'échec' | 'refus'
}

export const SERVICES = [
  'Urgences', 'Médecine interne', 'Chirurgie', 'Pédiatrie',
  'Gynécologie-Obstétrique', 'Radiologie', 'Laboratoire',
  'Cardiologie', 'Neurologie', 'Administration générale',
]

export const ROLE_LABELS: Record<Role, string> = {
  administrateur: 'Administrateur',
  medecin: 'Médecin',
  secretaire: 'Secrétaire médicale',
  archives: 'Personnel des archives',
  direction: 'Direction',
}

export const ROLE_COLORS: Record<Role, { bg: string; text: string }> = {
  administrateur: { bg: '#fde8e8', text: '#c0392b' },
  medecin:        { bg: '#e8f3ee', text: '#1a6b47' },
  secretaire:     { bg: '#e8f0fd', text: '#1a4bc0' },
  archives:       { bg: '#fdf3e8', text: '#8b5e0a' },
  direction:      { bg: '#f0e8fd', text: '#6b1ab0' },
}

export const currentUser: User = {
  id: 'u1',
  nom: 'Ondo',
  prenom: 'Marie',
  email: 'marie.ondo@chul-lb.ga',
  role: 'administrateur',
  service: 'Administration générale',
  actif: true,
  derniereConnexion: '2025-07-12 08:34',
  dateCreation: '2024-01-15',
}

export const users: User[] = [
  { id: 'u1', nom: 'Ondo', prenom: 'Marie', email: 'marie.ondo@chul-lb.ga', role: 'administrateur', service: 'Administration générale', actif: true, derniereConnexion: '2025-07-12 08:34', dateCreation: '2024-01-15' },
  { id: 'u2', nom: 'Mboumba', prenom: 'Jean', email: 'jean.mboumba@chul-lb.ga', role: 'medecin', service: 'Médecine interne', actif: true, derniereConnexion: '2025-07-11 14:20', dateCreation: '2024-02-03' },
  { id: 'u3', nom: 'Nguema', prenom: 'Sophie', email: 's.nguema@chul-lb.ga', role: 'secretaire', service: 'Chirurgie', actif: true, derniereConnexion: '2025-07-12 07:55', dateCreation: '2024-02-10' },
  { id: 'u4', nom: 'Obame', prenom: 'Patrice', email: 'p.obame@chul-lb.ga', role: 'archives', service: 'Administration générale', actif: true, derniereConnexion: '2025-07-10 16:05', dateCreation: '2024-03-01' },
  { id: 'u5', nom: 'Mintsa', prenom: 'Claire', email: 'c.mintsa@chul-lb.ga', role: 'direction', service: 'Administration générale', actif: true, derniereConnexion: '2025-07-09 11:30', dateCreation: '2024-01-20' },
  { id: 'u6', nom: 'Nzoghe', prenom: 'Paul', email: 'p.nzoghe@chul-lb.ga', role: 'medecin', service: 'Pédiatrie', actif: false, derniereConnexion: '2025-06-28 09:10', dateCreation: '2024-04-12' },
  { id: 'u7', nom: 'Ella', prenom: 'Hélène', email: 'h.ella@chul-lb.ga', role: 'secretaire', service: 'Urgences', actif: true, derniereConnexion: '2025-07-12 06:45', dateCreation: '2024-05-05' },
  { id: 'u8', nom: 'Bourobou', prenom: 'Thierry', email: 't.bourobou@chul-lb.ga', role: 'medecin', service: 'Cardiologie', actif: true, derniereConnexion: '2025-07-11 17:22', dateCreation: '2024-06-18' },
]

export const patients: Patient[] = [
  { id: 'p1', numeroDossier: 'DOS-2025-001', nom: 'Owono', prenom: 'Bernadette', dateNaissance: '1978-04-15', sexe: 'F', telephone: '+241 06 12 34 56', service: 'Médecine interne', statut: 'actif', derniereMaj: '2025-07-10', adresse: 'Quartier Louis, Libreville', email: 'b.owono@gmail.com', groupeSanguin: 'A+', allergie: 'Pénicilline', contactUrgence: 'Owono Marc', telephoneUrgence: '+241 07 98 76 54' },
  { id: 'p2', numeroDossier: 'DOS-2025-002', nom: 'Nkoghe', prenom: 'Sylvain', dateNaissance: '1965-09-22', sexe: 'M', telephone: '+241 07 23 45 67', service: 'Cardiologie', statut: 'actif', derniereMaj: '2025-07-11', adresse: 'Cocotiers, Libreville', email: '', groupeSanguin: 'O+', allergie: 'Aucune connue', contactUrgence: 'Nkoghe Yvette', telephoneUrgence: '+241 06 11 22 33' },
  { id: 'p3', numeroDossier: 'DOS-2025-003', nom: 'Minko', prenom: 'Angélique', dateNaissance: '1990-01-30', sexe: 'F', telephone: '+241 06 55 66 77', service: 'Gynécologie-Obstétrique', statut: 'actif', derniereMaj: '2025-07-12', adresse: 'PK8, Libreville', email: 'a.minko@yahoo.fr', groupeSanguin: 'B+', allergie: 'Latex', contactUrgence: 'Minko Pierre', telephoneUrgence: '+241 07 44 55 66' },
  { id: 'p4', numeroDossier: 'DOS-2025-004', nom: 'Mba', prenom: 'Christophe', dateNaissance: '1952-11-08', sexe: 'M', telephone: '+241 07 88 99 00', service: 'Neurologie', statut: 'archive', derniereMaj: '2025-06-20', adresse: 'Lalala, Libreville', email: '', groupeSanguin: 'AB-', allergie: 'Iode', contactUrgence: 'Mba Joséphine', telephoneUrgence: '+241 06 77 88 99' },
  { id: 'p5', numeroDossier: 'DOS-2025-005', nom: 'Bongo', prenom: 'Sandrine', dateNaissance: '2000-06-14', sexe: 'F', telephone: '+241 06 33 44 55', service: 'Pédiatrie', statut: 'actif', derniereMaj: '2025-07-09', adresse: 'Nombakélé, Libreville', email: 's.bongo@hotmail.com', groupeSanguin: 'O-', allergie: 'Sulfamides', contactUrgence: 'Bongo René', telephoneUrgence: '+241 07 22 33 44' },
  { id: 'p6', numeroDossier: 'DOS-2025-006', nom: 'Koumba', prenom: 'Henri', dateNaissance: '1985-03-25', sexe: 'M', telephone: '+241 07 66 77 88', service: 'Chirurgie', statut: 'en_attente', derniereMaj: '2025-07-12', adresse: 'PK12, Libreville', email: 'h.koumba@gmail.com', groupeSanguin: 'A-', allergie: 'Aucune connue', contactUrgence: 'Koumba Anne', telephoneUrgence: '+241 06 55 44 33' },
  { id: 'p7', numeroDossier: 'DOS-2025-007', nom: 'Nze', prenom: 'Valérie', dateNaissance: '1973-08-19', sexe: 'F', telephone: '+241 06 99 00 11', service: 'Médecine interne', statut: 'actif', derniereMaj: '2025-07-08', adresse: 'Sotega, Libreville', email: '', groupeSanguin: 'B-', allergie: 'Codéine', contactUrgence: 'Nze Laurent', telephoneUrgence: '+241 07 88 77 66' },
  { id: 'p8', numeroDossier: 'DOS-2024-088', nom: 'Edzang', prenom: 'Gaston', dateNaissance: '1961-12-03', sexe: 'M', telephone: '+241 07 11 22 33', service: 'Radiologie', statut: 'archive', derniereMaj: '2025-05-15', adresse: 'Akanda, Gabon', email: '', groupeSanguin: 'O+', allergie: 'Aucune connue', contactUrgence: 'Edzang Marie', telephoneUrgence: '+241 06 00 99 88' },
]

export const documents: Document[] = [
  { id: 'd1', nom: 'Compte-rendu consultation cardiologie', type: 'Compte-rendu', format: 'PDF', taille: '1.2 Mo', service: 'Cardiologie', dateAjout: '2025-07-11', patientId: 'p2', description: 'CR de consultation du Dr Bourobou', statut: 'classe' },
  { id: 'd2', nom: 'Résultats analyse sanguine', type: 'Résultats examens', format: 'PDF', taille: '340 Ko', service: 'Laboratoire', dateAjout: '2025-07-10', patientId: 'p1', description: 'Bilan sanguin complet', statut: 'classe' },
  { id: 'd3', nom: 'Ordonnance archivée', type: 'Ordonnance', format: 'PDF', taille: '210 Ko', service: 'Médecine interne', dateAjout: '2025-07-09', patientId: 'p1', description: 'Ordonnance du 09/07/2025', statut: 'classe' },
  { id: 'd4', nom: 'Radio thorax face', type: 'Imagerie', format: 'JPG', taille: '4.8 Mo', service: 'Radiologie', dateAjout: '2025-07-08', patientId: 'p7', description: '', statut: 'en_attente' },
  { id: 'd5', nom: 'Dossier gynécologique initial', type: 'Dossier initial', format: 'PDF', taille: '890 Ko', service: 'Gynécologie-Obstétrique', dateAjout: '2025-07-12', patientId: 'p3', description: 'Ouverture de dossier', statut: 'classe' },
]

export const archives: ArchiveEntry[] = [
  { id: 'a1', numeroDossier: 'DOS-2025-004', patient: 'Mba Christophe', service: 'Neurologie', dateArchivage: '2025-06-20', auteur: 'Obame Patrice', motif: 'Fin de suivi', dureeConservation: '10 ans', statut: 'archive', integrite: 'ok' },
  { id: 'a2', numeroDossier: 'DOS-2024-088', patient: 'Edzang Gaston', service: 'Radiologie', dateArchivage: '2025-05-15', auteur: 'Obame Patrice', motif: 'Dossier inactif > 12 mois', dureeConservation: '10 ans', statut: 'archive', integrite: 'ok' },
  { id: 'a3', numeroDossier: 'DOS-2024-055', patient: 'Lessamy Elise', service: 'Chirurgie', dateArchivage: '2025-04-30', auteur: 'Nguema Sophie', motif: 'Post-opératoire clôturé', dureeConservation: '20 ans', statut: 'restaure', integrite: 'ok' },
  { id: 'a4', numeroDossier: 'DOS-2023-212', patient: 'Moubamba Roger', service: 'Pédiatrie', dateArchivage: '2025-03-10', auteur: 'Obame Patrice', motif: 'Patient décédé', dureeConservation: '30 ans', statut: 'archive', integrite: 'warning' },
]

export const activityLog: ActivityEntry[] = [
  { id: 'l1', date: '2025-07-12 08:45', utilisateur: 'Nguema Sophie', role: 'secretaire', action: 'Création dossier patient', dossier: 'DOS-2025-006', appareil: 'PC-SEC-03 · Chrome', resultat: 'succès' },
  { id: 'l2', date: '2025-07-12 08:34', utilisateur: 'Ondo Marie', role: 'administrateur', action: 'Connexion au système', dossier: '—', appareil: 'PC-ADM-01 · Firefox', resultat: 'succès' },
  { id: 'l3', date: '2025-07-11 17:22', utilisateur: 'Bourobou Thierry', role: 'medecin', action: 'Ajout document médical', dossier: 'DOS-2025-002', appareil: 'PC-MED-07 · Chrome', resultat: 'succès' },
  { id: 'l4', date: '2025-07-11 15:10', utilisateur: 'Obame Patrice', role: 'archives', action: 'Archivage dossier', dossier: 'DOS-2024-088', appareil: 'PC-ARC-01 · Edge', resultat: 'succès' },
  { id: 'l5', date: '2025-07-11 14:20', utilisateur: 'Mboumba Jean', role: 'medecin', action: 'Consultation dossier patient', dossier: 'DOS-2025-001', appareil: 'PC-MED-02 · Chrome', resultat: 'succès' },
  { id: 'l6', date: '2025-07-11 12:05', utilisateur: 'Inconnu', role: 'secretaire', action: 'Tentative de connexion', dossier: '—', appareil: 'IP 197.158.42.1 · Chrome', resultat: 'échec' },
  { id: 'l7', date: '2025-07-10 16:05', utilisateur: 'Obame Patrice', role: 'archives', action: 'Export rapport archivage', dossier: '—', appareil: 'PC-ARC-01 · Edge', resultat: 'succès' },
  { id: 'l8', date: '2025-07-10 11:30', utilisateur: 'Mintsa Claire', role: 'direction', action: 'Consultation statistiques', dossier: '—', appareil: 'PC-DIR-01 · Safari', resultat: 'succès' },
  { id: 'l9', date: '2025-07-09 09:15', utilisateur: 'Nguema Sophie', role: 'secretaire', action: 'Modification dossier patient', dossier: 'DOS-2025-005', appareil: 'PC-SEC-03 · Chrome', resultat: 'succès' },
  { id: 'l10', date: '2025-07-09 08:50', utilisateur: 'Mboumba Jean', role: 'medecin', action: 'Accès dossier refusé', dossier: 'DOS-2025-006', appareil: 'PC-MED-02 · Chrome', resultat: 'refus' },
]
