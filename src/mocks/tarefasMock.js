import { usuariosMock } from './usuariosMock.js'

// Dados mockados de tarefas, no mesmo formato que a API Spring Boot devolve.
// Algumas datas ficam no passado de propósito, para demonstrar tarefas "atrasadas".

const maria = usuariosMock.find((u) => u.email === 'maria@workboard.com')
const pedro = usuariosMock.find((u) => u.email === 'pedro@workboard.com')
const ana = usuariosMock.find((u) => u.email === 'ana@workboard.com')

export const tarefasMock = [
  {
    id: 1,
    titulo: 'Criar tela de login',
    dataLimite: '2026-06-30',
    responsavel: maria,
    status: 'EM_ANDAMENTO',
  },
  {
    id: 2,
    titulo: 'Construir API de tarefas',
    dataLimite: '2026-06-10',
    responsavel: pedro,
    status: 'PENDENTE',
  },
  {
    id: 3,
    titulo: 'Revisar layout do dashboard',
    dataLimite: '2026-06-20',
    responsavel: ana,
    status: 'CONCLUIDA',
  },
  {
    id: 4,
    titulo: 'Configurar banco de dados',
    dataLimite: '2026-06-05',
    responsavel: pedro,
    status: 'PENDENTE',
  },
  {
    id: 5,
    titulo: 'Escrever testes automatizados',
    dataLimite: '2026-07-05',
    responsavel: maria,
    status: 'PENDENTE',
  },
  {
    id: 6,
    titulo: 'Ajustar responsividade mobile',
    dataLimite: '2026-06-25',
    responsavel: ana,
    status: 'EM_ANDAMENTO',
  },
  {
    id: 7,
    titulo: 'Documentar endpoints da API',
    dataLimite: '2026-06-12',
    responsavel: maria,
    status: 'CONCLUIDA',
  },
]
