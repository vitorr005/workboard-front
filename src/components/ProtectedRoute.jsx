import { Navigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'
import { Carregando } from './Common/Feedback.jsx'

/**
 * Protege uma rota: só deixa passar quem está logado.
 * Se "apenasGestor" for true, funcionários são redirecionados para o próprio dashboard.
 */
export default function ProtectedRoute({ children, apenasGestor = false }) {
  const { estaLogado, ehGestor, carregando } = useAuth()

  if (carregando) {
    return <Carregando texto="Verificando sessão..." />
  }

  if (!estaLogado) {
    return <Navigate to="/login" replace />
  }

  if (apenasGestor && !ehGestor) {
    return <Navigate to="/dashboard" replace />
  }

  return children
}
