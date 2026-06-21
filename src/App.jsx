import { Routes, Route, Navigate } from 'react-router-dom'
import { useAuth } from './context/AuthContext.jsx'
import ProtectedRoute from './components/ProtectedRoute.jsx'
import Layout from './components/Layout/Layout.jsx'

import Login from './pages/Login/Login.jsx'
import DashboardGestor from './pages/DashboardGestor/DashboardGestor.jsx'
import DashboardFuncionario from './pages/DashboardFuncionario/DashboardFuncionario.jsx'
import TaskForm from './pages/TaskForm/TaskForm.jsx'
import Usuarios from './pages/Usuarios/Usuarios.jsx'

// Mostra o dashboard correto de acordo com o tipo do usuário logado.
function Dashboard() {
  const { ehGestor } = useAuth()
  return ehGestor ? <DashboardGestor /> : <DashboardFuncionario />
}

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />

      {/* Todas as rotas abaixo usam o Layout (sidebar + navbar) e exigem login */}
      <Route
        element={
          <ProtectedRoute>
            <Layout />
          </ProtectedRoute>
        }
      >
        <Route path="/dashboard" element={<Dashboard />} />

        <Route
          path="/tarefas/nova"
          element={
            <ProtectedRoute apenasGestor>
              <TaskForm />
            </ProtectedRoute>
          }
        />
        <Route
          path="/tarefas/:id/editar"
          element={
            <ProtectedRoute apenasGestor>
              <TaskForm />
            </ProtectedRoute>
          }
        />

        <Route
          path="/usuarios"
          element={
            <ProtectedRoute apenasGestor>
              <Usuarios />
            </ProtectedRoute>
          }
        />
      </Route>

      <Route path="/" element={<Navigate to="/dashboard" replace />} />
      <Route path="*" element={<Navigate to="/dashboard" replace />} />
    </Routes>
  )
}
