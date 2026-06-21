import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext.jsx'
import Input from '../../components/Common/Input.jsx'
import Button from '../../components/Common/Button.jsx'

export default function Login() {
  const { login } = useAuth()
  const navigate = useNavigate()

  const [email, setEmail] = useState('')
  const [senha, setSenha] = useState('')
  const [erro, setErro] = useState('')
  const [carregando, setCarregando] = useState(false)

  async function handleSubmit(e) {
    e.preventDefault()
    setErro('')
    setCarregando(true)
    try {
      await login(email, senha)
      navigate('/dashboard')
    } catch (err) {
      setErro(err.message || 'Não foi possível entrar. Tente novamente.')
    } finally {
      setCarregando(false)
    }
  }

  // Atalho para preencher os campos com uma das contas de demonstração.
  function preencherConta(contaEmail) {
    setEmail(contaEmail)
    setSenha('123456')
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-ink-900 px-4 py-10">
      <div className="w-full max-w-sm">
        <div className="mb-8 flex flex-col items-center gap-2">
          <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-500 font-display text-xl font-bold text-white">
            W
          </span>
          <h1 className="font-display text-2xl font-bold text-white">WorkBoard</h1>
          <p className="text-sm text-slate-400">Gerencie as tarefas da sua equipe</p>
        </div>

        <form onSubmit={handleSubmit} className="card flex flex-col gap-4">
          <Input
            id="email"
            label="E-mail"
            type="email"
            placeholder="voce@empresa.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <Input
            id="senha"
            label="Senha"
            type="password"
            placeholder="••••••••"
            value={senha}
            onChange={(e) => setSenha(e.target.value)}
            required
          />

          {erro && (
            <p className="rounded-lg bg-red-50 px-3 py-2 text-sm font-medium text-red-600">{erro}</p>
          )}

          <Button type="submit" disabled={carregando} className="w-full">
            {carregando ? 'Entrando...' : 'Entrar'}
          </Button>
        </form>

        <div className="mt-5 rounded-xl border border-ink-700 bg-ink-800 p-4 text-xs text-slate-400">
          <p className="mb-2 font-medium text-slate-300">Contas de teste (senha: 123456)</p>
          <div className="flex flex-col gap-1.5">
            <button
              type="button"
              onClick={() => preencherConta('gestor@workboard.com')}
              className="text-left hover:text-brand-400"
            >
              👤 Gestor — gestor@workboard.com
            </button>
            <button
              type="button"
              onClick={() => preencherConta('maria@workboard.com')}
              className="text-left hover:text-brand-400"
            >
              👤 Funcionário — maria@workboard.com
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
