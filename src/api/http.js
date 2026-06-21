import axios from 'axios'

// Endereço do back-end Spring Boot.
// Pode ser configurado no arquivo ".env" através da variável VITE_API_URL.
const baseURL = import.meta.env.VITE_API_URL || 'http://localhost:8080'

export const http = axios.create({
  baseURL,
  timeout: 8000,
  headers: {
    'Content-Type': 'application/json',
  },
})
