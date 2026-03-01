import { defineStore } from 'pinia'

interface AppState {
  appName: string
  loading: boolean
}

export const useAppStore = defineStore('app', {
  state: (): AppState => ({
    appName: 'Universal Vue App',
    loading: false,
  }),
  actions: {
    setLoading(loading: boolean) {
      this.loading = loading
    },
  },
})
