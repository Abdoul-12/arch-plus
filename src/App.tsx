import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import Layout from './components/Layout'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import Patients from './pages/Patients'
import PatientCreate from './pages/PatientCreate'
import PatientRecord from './pages/PatientRecord'
import Documents from './pages/Documents'
import Archives from './pages/Archives'
import Users from './pages/Users'
import AccountCreate from './pages/AccountCreate'
import Roles from './pages/Roles'
import ActivityLog from './pages/ActivityLog'
import Reports from './pages/Reports'
import Settings from './pages/Settings'
import { useStore } from './data/store'
import type { Role } from './data/mock'

function ProtectedLayout() {
  const { currentUser } = useStore()
  return currentUser ? <Layout /> : <Navigate to="/connexion" replace />
}

function RoleRoute({ roles, children }: { roles: Role[]; children: React.ReactNode }) {
  const { currentUser } = useStore()
  if (!currentUser) return <Navigate to="/connexion" replace />
  return roles.includes(currentUser.role) ? children : <Navigate to="/dashboard" replace />
}

const adminOnly: Role[] = ['administrateur']
const reportsRoles: Role[] = ['administrateur', 'direction']

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/connexion" element={<Login />} />
        <Route path="/" element={<ProtectedLayout />}>
          <Route index element={<Navigate to="/dashboard" replace />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="patients" element={<Patients />} />
          <Route path="patients/nouveau" element={<PatientCreate />} />
          <Route path="dossiers" element={<Patients />} />
          <Route path="dossiers/:id" element={<PatientRecord />} />
          <Route path="documents" element={<Documents />} />
          <Route path="archives" element={<RoleRoute roles={['administrateur', 'archives']}><Archives /></RoleRoute>} />
          <Route path="utilisateurs" element={<RoleRoute roles={adminOnly}><Users /></RoleRoute>} />
          <Route path="utilisateurs/nouveau" element={<RoleRoute roles={adminOnly}><AccountCreate /></RoleRoute>} />
          <Route path="roles" element={<RoleRoute roles={adminOnly}><Roles /></RoleRoute>} />
          <Route path="journal" element={<RoleRoute roles={adminOnly}><ActivityLog /></RoleRoute>} />
          <Route path="rapports" element={<RoleRoute roles={reportsRoles}><Reports /></RoleRoute>} />
          <Route path="parametres" element={<RoleRoute roles={adminOnly}><Settings /></RoleRoute>} />
        </Route>
        <Route path="*" element={<Navigate to="/connexion" replace />} />
      </Routes>
    </BrowserRouter>
  )
}
