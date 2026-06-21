import { createContext, useContext, useEffect, useState } from 'react'
import { loginUsuario } from '../api/usuarioService.js'

const AuthContext = createContext(null)

const CHAVE_STORAGE = 'workboard_usuario'

export function AuthProvider({ children }) {
  const [usuario, setUsuario] = useState(null)
  const [carregando, setCarregando] = useState(true)

  useEffect(() => {
    const salvo = localStorage.getItem(CHAVE_STORAGE)
    if (salvo) {
      setUsuario(JSON.parse(salvo))
    }
    setCarregando(false)
  }, [])

  async function login(email, senha) {
    const usuarioLogado = await loginUsuario(email, senha)

    setUsuario(usuarioLogado)
    localStorage.setItem(CHAVE_STORAGE, JSON.stringify(usuarioLogado))

    return usuarioLogado
  }

  function logout() {
    setUsuario(null)
    localStorage.removeItem(CHAVE_STORAGE)
  }

  const valor = {
    usuario,
    estaLogado: !!usuario,
    ehGestor: usuario?.tipo === 'GESTOR',
    carregando,
    login,
    logout,
  }

  return <AuthContext.Provider value={valor}>{children}</AuthContext.Provider>
}

export function useAuth() {
  return useContext(AuthContext)
}