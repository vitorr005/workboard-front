import Select from '../Common/Select.jsx'
import Input from '../Common/Input.jsx'
import Button from '../Common/Button.jsx'
import { STATUS_OPTIONS } from '../../utils/statusUtils.js'

/**
 * Filtros usados no dashboard do gestor.
 * "filtros" é um objeto: { status, responsavelId, prazoAte }
 * "onAlterarFiltro" recebe o nome do campo e o novo valor.
 */
export default function TaskFilters({ filtros, onAlterarFiltro, onLimparFiltros, responsaveis }) {
  const opcoesResponsavel = responsaveis.map((r) => ({ value: String(r.id), label: r.nome }))

  return (
    <div className="card">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Select
          label="Status"
          placeholder="Todos os status"
          opcoes={STATUS_OPTIONS}
          value={filtros.status}
          onChange={(e) => onAlterarFiltro('status', e.target.value)}
        />
        <Select
          label="Responsável"
          placeholder="Todos os responsáveis"
          opcoes={opcoesResponsavel}
          value={filtros.responsavelId}
          onChange={(e) => onAlterarFiltro('responsavelId', e.target.value)}
        />
        <Input
          label="Prazo até"
          type="date"
          value={filtros.prazoAte}
          onChange={(e) => onAlterarFiltro('prazoAte', e.target.value)}
        />
        <div className="flex items-end">
          <Button variante="ghost" onClick={onLimparFiltros} className="w-full sm:w-auto">
            Limpar filtros
          </Button>
        </div>
      </div>
    </div>
  )
}
