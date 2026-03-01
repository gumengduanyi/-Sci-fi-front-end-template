import http from './http'

export interface ExampleItem {
  id: number
  name: string
}

export function fetchExampleList(params?: Record<string, unknown>) {
  return http.get<ExampleItem[]>('/examples', { params })
}
