import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { ToastMessage } from '@/types'

export const useToastStore = defineStore('toast', () => {
  const toasts = ref<ToastMessage[]>([])

  function addToast(toast: Omit<ToastMessage, 'id'>) {
    const id = crypto.randomUUID()
    const newToast: ToastMessage = { ...toast, id }
    toasts.value.push(newToast)

    const duration = toast.duration ?? 4000
    setTimeout(() => removeToast(id), duration)
  }

  function removeToast(id: string) {
    toasts.value = toasts.value.filter((t) => t.id !== id)
  }

  function success(title: string, message?: string) {
    addToast({ type: 'success', title, message })
  }

  function error(title: string, message?: string) {
    addToast({ type: 'error', title, message })
  }

  function warning(title: string, message?: string) {
    addToast({ type: 'warning', title, message })
  }

  function info(title: string, message?: string) {
    addToast({ type: 'info', title, message })
  }

  const hasToasts = computed(() => toasts.value.length > 0)

  return {
    toasts,
    hasToasts,
    addToast,
    removeToast,
    success,
    error,
    warning,
    info,
  }
})
