// Dados mockados de usuários.
// Usados como "plano B" sempre que a API (Spring Boot) não responde,
// para que o front-end possa ser demonstrado e testado sozinho.

export const usuariosMock = [
  {
    id: 1,
    nome: 'João Silva',
    email: 'gestor@workboard.com',
    senha: '123456',
    tipo: 'GESTOR',
  },
  {
    id: 2,
    nome: 'Maria Oliveira',
    email: 'maria@workboard.com',
    senha: '123456',
    tipo: 'FUNCIONARIO',
  },
  {
    id: 3,
    nome: 'Pedro Santos',
    email: 'pedro@workboard.com',
    senha: '123456',
    tipo: 'FUNCIONARIO',
  },
  {
    id: 4,
    nome: 'Ana Costa',
    email: 'ana@workboard.com',
    senha: '123456',
    tipo: 'FUNCIONARIO',
  },
]
