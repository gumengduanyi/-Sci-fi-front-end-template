import { ref } from 'vue'

export interface PaginationOptions {
  pageSize?: number
}

export function usePagination(options: PaginationOptions = {}) {
  const current = ref(1)
  const pageSize = ref(options.pageSize ?? 10)
  const total = ref(0)

  const onChange = (page: number) => {
    current.value = page
  }

  const onPageSizeChange = (size: number) => {
    pageSize.value = size
  }

  return {
    current,
    pageSize,
    total,
    onChange,
    onPageSizeChange,
  }
}
