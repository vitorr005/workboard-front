import { http } from './http.js'

export async function listarTarefas() {
  const { data } = await http.get('/tarefas')
  return data
}

export async function buscarTarefaPorId(id) {
  const { data } = await http.get(`/tarefas/${id}`)
  return data
}

export async function criarTarefa(tarefa) {
  const { data } = await http.post('/tarefas', tarefa)
  return data
}

export async function atualizarTarefa(id, tarefa, usuarioId) {
  const { data } = await http.put(`/tarefas/${id}?usuarioId=${usuarioId}`, tarefa)
  return data
}

export async function atualizarStatus(id, status) {
  const { data } = await http.patch(`/tarefas/${id}/status`, { status })
  return data
}

export async function excluirTarefa(id, usuarioId) {
  await http.delete(`/tarefas/${id}?usuarioId=${usuarioId}`)
}