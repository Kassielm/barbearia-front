<script setup lang="ts">
import { ref, computed } from 'vue'
import { useFormatters } from '@/composables/useFormatters'
import AppCard from '@/components/ui/AppCard.vue'
import AppBadge from '@/components/ui/AppBadge.vue'
import AppButton from '@/components/ui/AppButton.vue'
import {
  Calendar,
  ChevronLeft,
  ChevronRight,
  Phone,
  CheckCircle,
  XCircle,
  Clock,
  MoreVertical,
  Filter,
} from 'lucide-vue-next'
import type { Appointment, AppointmentStatus } from '@/types'

const { formatCurrency, formatDate, formatPhone, getStatusLabel, getStatusColor, formatDuration } =
  useFormatters()

const selectedDate = ref(new Date().toISOString().split('T')[0])
const filterStatus = ref<string>('all')

// Mock data
const appointments = ref<Appointment[]>([
  {
    id: '1',
    clientName: 'João Silva',
    clientPhone: '11999999999',
    serviceId: '1',
    serviceName: 'Corte Degradê',
    date: '2026-02-23',
    time: '09:00',
    duration: 30,
    price: 45,
    status: 'confirmed',
    createdAt: '2026-02-22T10:00:00',
  },
  {
    id: '2',
    clientName: 'Pedro Santos',
    clientPhone: '11988888888',
    serviceId: '2',
    serviceName: 'Barba Completa',
    date: '2026-02-23',
    time: '10:00',
    duration: 25,
    price: 35,
    status: 'scheduled',
    createdAt: '2026-02-22T11:00:00',
  },
  {
    id: '3',
    clientName: 'Lucas Oliveira',
    clientPhone: '11977777777',
    serviceId: '3',
    serviceName: 'Corte + Barba',
    date: '2026-02-23',
    time: '11:00',
    duration: 50,
    price: 70,
    status: 'scheduled',
    createdAt: '2026-02-21T14:00:00',
  },
  {
    id: '4',
    clientName: 'Marco Lima',
    clientPhone: '11966666666',
    serviceId: '1',
    serviceName: 'Corte Social',
    date: '2026-02-23',
    time: '14:00',
    duration: 30,
    price: 40,
    status: 'completed',
    createdAt: '2026-02-20T09:00:00',
  },
  {
    id: '5',
    clientName: 'Rafael Costa',
    clientPhone: '11955555555',
    serviceId: '4',
    serviceName: 'Pigmentação',
    date: '2026-02-23',
    time: '15:30',
    duration: 40,
    price: 60,
    status: 'cancelled',
    createdAt: '2026-02-22T16:00:00',
  },
])

const filteredAppointments = computed(() => {
  let list = appointments.value.filter((a) => a.date === selectedDate.value)
  if (filterStatus.value !== 'all') {
    list = list.filter((a) => a.status === filterStatus.value)
  }
  return list.sort((a, b) => a.time.localeCompare(b.time))
})

const statusBadgeType = (status: string) => {
  const map: Record<string, 'success' | 'warning' | 'info' | 'error' | 'neutral'> = {
    scheduled: 'warning',
    confirmed: 'info',
    completed: 'success',
    cancelled: 'error',
    'no-show': 'neutral',
  }
  return map[status] || 'neutral'
}

function changeDate(delta: number) {
  const d = new Date(selectedDate.value + 'T00:00:00')
  d.setDate(d.getDate() + delta)
  selectedDate.value = d.toISOString().split('T')[0]
}

function updateStatus(id: string, status: AppointmentStatus) {
  const idx = appointments.value.findIndex((a) => a.id === id)
  if (idx !== -1) {
    appointments.value[idx] = { ...appointments.value[idx]!, status }
  }
}

function openWhatsApp(phone: string) {
  const cleaned = phone.replace(/\D/g, '')
  window.open(`https://wa.me/55${cleaned}`, '_blank')
}

const statusFilters = [
  { value: 'all', label: 'Todos' },
  { value: 'scheduled', label: 'Agendados' },
  { value: 'confirmed', label: 'Confirmados' },
  { value: 'completed', label: 'Concluídos' },
  { value: 'cancelled', label: 'Cancelados' },
]
</script>

