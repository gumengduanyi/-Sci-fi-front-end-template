import { ref } from 'vue'

export function useRequest<T, P extends any[] = any[]>(
  service: (...args: P) => Promise<T>,
) {
  const loading = ref(false)
  const data = ref<T | null>(null)
  const error = ref<unknown>(null)

  const run = async (...args: P) => {
    loading.value = true
    error.value = null
    try {
      const res = await service(...args)
      data.value = res
      return res
    } catch (e) {
      error.value = e
      throw e
    } finally {
      loading.value = false
    }
  }

  return {
    loading,
    data,
    error,
    run,
  }
}
