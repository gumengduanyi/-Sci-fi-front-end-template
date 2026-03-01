import axios from 'axios'

const http = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || '/api',
  timeout: 10000,
})

http.interceptors.request.use((config) => {
  // 在这里可以统一注入 token 等
  return config
})

http.interceptors.response.use(
  (response) => response.data,
  (error) => {
    // 可以在这里统一处理错误，比如弹窗、日志等
    return Promise.reject(error)
  },
)

export default http
