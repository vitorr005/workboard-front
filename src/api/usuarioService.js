import { http } from './http.js'

export async function listarUsuarios() {
  const { data } = await http.get('/usuarios')
  return data
}

export async function buscarUsuarioPorId(id) {
  const { data } = await http.get(`/usuarios/${id}`)
  return data
}

export async function criarUsuario(usuario) {
  const { data } = await http.post('/usuarios', usuario)
  return data
}

export async function excluirUsuario(id) {
  await http.delete(`/usuarios/${id}`)
}

export async function loginUsuario(email, senha) {
  const { data } = await http.post('/usuarios/login', { email, senha })
  return data
}