import { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext.jsx'
import { listarTarefas, excluirTarefa } from '../../api/tarefaService.js'
import { listarUsuarios } from '../../api/usuarioService.js'
import { isAtrasada, STATUS } from '../../utils/statusUtils.js'
import StatCard from '../../components/Cards/StatCard.jsx'
import TaskFilters from '../../components/Tasks/TaskFilters.jsx'
import TaskTable from '../../components/Tasks/TaskTable.jsx'
import Button from '../../components/Common/Button.jsx'
import { Carregando } from '../../components/Common/Feedback.jsx'

const FILTROS_INICIAIS = { status: '', responsavelId: '', prazoAte: '' }

export default function DashboardGestor() {
  const { usuario } = useAuth()
  const navigate = useNavigate()

  const [tarefas, setTarefas] = useState([])
  const [usuarios, setUsuarios] = useState([])
  const [carregando, setCarregando] = useState(true)
  const [filtros, setFiltros] = useState(FILTROS_INICIAIS)

  useEffect(() => {
    carregarDados()
  }, [])

  async function carregarDados() {
    setCarregando(true)
    const [listaTarefas, listaUsuarios] = await Promise.all([listarTarefas(), listarUsuarios()])
    setTarefas(listaTarefas)
    setUsuarios(listaUsuarios)
    setCarregando(false)
  }

  function handleAlterarFiltro(campo, valor) {
    setFiltros((atual) => ({ ...atual, [campo]: valor }))
  }

  function handleLimparFiltros() {
    setFiltros(FILTROS_INICIAIS)
  }

  async function handleExcluir(tarefa) {
  const confirmou = window.confirm(`Excluir a tarefa "${tarefa.titulo}"?`)
  if (!confirmou) return

  await excluirTarefa(tarefa.id, usuario.id)

  setTarefas((atual) => atual.filter((t) => t.id !== tarefa.id))
}

  // Indicadores calculados sobre o total de tarefas (sem considerar os filtros da tabela).
  const indicadores = useMemo(() => {
    return {
      total: tarefas.length,
      pendentes: tarefas.filter((t) => t.status === STATUS.PENDENTE).length,
      andamento: tarefas.filter((t) => t.status === STATUS.EM_ANDAMENTO).length,
      concluidas: tarefas.filter((t) => t.status === STATUS.CONCLUIDA).length,
      atrasadas: tarefas.filter(isAtrasada).length,
    }
  }, [tarefas])

  // Aplica os filtros selecionados apenas à lista exibida na tabela.
  const tarefasFiltradas = useMemo(() => {
    return tarefas.filter((tarefa) => {
      if (filtros.status && tarefa.status !== filtros.status) return false
      if (filtros.responsavelId && String(tarefa.responsavel?.id) !== filtros.responsavelId) {
        return false
      }
      if (filtros.prazoAte && tarefa.dataLimite > filtros.prazoAte) return false
      return true
    })
  }, [tarefas, filtros])

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-xl font-bold">Olá, {usuario?.nome?.split(' ')[0]}</h1>
          <p className="text-sm text-slate-500">Acompanhe as tarefas de toda a equipe.</p>
        </div>
        <Button onClick={() => navigate('/tarefas/nova')}>+ Nova tarefa</Button>
      </div>

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-5">
        <StatCard titulo="Total de tarefas" valor={indicadores.total} icone="📋" corDestaque="brand" />
        <StatCard titulo="Pendentes" valor={indicadores.pendentes} icone="⏳" corDestaque="amber" />
        <StatCard titulo="Em andamento" valor={indicadores.andamento} icone="🚧" corDestaque="blue" />
        <StatCard titulo="Concluídas" valor={indicadores.concluidas} icone="✅" corDestaque="emerald" />
        <StatCard titulo="Atrasadas" valor={indicadores.atrasadas} icone="⚠️" corDestaque="red" />
      </div>

      <TaskFilters
        filtros={filtros}
        onAlterarFiltro={handleAlterarFiltro}
        onLimparFiltros={handleLimparFiltros}
        responsaveis={usuarios}
      />

      {carregando ? (
        <Carregando texto="Carregando tarefas..." />
      ) : (
        <TaskTable
          tarefas={tarefasFiltradas}
          variante="gestor"
          onEditar={(tarefa) => navigate(`/tarefas/${tarefa.id}/editar`)}
          onExcluir={handleExcluir}
        />
      )}
    </div>
  )
}
