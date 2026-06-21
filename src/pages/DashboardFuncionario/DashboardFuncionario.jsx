import { useEffect, useMemo, useState } from 'react'
import { useAuth } from '../../context/AuthContext.jsx'
import { listarTarefas, atualizarStatus } from '../../api/tarefaService.js'
import { STATUS } from '../../utils/statusUtils.js'
import StatCard from '../../components/Cards/StatCard.jsx'
import TaskTable from '../../components/Tasks/TaskTable.jsx'
import { Carregando } from '../../components/Common/Feedback.jsx'

export default function DashboardFuncionario() {
  const { usuario } = useAuth()

  const [tarefas, setTarefas] = useState([])
  const [carregando, setCarregando] = useState(true)

  useEffect(() => {
    carregarTarefas()
  }, [])

  async function carregarTarefas() {
    setCarregando(true)
    const todas = await listarTarefas()
    // Cada funcionário só pode ver as próprias tarefas.
    const minhasTarefas = todas.filter((t) => t.responsavel?.id === usuario.id)
    setTarefas(minhasTarefas)
    setCarregando(false)
  }

  async function handleAlterarStatus(tarefa, novoStatus) {
  const tarefaAtualizada = await atualizarStatus(tarefa.id, novoStatus)

  setTarefas((atual) =>
    atual.map((t) => (t.id === tarefa.id ? tarefaAtualizada : t))
  )
}

  const indicadores = useMemo(() => {
    return {
      total: tarefas.length,
      pendentes: tarefas.filter((t) => t.status === STATUS.PENDENTE).length,
      andamento: tarefas.filter((t) => t.status === STATUS.EM_ANDAMENTO).length,
      concluidas: tarefas.filter((t) => t.status === STATUS.CONCLUIDA).length,
    }
  }, [tarefas])

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-xl font-bold">Minhas tarefas</h1>
        <p className="text-sm text-slate-500">
          Olá, {usuario?.nome?.split(' ')[0]}. Aqui estão as tarefas atribuídas a você.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatCard titulo="Minhas tarefas" valor={indicadores.total} icone="📋" corDestaque="brand" />
        <StatCard titulo="Pendentes" valor={indicadores.pendentes} icone="⏳" corDestaque="amber" />
        <StatCard titulo="Em andamento" valor={indicadores.andamento} icone="🚧" corDestaque="blue" />
        <StatCard titulo="Concluídas" valor={indicadores.concluidas} icone="✅" corDestaque="emerald" />
      </div>

      {carregando ? (
        <Carregando texto="Carregando suas tarefas..." />
      ) : (
        <TaskTable tarefas={tarefas} variante="funcionario" onAlterarStatus={handleAlterarStatus} />
      )}
    </div>
  )
}