<template>
  <div class="appointments-page">
    <div class="page-header">
      <div>
        <h1 class="page-title">Agendamentos</h1>
        <p class="page-subtitle">Gerencie os horários agendados</p>
      </div>
    </div>

    <!-- Date Selector -->
    <div class="date-selector">
      <button class="date-selector__btn" @click="changeDate(-1)">
        <ChevronLeft :size="20" />
      </button>
      <div class="date-selector__current">
        <Calendar :size="18" />
        <input type="date" v-model="selectedDate" class="date-selector__input" />
      </div>
      <button class="date-selector__btn" @click="changeDate(1)">
        <ChevronRight :size="20" />
      </button>
    </div>

    <!-- Status Filters -->
    <div class="status-filters">
      <button
        v-for="f in statusFilters"
        :key="f.value"
        class="status-filter"
        :class="{ 'status-filter--active': filterStatus === f.value }"
        @click="filterStatus = f.value"
      >
        {{ f.label }}
      </button>
    </div>

    <!-- Appointments List -->
    <div class="appointments-list">
      <div v-if="filteredAppointments.length === 0" class="empty-state">
        <Calendar :size="48" class="empty-state__icon" />
        <p class="empty-state__title">Nenhum agendamento</p>
        <p class="empty-state__text">Não há agendamentos para esta data e filtro.</p>
      </div>

      <div
        v-for="appointment in filteredAppointments"
        :key="appointment.id"
        class="appointment-card"
      >
        <div class="appointment-card__time">
          <Clock :size="16" />
          <span class="appointment-card__hour">{{ appointment.time }}</span>
          <span class="appointment-card__duration">{{ formatDuration(appointment.duration) }}</span>
        </div>

        <div class="appointment-card__body">
          <div class="appointment-card__info">
            <div class="appointment-card__main">
              <h3 class="appointment-card__name">{{ appointment.clientName }}</h3>
              <AppBadge :type="statusBadgeType(appointment.status)" size="sm" dot>
                {{ getStatusLabel(appointment.status) }}
              </AppBadge>
            </div>
            <p class="appointment-card__service">
              {{ appointment.serviceName }} · {{ formatCurrency(appointment.price) }}
            </p>
            <p class="appointment-card__phone">
              <Phone :size="13" /> {{ formatPhone(appointment.clientPhone) }}
            </p>
          </div>

          <div class="appointment-card__actions">
            <button
              v-if="appointment.status === 'scheduled'"
              class="action-btn action-btn--confirm"
              title="Confirmar"
              @click="updateStatus(appointment.id, 'confirmed')"
            >
              <CheckCircle :size="18" />
            </button>
            <button
              v-if="appointment.status !== 'completed' && appointment.status !== 'cancelled'"
              class="action-btn action-btn--complete"
              title="Concluir"
              @click="updateStatus(appointment.id, 'completed')"
            >
              <CheckCircle :size="18" />
              <span>Concluir</span>
            </button>
            <button
              class="action-btn action-btn--whatsapp"
              title="WhatsApp"
              @click="openWhatsApp(appointment.clientPhone)"
            >
              <Phone :size="18" />
            </button>
            <button
              v-if="appointment.status !== 'cancelled' && appointment.status !== 'completed'"
              class="action-btn action-btn--cancel"
              title="Cancelar"
              @click="updateStatus(appointment.id, 'cancelled')"
            >
              <XCircle :size="18" />
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.appointments-page {
  animation: fadeIn var(--transition-base) ease;
}

.page-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: var(--space-xl);
}

.page-title {
  font-size: var(--font-size-3xl);
  font-weight: 700;
}

.page-subtitle {
  color: var(--color-text-secondary);
  font-size: var(--font-size-sm);
  margin-top: 4px;
}

/* Date Selector */
.date-selector {
  display: flex;
  align-items: center;
  gap: var(--space-sm);
  margin-bottom: var(--space-lg);
}

.date-selector__btn {
  background: var(--color-bg-card);
  border: 1px solid var(--color-border);
  color: var(--color-text-secondary);
  width: 40px;
  height: 40px;
  border-radius: var(--radius-md);
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all var(--transition-fast);
}

.date-selector__btn:hover {
  background: var(--color-bg-hover);
  color: var(--color-text-primary);
}

.date-selector__current {
  display: flex;
  align-items: center;
  gap: var(--space-sm);
  background: var(--color-bg-card);
  border: 1px solid var(--color-border);
  padding: var(--space-sm) var(--space-md);
  border-radius: var(--radius-md);
  color: var(--color-text-primary);
}

