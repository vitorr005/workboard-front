import { useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext.jsx'

// Navbar fixa no topo: botão de menu (celular), título da página e dados do usuário logado.
export default function Navbar({ onAbrirMenu }) {
  const { usuario, logout } = useAuth()
  const navigate = useNavigate()

  function handleSair() {
    logout()
    navigate('/login')
  }

  const iniciais = usuario?.nome
    ?.split(' ')
    .map((parte) => parte[0])
    .slice(0, 2)
    .join('')
    .toUpperCase()

  return (
    <header className="sticky top-0 z-20 flex h-16 items-center justify-between border-b border-slate-200 bg-white px-4 sm:px-6">
      <button
        type="button"
        onClick={onAbrirMenu}
        className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 lg:hidden"
        aria-label="Abrir menu de navegação"
      >
        ☰
      </button>

      <div className="hidden lg:block" />

      <div className="flex items-center gap-3">
        <div className="hidden text-right sm:block">
          <p className="text-sm font-medium text-ink-900">{usuario?.nome}</p>
          <p className="text-xs text-slate-500">
            {usuario?.tipo === 'GESTOR' ? 'Gestor' : 'Funcionário'}
          </p>
        </div>
        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-100 text-sm font-semibold text-brand-700">
          {iniciais}
        </div>
        <button onClick={handleSair} className="btn-ghost" type="button">
          Sair
        </button>
      </div>
    </header>
  )
}
