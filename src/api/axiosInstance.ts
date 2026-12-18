import axios from 'axios'
import { saveTokens, clearTokens } from '../utils/token'

axios.interceptors.request.use((config) => {
  if (config.url?.startsWith('/api/')) {
    config.baseURL = import.meta.env.VITE_API_URL

    const token = sessionStorage.getItem('accessToken')

    if (token && !config.url.startsWith('/api/auth/')) {
      config.headers.Authorization = `Bearer ${token}`
    }
  }

  return config
})

let refreshPromise: Promise<void> | null = null

async function refreshTokens() {
  const refreshToken = sessionStorage.getItem('refreshToken')

  if (!refreshToken) {
    clearTokens()
    window.location.replace('/login')
    throw new Error('Нет refreshToken')
  }

  try {
    const { data } = await axios.post(
      `${import.meta.env.VITE_API_URL}/api/auth/refresh`,
      { refreshToken },
      { timeout: 10000 }
    )

    if (sessionStorage.getItem('refreshToken') !== refreshToken) {
      throw new Error('Сессия изменилась')
    }

    saveTokens(data.accessToken, data.refreshToken)
  } catch (error) {
    if (
      axios.isAxiosError(error) &&
      error.response?.status === 401 &&
      sessionStorage.getItem('refreshToken') === refreshToken
    ) {
      clearTokens()
      window.location.replace('/login')
    }

    throw error
  }
}

// Проверяем ответы сервера
axios.interceptors.response.use(
  (response) => response,

  async (error) => {
    const originalRequest = error.config

    if (
      error.response?.status === 401 &&
      originalRequest &&
      originalRequest.url?.startsWith('/api/') &&
      !originalRequest._retry &&
      !originalRequest.url?.includes('/auth/')
    ) {
      originalRequest._retry = true

      if (!refreshPromise) {
        refreshPromise = refreshTokens().finally(() => {
          refreshPromise = null
        })
      }

      await refreshPromise

      return axios(originalRequest)
    }

    return Promise.reject(error)
  }
)

export default axios