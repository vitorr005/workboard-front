import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { criarTarefa, atualizarTarefa, buscarTarefaPorId } from '../../api/tarefaService.js'
import { listarUsuarios } from '../../api/usuarioService.js'
import { useAuth } from '../../context/AuthContext.jsx'
import { STATUS, STATUS_OPTIONS } from '../../utils/statusUtils.js'
import Input from '../../components/Common/Input.jsx'
import Select from '../../components/Common/Select.jsx'
import Button from '../../components/Common/Button.jsx'
import { Carregando } from '../../components/Common/Feedback.jsx'

const FORM_INICIAL = {
  titulo: '',
  dataLimite: '',
  responsavelId: '',
  status: STATUS.PENDENTE,
}

export default function TaskForm() {
  const { id } = useParams()
  const ehEdicao = !!id
  const navigate = useNavigate()
  const { usuario } = useAuth()

  const [form, setForm] = useState(FORM_INICIAL)
  const [usuarios, setUsuarios] = useState([])
  const [erros, setErros] = useState({})
  const [carregando, setCarregando] = useState(true)
  const [salvando, setSalvando] = useState(false)

  useEffect(() => {
    carregarDados()
  }, [id])

  async function carregarDados() {
    setCarregando(true)
    const listaUsuarios = await listarUsuarios()

    setUsuarios(listaUsuarios.filter((u) => u.tipo === 'FUNCIONARIO'))

    if (ehEdicao) {
      const tarefa = await buscarTarefaPorId(id)
      if (tarefa) {
        setForm({
          titulo: tarefa.titulo,
          dataLimite: tarefa.dataLimite,
          responsavelId: String(tarefa.responsavel?.id || ''),
          status: tarefa.status,
        })
      }
    }

    setCarregando(false)
  }

  function handleChange(campo, valor) {
    setForm((atual) => ({ ...atual, [campo]: valor }))
  }

  function validar() {
    const novosErros = {}

    if (!form.titulo.trim()) novosErros.titulo = 'Informe o título da tarefa.'
    if (!form.dataLimite) novosErros.dataLimite = 'Informe a data limite.'
    if (!form.responsavelId) novosErros.responsavelId = 'Selecione um responsável.'

    setErros(novosErros)
    return Object.keys(novosErros).length === 0
  }

  async function handleSubmit(e) {
    e.preventDefault()
    if (!validar()) return

    setSalvando(true)

    const tarefa = {
      titulo: form.titulo,
      dataLimite: form.dataLimite,
      status: form.status,
      responsavelId: Number(form.responsavelId),
      criadorId: usuario.id,
    }

    try {
      if (ehEdicao) {
        await atualizarTarefa(id, tarefa, usuario.id)
      } else {
        await criarTarefa(tarefa)
      }

      navigate('/dashboard')
    } finally {
      setSalvando(false)
    }
  }

  if (carregando) return <Carregando texto="Carregando formulário..." />

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-xl font-bold">{ehEdicao ? 'Editar tarefa' : 'Nova tarefa'}</h1>
        <p className="text-sm text-slate-500">
          {ehEdicao ? 'Atualize os dados da tarefa.' : 'Preencha os dados para criar uma nova tarefa.'}
        </p>
      </div>

      <form onSubmit={handleSubmit} className="card flex max-w-xl flex-col gap-4">
        <Input
          id="titulo"
          label="Título"
          placeholder="Ex: Criar tela de login"
          value={form.titulo}
          onChange={(e) => handleChange('titulo', e.target.value)}
          erro={erros.titulo}
        />

        <Input
          id="dataLimite"
          label="Data limite"
          type="date"
          value={form.dataLimite}
          onChange={(e) => handleChange('dataLimite', e.target.value)}
          erro={erros.dataLimite}
        />

        <Select
          id="responsavelId"
          label="Responsável"
          placeholder="Selecione um responsável"
          opcoes={usuarios.map((u) => ({ value: String(u.id), label: u.nome }))}
          value={form.responsavelId}
          onChange={(e) => handleChange('responsavelId', e.target.value)}
          erro={erros.responsavelId}
        />

        <Select
          id="status"
          label="Status"
          opcoes={STATUS_OPTIONS}
          value={form.status}
          onChange={(e) => handleChange('status', e.target.value)}
        />

        <div className="mt-2 flex gap-3">
          <Button type="submit" disabled={salvando}>
            {salvando ? 'Salvando...' : 'Salvar'}
          </Button>
          <Button type="button" variante="secondary" onClick={() => navigate('/dashboard')}>
            Cancelar
          </Button>
        </div>
      </form>
    </div>
  )
}