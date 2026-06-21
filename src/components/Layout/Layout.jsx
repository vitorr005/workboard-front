import { useState } from 'react'
import { Outlet } from 'react-router-dom'
import Sidebar from './Sidebar.jsx'
import Navbar from './Navbar.jsx'

// Layout usado em todas as páginas internas (depois do login).
// O <Outlet /> é onde o React Router renderiza a página atual (Dashboard, Usuários, etc).
export default function Layout() {
  const [menuAberto, setMenuAberto] = useState(false)

  return (
    <div className="flex min-h-screen bg-surface">
      <Sidebar aberta={menuAberto} onFechar={() => setMenuAberto(false)} />

      <div className="flex min-h-screen flex-1 flex-col">
        <Navbar onAbrirMenu={() => setMenuAberto(true)} />
        <main className="flex-1 p-4 sm:p-6">
          <div className="mx-auto max-w-6xl">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  )
}
