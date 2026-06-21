import { statusBadgeClass, statusBadgeText } from '../../utils/statusUtils.js'

// Pequeno selo colorido que mostra o status da tarefa
// (Pendente, Em andamento, Concluída ou Atrasada).
export default function StatusBadge({ tarefa }) {
  return <span className={statusBadgeClass(tarefa)}>{statusBadgeText(tarefa)}</span>
}
