import axios, { type AxiosRequestConfig, type AxiosError, type AxiosResponse } from 'axios'

// Tipos exportados para uso nos hooks gerados
export type RequestConfig<TData = unknown> = AxiosRequestConfig<TData>
export type ResponseErrorConfig<TError = unknown> = AxiosError<TError>
export type ResponseConfig<TData = unknown> = AxiosResponse<TData>

// Base URL da API - pode ser configurado via variável de ambiente
const baseURL = import.meta.env.VITE_API_URL || 'http://localhost:8080'

// Criar instância do axios com configuração padrão
const apiClient = axios.create({
  baseURL,
  headers: {
    'Content-Type': 'application/json'
  },
  timeout: 10000 // 10 segundos
})

// Interceptor de requisição - adicionar tokens, logs, etc
apiClient.interceptors.request.use(
  (config) => {
    // Aqui você pode adicionar tokens de autenticação, por exemplo:
    // const token = localStorage.getItem('token')
    // if (token) {
    //   config.headers.Authorization = `Bearer ${token}`
    // }

    // Log da requisição em desenvolvimento
    if (import.meta.env.DEV) {
      console.log('🚀 Request:', config.method?.toUpperCase(), config.url)
    }

    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

// Interceptor de resposta - tratamento de erros global
apiClient.interceptors.response.use(
  (response) => {
    // Log da resposta em desenvolvimento
    if (import.meta.env.DEV) {
      console.log('✅ Response:', response.config.url, response.status)
    }

    return response
  },
  (error) => {
    // Tratamento de erros global
    if (import.meta.env.DEV) {
      console.error('❌ Error:', error.config?.url, error.response?.status)
    }

    // Tratamento de erros específicos
    if (error.response) {
      // Servidor respondeu com status code fora do range 2xx
      switch (error.response.status) {
        case 401:
          console.error('Não autorizado - faça login novamente')
          // Redirecionar para login se necessário
          break
        case 403:
          console.error('Acesso negado')
          break
        case 404:
          console.error('Recurso não encontrado')
          break
        case 500:
          console.error('Erro interno do servidor')
          break
        default:
          console.error('Erro na requisição:', error.response.data)
      }
    } else if (error.request) {
      // Requisição foi feita mas não houve resposta
      console.error('Sem resposta do servidor')
    } else {
      // Algo aconteceu ao configurar a requisição
      console.error('Erro ao configurar requisição:', error.message)
    }

    return Promise.reject(error)
  }
)

// Função wrapper para garantir compatibilidade com hooks gerados
export default async function request<TData = unknown, TError = unknown, TVariables = unknown>(
  config: AxiosRequestConfig<TVariables>
): Promise<AxiosResponse<TData>> {
  return apiClient.request<TData, AxiosResponse<TData>, TVariables>(config)
}

export { apiClient }
