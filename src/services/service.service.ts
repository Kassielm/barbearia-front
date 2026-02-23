import api from './api'
import type { Service, ServiceFormData } from '@/types'

export const serviceService = {
  async getAll(): Promise<Service[]> {
    const { data } = await api.get<Service[]>('/services')
    return data
  },

  async getById(id: string): Promise<Service> {
    const { data } = await api.get<Service>(`/services/${id}`)
    return data
  },

  async create(payload: ServiceFormData): Promise<Service> {
    const { data } = await api.post<Service>('/services', payload)
    return data
  },

  async update(id: string, payload: Partial<ServiceFormData>): Promise<Service> {
    const { data } = await api.put<Service>(`/services/${id}`, payload)
    return data
  },

  async delete(id: string): Promise<void> {
    await api.delete(`/services/${id}`)
  },

  async toggleActive(id: string): Promise<Service> {
    const { data } = await api.patch<Service>(`/services/${id}/toggle`)
    return data
  },
}
