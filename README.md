# WorkBoard

Front-end de um sistema de gerenciamento de tarefas em equipe, com dois perfis de acesso: **Gestor** e **Funcionário**.

## Tecnologias

- React 18 + Vite
- React Router DOM (rotas)
- Axios (consumo da API)
- Tailwind CSS (estilização)

## Como rodar o projeto

```bash
# 1. Instalar as dependências
npm install

# 2. (Opcional) configurar a URL da API
cp .env.example .env
# edite o arquivo .env e ajuste VITE_API_URL se o back-end não estiver em localhost:8080

# 3. Rodar em modo desenvolvimento
npm run dev
```

Acesse `http://localhost:5173` no navegador.

## Funciona sem o back-end?

Sim. Todas as chamadas à API (em `src/api`) tentam falar com o back-end Spring Boot primeiro.
Se a API não responder (erro de rede), o sistema usa automaticamente os dados mockados em
`src/mocks`, então é possível testar a aplicação inteira sem o back-end estar rodando.

### Contas de teste (modo mockado)

| Perfil      | E-mail                  | Senha  |
|-------------|--------------------------|--------|
| Gestor      | gestor@workboard.com     | 123456 |
| Funcionário | maria@workboard.com      | 123456 |

> O back-end não possui um endpoint de login dedicado. Por isso, o login é feito buscando a
> lista de usuários (`GET /usuario`) e validando e-mail/senha no front-end — veja
> `src/context/AuthContext.jsx`. Em produção, essa validação deveria acontecer no servidor.

## Build de produção

```bash
npm run build
npm run preview
```
