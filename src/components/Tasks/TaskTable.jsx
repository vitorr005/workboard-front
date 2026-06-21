import { formatarData } from '../../utils/statusUtils.js'
import StatusBadge from './StatusBadge.jsx'
import Select from '../Common/Select.jsx'
import Button from '../Common/Button.jsx'
import { STATUS_OPTIONS } from '../../utils/statusUtils.js'
import { EstadoVazio } from '../Common/Feedback.jsx'

/**
 * Tabela de tarefas reutilizável.
 *
 * variante="gestor"       -> mostra coluna "Responsável" e botões Editar/Excluir.
 * variante="funcionario"  -> esconde a coluna "Responsável" e mostra um select para trocar o status.
 */
export default function TaskTable({
  tarefas,
  variante = 'gestor',
  onEditar,
  onExcluir,
  onAlterarStatus,
}) {
  if (!tarefas || tarefas.length === 0) {
    return (
      <EstadoVazio
        titulo="Nenhuma tarefa encontrada"
        descricao="Tente ajustar os filtros ou crie uma nova tarefa."
      />
    )
  }

  return (
    <div className="table-wrapper">
      <table className="table-base">
        <thead>
          <tr>
            <th>Título</th>
            {variante === 'gestor' && <th>Responsável</th>}
            <th>Prazo</th>
            <th>Status</th>
            <th>Ações</th>
          </tr>
        </thead>
        <tbody>
          {tarefas.map((tarefa) => (
            <tr key={tarefa.id}>
              <td className="font-medium text-ink-900">{tarefa.titulo}</td>
              {variante === 'gestor' && <td>{tarefa.responsavel?.nome || '-'}</td>}
              <td>{formatarData(tarefa.dataLimite)}</td>
              <td>
                <StatusBadge tarefa={tarefa} />
              </td>
              <td>
                {variante === 'gestor' ? (
                  <div className="flex gap-2">
                    <Button variante="secondary" onClick={() => onEditar?.(tarefa)}>
                      Editar
                    </Button>
                    <Button variante="danger" onClick={() => onExcluir?.(tarefa)}>
                      Excluir
                    </Button>
                  </div>
                ) : (
                  <Select
                    opcoes={STATUS_OPTIONS}
                    value={tarefa.status}
                    onChange={(e) => onAlterarStatus?.(tarefa, e.target.value)}
                    aria-label={`Alterar status da tarefa ${tarefa.titulo}`}
                  />
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
