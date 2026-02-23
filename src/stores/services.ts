import { defineStore } from 'pinia'
import { ref } from 'vue'
import type { Service, ServiceFormData } from '@/types'
import { serviceService } from '@/services/service.service'

export const useServiceStore = defineStore('services', () => {
  const services = ref<Service[]>([])
  const loading = ref(false)
  const error = ref<string | null>(null)

  async function fetchServices() {
    loading.value = true
    error.value = null
    try {
      services.value = await serviceService.getAll()
    } catch (err: any) {
      error.value = err.response?.data?.message || 'Erro ao carregar serviços'
    } finally {
      loading.value = false
    }
  }

  async function createService(payload: ServiceFormData) {
    loading.value = true
    error.value = null
    try {
      const created = await serviceService.create(payload)
      services.value.push(created)
      return created
    } catch (err: any) {
      error.value = err.response?.data?.message || 'Erro ao criar serviço'
      throw err
    } finally {
      loading.value = false
    }
  }

  async function updateService(id: string, payload: Partial<ServiceFormData>) {
    loading.value = true
    error.value = null
    try {
      const updated = await serviceService.update(id, payload)
      const idx = services.value.findIndex((s) => s.id === id)
      if (idx !== -1) services.value[idx] = updated
      return updated
    } catch (err: any) {
      error.value = err.response?.data?.message || 'Erro ao atualizar serviço'
      throw err
    } finally {
      loading.value = false
    }
  }

  async function deleteService(id: string) {
    try {
      await serviceService.delete(id)
      services.value = services.value.filter((s) => s.id !== id)
    } catch (err: any) {
      error.value = err.response?.data?.message || 'Erro ao excluir serviço'
      throw err
    }
  }

  async function toggleActive(id: string) {
    try {
      const updated = await serviceService.toggleActive(id)
      const idx = services.value.findIndex((s) => s.id === id)
      if (idx !== -1) services.value[idx] = updated
    } catch (err: any) {
      error.value = err.response?.data?.message || 'Erro ao alterar status'
      throw err
    }
  }

  return {
    services,
    loading,
    error,
    fetchServices,
    createService,
    updateService,
    deleteService,
    toggleActive,
  }
})
