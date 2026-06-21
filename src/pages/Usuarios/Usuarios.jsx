import { useEffect, useState } from 'react'
import { listarUsuarios, criarUsuario, excluirUsuario } from '../../api/usuarioService.js'
import Input from '../../components/Common/Input.jsx'
import Select from '../../components/Common/Select.jsx'
import Button from '../../components/Common/Button.jsx'
import { Carregando, EstadoVazio } from '../../components/Common/Feedback.jsx'

const TIPO_OPCOES = [
  { value: 'GESTOR', label: 'Gestor' },
  { value: 'FUNCIONARIO', label: 'Funcionário' },
]

const FORM_INICIAL = { nome: '', email: '', senha: '', tipo: 'FUNCIONARIO' }

export default function Usuarios() {
  const [usuarios, setUsuarios] = useState([])
  const [carregando, setCarregando] = useState(true)
  const [mostrarForm, setMostrarForm] = useState(false)
  const [form, setForm] = useState(FORM_INICIAL)
  const [erros, setErros] = useState({})
  const [salvando, setSalvando] = useState(false)

  useEffect(() => {
    carregarUsuarios()
  }, [])

  async function carregarUsuarios() {
    setCarregando(true)
    const lista = await listarUsuarios()
    setUsuarios(lista)
    setCarregando(false)
  }

  function handleChange(campo, valor) {
    setForm((atual) => ({ ...atual, [campo]: valor }))
  }

  function validar() {
    const novosErros = {}
    if (!form.nome.trim()) novosErros.nome = 'Informe o nome.'
    if (!form.email.trim()) novosErros.email = 'Informe o e-mail.'
    if (!form.senha.trim()) novosErros.senha = 'Informe uma senha.'
    setErros(novosErros)
    return Object.keys(novosErros).length === 0
  }

  async function handleSalvar(e) {
    e.preventDefault()
    if (!validar()) return

    setSalvando(true)
    try {
      await criarUsuario(form)
      await carregarUsuarios()
      setForm(FORM_INICIAL)
      setMostrarForm(false)
    } finally {
      setSalvando(false)
    }
  }

  async function handleExcluir(usuarioParaExcluir) {
    const confirmou = window.confirm(`Excluir o usuário "${usuarioParaExcluir.nome}"?`)
    if (!confirmou) return
    await excluirUsuario(usuarioParaExcluir.id)
    setUsuarios((atual) => atual.filter((u) => u.id !== usuarioParaExcluir.id))
  }

  function handleCancelar() {
    setForm(FORM_INICIAL)
    setErros({})
    setMostrarForm(false)
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-xl font-bold">Usuários</h1>
          <p className="text-sm text-slate-500">Gerencie os gestores e funcionários da equipe.</p>
        </div>
        {!mostrarForm && (
          <Button onClick={() => setMostrarForm(true)}>+ Novo usuário</Button>
        )}
      </div>

      {mostrarForm && (
        <form onSubmit={handleSalvar} className="card flex flex-col gap-4">
          <h2 className="font-semibold text-ink-900">Cadastrar usuário</h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Input
              id="nome"
              label="Nome"
              placeholder="Ex: Maria Oliveira"
              value={form.nome}
              onChange={(e) => handleChange('nome', e.target.value)}
              erro={erros.nome}
            />
            <Input
              id="email"
              label="E-mail"
              type="email"
              placeholder="maria@empresa.com"
              value={form.email}
              onChange={(e) => handleChange('email', e.target.value)}
              erro={erros.email}
            />
            <Input
              id="senha"
              label="Senha"
              type="password"
              placeholder="••••••••"
              value={form.senha}
              onChange={(e) => handleChange('senha', e.target.value)}
              erro={erros.senha}
            />
            <Select
              id="tipo"
              label="Tipo de usuário"
              opcoes={TIPO_OPCOES}
              value={form.tipo}
              onChange={(e) => handleChange('tipo', e.target.value)}
            />
          </div>
          <div className="flex gap-3">
            <Button type="submit" disabled={salvando}>
              {salvando ? 'Salvando...' : 'Salvar'}
            </Button>
            <Button type="button" variante="secondary" onClick={handleCancelar}>
              Cancelar
            </Button>
          </div>
        </form>
      )}

      {carregando ? (
        <Carregando texto="Carregando usuários..." />
      ) : usuarios.length === 0 ? (
        <EstadoVazio titulo="Nenhum usuário cadastrado" />
      ) : (
        <div className="table-wrapper">
          <table className="table-base">
            <thead>
              <tr>
                <th>Nome</th>
                <th>E-mail</th>
                <th>Tipo</th>
                <th>Ações</th>
              </tr>
            </thead>
            <tbody>
              {usuarios.map((u) => (
                <tr key={u.id}>
                  <td className="font-medium text-ink-900">{u.nome}</td>
                  <td>{u.email}</td>
                  <td>
                    <span className={u.tipo === 'GESTOR' ? 'badge-gestor' : 'badge-funcionario'}>
                      {u.tipo === 'GESTOR' ? 'Gestor' : 'Funcionário'}
                    </span>
                  </td>
                  <td>
                    <Button variante="danger" onClick={() => handleExcluir(u)}>
                      Excluir
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