.date-selector__input {
  background: none;
  border: none;
  color: var(--color-text-primary);
  font-size: var(--font-size-sm);
  font-weight: 600;
  outline: none;
  cursor: pointer;
}

.date-selector__input::-webkit-calendar-picker-indicator {
  filter: invert(0.7);
  cursor: pointer;
}

/* Status Filters */
.status-filters {
  display: flex;
  gap: var(--space-sm);
  margin-bottom: var(--space-xl);
  flex-wrap: wrap;
}

.status-filter {
  padding: 0.4rem 0.85rem;
  border-radius: var(--radius-full);
  background: var(--color-bg-card);
  border: 1px solid var(--color-border);
  color: var(--color-text-secondary);
  font-size: var(--font-size-sm);
  font-weight: 500;
  transition: all var(--transition-fast);
  cursor: pointer;
}

.status-filter:hover {
  background: var(--color-bg-hover);
  color: var(--color-text-primary);
}

.status-filter--active {
  background: rgba(212, 168, 67, 0.12);
  border-color: var(--color-primary);
  color: var(--color-primary);
}

/* Appointment Cards */
.appointments-list {
  display: flex;
  flex-direction: column;
  gap: var(--space-md);
}

.appointment-card {
  background: var(--color-bg-card);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  overflow: hidden;
  transition: all var(--transition-fast);
}

.appointment-card:hover {
  border-color: var(--color-border-light);
  box-shadow: var(--shadow-sm);
}

.appointment-card__time {
  display: flex;
  align-items: center;
  gap: var(--space-sm);
  padding: var(--space-sm) var(--space-lg);
  background: var(--color-bg-secondary);
  border-bottom: 1px solid var(--color-border);
  color: var(--color-text-secondary);
  font-size: var(--font-size-sm);
}

.appointment-card__hour {
  font-weight: 700;
  color: var(--color-primary);
  font-size: var(--font-size-base);
}

.appointment-card__duration {
  color: var(--color-text-tertiary);
}

.appointment-card__body {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: var(--space-lg);
  gap: var(--space-md);
}

.appointment-card__info {
  flex: 1;
  min-width: 0;
}

.appointment-card__main {
  display: flex;
  align-items: center;
  gap: var(--space-sm);
  margin-bottom: 4px;
  flex-wrap: wrap;
}

.appointment-card__name {
  font-size: var(--font-size-base);
  font-weight: 600;
}

.appointment-card__service {
  font-size: var(--font-size-sm);
  color: var(--color-text-secondary);
  margin-bottom: 2px;
}

.appointment-card__phone {
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: var(--font-size-xs);
  color: var(--color-text-tertiary);
}

.appointment-card__actions {
  display: flex;
  gap: var(--space-xs);
  flex-shrink: 0;
}

.action-btn {
  display: flex;
  align-items: center;
  gap: 4px;
  padding: 6px 10px;
  border-radius: var(--radius-md);
  font-size: var(--font-size-xs);
  font-weight: 500;
  transition: all var(--transition-fast);
  background: var(--color-bg-tertiary);
  color: var(--color-text-secondary);
}

.action-btn:hover {
  background: var(--color-bg-hover);
}

.action-btn--confirm:hover,
.action-btn--complete:hover {
  background: var(--color-success-bg);
  color: var(--color-success);
}

.action-btn--whatsapp:hover {
  background: rgba(37, 211, 102, 0.1);
  color: #25d366;
}

.action-btn--cancel:hover {
  background: var(--color-error-bg);
  color: var(--color-error);
}

/* Empty State */
.empty-state {
  text-align: center;
  padding: var(--space-2xl);
  color: var(--color-text-tertiary);
}

.empty-state__icon {
  margin: 0 auto var(--space-md);
  opacity: 0.3;
}

.empty-state__title {
  font-size: var(--font-size-lg);
  font-weight: 600;
  color: var(--color-text-secondary);
  margin-bottom: var(--space-xs);
}

.empty-state__text {
  font-size: var(--font-size-sm);
}

@media (max-width: 640px) {
  .appointment-card__body {
    flex-direction: column;
    align-items: flex-start;
  }

  .appointment-card__actions {
    width: 100%;
    justify-content: flex-start;
    padding-top: var(--space-sm);
    border-top: 1px solid var(--color-border);
  }
}
</style>
