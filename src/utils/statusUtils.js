// Funções auxiliares relacionadas ao status das tarefas.
// Mantemos esses valores iguais aos aceitos pelo back-end (enum no Spring Boot).

export const STATUS = {
  PENDENTE: 'PENDENTE',
  EM_ANDAMENTO: 'EM_ANDAMENTO',
  CONCLUIDA: 'CONCLUIDA',
}

export const STATUS_OPTIONS = [
  { value: STATUS.PENDENTE, label: 'Pendente' },
  { value: STATUS.EM_ANDAMENTO, label: 'Em andamento' },
  { value: STATUS.CONCLUIDA, label: 'Concluída' },
]

// Retorna um texto amigável para o status salvo no banco.
export function statusLabel(status) {
  const opcao = STATUS_OPTIONS.find((o) => o.value === status)
  return opcao ? opcao.label : status
}

// O back-end não tem o status "ATRASADA": isso é calculado no front,
// comparando a data limite com a data de hoje.
export function isAtrasada(tarefa) {
  if (!tarefa?.dataLimite || tarefa.status === STATUS.CONCLUIDA) return false
  const hoje = new Date()
  hoje.setHours(0, 0, 0, 0)
  const limite = new Date(tarefa.dataLimite)
  return limite < hoje
}

// Retorna a classe CSS (badge) correta, já considerando o atraso.
export function statusBadgeClass(tarefa) {
  if (isAtrasada(tarefa)) return 'badge-atrasada'
  switch (tarefa.status) {
    case STATUS.PENDENTE:
      return 'badge-pendente'
    case STATUS.EM_ANDAMENTO:
      return 'badge-andamento'
    case STATUS.CONCLUIDA:
      return 'badge-concluida'
    default:
      return 'badge-pendente'
  }
}

// Texto exibido no selo: se a tarefa estiver atrasada, avisamos isso também.
export function statusBadgeText(tarefa) {
  if (isAtrasada(tarefa)) return 'Atrasada'
  return statusLabel(tarefa.status)
}

// Formata "2026-06-30" para "30/06/2026".
export function formatarData(dataISO) {
  if (!dataISO) return '-'
  const [ano, mes, dia] = dataISO.split('-')
  return `${dia}/${mes}/${ano}`
}
