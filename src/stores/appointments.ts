import { defineStore } from 'pinia'
import { ref } from 'vue'
import type { Appointment, AppointmentFormData, DashboardStats } from '@/types'
import { appointmentService } from '@/services/appointment.service'

export const useAppointmentStore = defineStore('appointments', () => {
  const appointments = ref<Appointment[]>([])
  const todayAppointments = ref<Appointment[]>([])
  const dashboardStats = ref<DashboardStats | null>(null)
  const loading = ref(false)
  const error = ref<string | null>(null)

  async function fetchAppointments(params?: { date?: string; status?: string }) {
    loading.value = true
    error.value = null
    try {
      appointments.value = await appointmentService.getAll(params)
    } catch (err: any) {
      error.value = err.response?.data?.message || 'Erro ao carregar agendamentos'
    } finally {
      loading.value = false
    }
  }

  async function fetchToday() {
    try {
      todayAppointments.value = await appointmentService.getToday()
    } catch (err: any) {
      error.value = err.response?.data?.message || 'Erro ao carregar agendamentos de hoje'
    }
  }

  async function fetchDashboardStats() {
    try {
      dashboardStats.value = await appointmentService.getDashboardStats()
    } catch (err: any) {
      error.value = err.response?.data?.message || 'Erro ao carregar estatísticas'
    }
  }

  async function createAppointment(payload: AppointmentFormData) {
    loading.value = true
    error.value = null
    try {
      const created = await appointmentService.create(payload)
      appointments.value.unshift(created)
      return created
    } catch (err: any) {
      error.value = err.response?.data?.message || 'Erro ao criar agendamento'
      throw err
    } finally {
      loading.value = false
    }
  }

  async function updateStatus(id: string, status: string) {
    try {
      const updated = await appointmentService.updateStatus(id, status)
      const idx = appointments.value.findIndex((a) => a.id === id)
      if (idx !== -1) appointments.value[idx] = updated
      return updated
    } catch (err: any) {
      error.value = err.response?.data?.message || 'Erro ao atualizar status'
      throw err
    }
  }

  async function cancelAppointment(id: string) {
    try {
      await appointmentService.cancel(id)
      appointments.value = appointments.value.filter((a) => a.id !== id)
    } catch (err: any) {
      error.value = err.response?.data?.message || 'Erro ao cancelar agendamento'
      throw err
    }
  }

  return {
    appointments,
    todayAppointments,
    dashboardStats,
    loading,
    error,
    fetchAppointments,
    fetchToday,
    fetchDashboardStats,
    createAppointment,
    updateStatus,
    cancelAppointment,
  }
})
