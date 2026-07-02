import { ref } from 'vue'

export function useApi() {
  const data = ref(null)
  const loading = ref(false)
  const error = ref(null)

  const execute = async (url: string, options: any = {}) => {
    loading.value = true
    error.value = null

    try {
      // Automatically prepends '/db' for Vite's proxy 
      const res = await fetch(`/db${url}`, {
        ...options,
        headers: {
          'Content-Type': 'application/json',
          ...options.headers,
        }
      })

      if (!res.ok) throw new Error(`HTTP Error! Status: ${res.status}`)
      
      data.value = await res.json()
    } catch (err: any) {
      error.value = err.message
    } finally {
      loading.value = false
    }
  }

  return { data, loading, error, execute }
}
