import { NavLink } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext.jsx'

// Ícones simples (texto/emoji) para não depender de bibliotecas extras.
const itensMenu = [
  { rota: '/dashboard', label: 'Painel', icone: '📋', somenteGestor: false },
  { rota: '/usuarios', label: 'Usuários', icone: '👥', somenteGestor: true },
]

/**
 * Sidebar lateral de navegação.
 * No celular ela se comporta como um menu "gaveta" (drawer):
 * fica escondida fora da tela e aparece quando "aberta" é true.
 */
export default function Sidebar({ aberta, onFechar }) {
  const { ehGestor } = useAuth()

  return (
    <>
      {/* Fundo escuro por trás do menu, visível apenas no celular quando o menu está aberto */}
      {aberta && (
        <div
          className="fixed inset-0 z-30 bg-black/40 lg:hidden"
          onClick={onFechar}
          aria-hidden="true"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-40 w-64 bg-ink-900 text-slate-200 transition-transform duration-200
          lg:translate-x-0 lg:static lg:z-auto
          ${aberta ? 'translate-x-0' : '-translate-x-full'}`}
      >
        <div className="flex h-16 items-center gap-2 px-6">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-500 font-display text-sm font-bold text-white">
            W
          </span>
          <span className="font-display text-lg font-bold text-white">WorkBoard</span>
        </div>

        <nav className="mt-4 flex flex-col gap-1 px-3">
          {itensMenu
            .filter((item) => !item.somenteGestor || ehGestor)
            .map((item) => (
              <NavLink
                key={item.rota}
                to={item.rota}
                onClick={onFechar}
                className={({ isActive }) =>
                  `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors
                  ${isActive ? 'bg-brand-500 text-white' : 'text-slate-300 hover:bg-ink-700 hover:text-white'}`
                }
              >
                <span aria-hidden="true">{item.icone}</span>
                {item.label}
              </NavLink>
            ))}
        </nav>
      </aside>
    </>
  )
}
