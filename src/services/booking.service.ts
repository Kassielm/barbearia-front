import api from './api'
import type {
  AvailableSlot,
  BookingPayload,
  BookingConfirmation,
  Service,
  BarbershopSettings,
} from '@/types'

export const bookingService = {
  async getBarbershopInfo(barbershopId: string): Promise<BarbershopSettings> {
    const { data } = await api.get<BarbershopSettings>(`/booking/${barbershopId}`)
    return data
  },

  async getServices(barbershopId: string): Promise<Service[]> {
    const { data } = await api.get<Service[]>(`/booking/${barbershopId}/services`)
    return data
  },

  async getAvailableSlots(
    barbershopId: string,
    date: string,
    serviceId: string,
  ): Promise<AvailableSlot[]> {
    const { data } = await api.get<AvailableSlot[]>(`/booking/${barbershopId}/slots`, {
      params: { date, serviceId },
    })
    return data
  },

  async book(payload: BookingPayload): Promise<BookingConfirmation> {
    const { data } = await api.post<BookingConfirmation>('/booking', payload)
    return data
  },
}
