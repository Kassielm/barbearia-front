// ==========================================
// Tipos principais da aplicação
// ==========================================

// --- Auth ---
export interface LoginPayload {
  email: string
  password: string
}

export interface RegisterPayload {
  name: string
  email: string
  phone: string
  password: string
  passwordConfirmation: string
}

export interface AuthResponse {
  token: string
  user: User
}

// --- User / Barber ---
export interface User {
  id: string
  name: string
  email: string
  phone: string
  avatarUrl?: string
  barbershopId?: string
  role: 'barber' | 'admin'
  createdAt: string
}

export interface BarbershopSettings {
  id: string
  name: string
  address?: string
  phone?: string
  openTime: string // "08:00"
  closeTime: string // "20:00"
  slotDuration: number // minutos
  workingDays: number[] // 0=Dom, 1=Seg ... 6=Sab
  bookingLink?: string
}

// --- Serviços ---
export interface Service {
  id: string
  name: string
  description?: string
  price: number
  duration: number // em minutos
  active: boolean
}

export interface ServiceFormData {
  name: string
  description: string
  price: number
  duration: number
  active: boolean
}

// --- Agendamentos ---
export type AppointmentStatus = 'scheduled' | 'confirmed' | 'completed' | 'cancelled' | 'no-show'

export interface Appointment {
  id: string
  clientName: string
  clientPhone: string
  serviceId: string
  serviceName: string
  date: string // ISO date
  time: string // "14:00"
  duration: number
  price: number
  status: AppointmentStatus
  notes?: string
  createdAt: string
}

export interface AppointmentFormData {
  clientName: string
  clientPhone: string
  serviceId: string
  date: string
  time: string
  notes?: string
}

// --- Dashboard ---
export interface DashboardStats {
  totalCutsMonth: number
  totalCutsWeek: number
  scheduledToday: number
  scheduledWeek: number
  revenueMonth: number
  revenueWeek: number
  averagePerDay: number
  completionRate: number
}

export interface MonthlyChartData {
  month: string
  cuts: number
  revenue: number
}

// --- Booking (cliente) ---
export interface AvailableSlot {
  time: string
  available: boolean
}

export interface BookingPayload {
  barbershopId: string
  serviceId: string
  date: string
  time: string
  clientName: string
  clientPhone: string
}

export interface BookingConfirmation {
  id: string
  serviceName: string
  date: string
  time: string
  barberName: string
}

// --- UI ---
export interface SidebarItem {
  label: string
  icon: string
  route: string
  badge?: number
}

export interface ToastMessage {
  id: string
  type: 'success' | 'error' | 'warning' | 'info'
  title: string
  message?: string
  duration?: number
}
