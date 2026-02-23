import api from './api'
import type { Appointment, AppointmentFormData, DashboardStats, MonthlyChartData } from '@/types'

export const appointmentService = {
  async getAll(params?: { date?: string; status?: string }): Promise<Appointment[]> {
    const { data } = await api.get<Appointment[]>('/appointments', { params })
    return data
  },

  async getById(id: string): Promise<Appointment> {
    const { data } = await api.get<Appointment>(`/appointments/${id}`)
    return data
  },

  async create(payload: AppointmentFormData): Promise<Appointment> {
    const { data } = await api.post<Appointment>('/appointments', payload)
    return data
  },

  async updateStatus(id: string, status: string): Promise<Appointment> {
    const { data } = await api.patch<Appointment>(`/appointments/${id}/status`, { status })
    return data
  },

  async cancel(id: string): Promise<void> {
    await api.delete(`/appointments/${id}`)
  },

  async getDashboardStats(): Promise<DashboardStats> {
    const { data } = await api.get<DashboardStats>('/appointments/stats/dashboard')
    return data
  },

  async getMonthlyChart(year?: number): Promise<MonthlyChartData[]> {
    const { data } = await api.get<MonthlyChartData[]>('/appointments/stats/monthly', {
      params: { year },
    })
    return data
  },

  async getToday(): Promise<Appointment[]> {
    const today = new Date().toISOString().split('T')[0]
    return this.getAll({ date: today })
  },
}
