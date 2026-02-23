<script setup lang="ts">
import { onMounted, ref, computed } from 'vue'
import { useAppointmentStore } from '@/stores/appointments'
import { useFormatters } from '@/composables/useFormatters'
import AppCard from '@/components/ui/AppCard.vue'
import AppBadge from '@/components/ui/AppBadge.vue'
import {
  Scissors,
  Calendar,
  DollarSign,
  TrendingUp,
  Clock,
  CheckCircle,
  Users,
  BarChart3,
  ArrowUpRight,
  ArrowDownRight,
} from 'lucide-vue-next'
import type { DashboardStats, Appointment } from '@/types'

const appointmentStore = useAppointmentStore()
const { formatCurrency, formatDate, getStatusLabel, getStatusColor } = useFormatters()

// Mock data para demonstrar a UI (será substituído pelo backend)
const stats = ref<DashboardStats>({
  totalCutsMonth: 127,
  totalCutsWeek: 34,
  scheduledToday: 8,
  scheduledWeek: 23,
  revenueMonth: 5080,
  revenueWeek: 1360,
  averagePerDay: 169.33,
  completionRate: 92,
})

const recentAppointments = ref<Appointment[]>([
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
    status: 'confirmed',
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
    status: 'scheduled',
    createdAt: '2026-02-22T16:00:00',
  },
])

const monthlyData = ref([
  { month: 'Set', cuts: 98, revenue: 3920 },
  { month: 'Out', cuts: 112, revenue: 4480 },
  { month: 'Nov', cuts: 105, revenue: 4200 },
  { month: 'Dez', cuts: 134, revenue: 5360 },
  { month: 'Jan', cuts: 119, revenue: 4760 },
  { month: 'Fev', cuts: 127, revenue: 5080 },
])

const maxRevenue = computed(() => Math.max(...monthlyData.value.map((d) => d.revenue)))

function getBarHeight(revenue: number) {
  return `${(revenue / maxRevenue.value) * 100}%`
}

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

onMounted(async () => {
  // Quando tiver backend:
  // await appointmentStore.fetchDashboardStats()
  // await appointmentStore.fetchToday()
})
</script>

<template>
  <div class="dashboard">
    <!-- Page Header -->
    <div class="dashboard__header">
      <div>
        <h1 class="dashboard__title">Dashboard</h1>
        <p class="dashboard__subtitle">Visão geral da sua barbearia</p>
      </div>
      <div class="dashboard__date">
        <Calendar :size="16" />
        <span>{{
          new Date().toLocaleDateString('pt-BR', {
            weekday: 'long',
            day: 'numeric',
            month: 'long',
            year: 'numeric',
          })
        }}</span>
      </div>
    </div>

    <!-- Stat Cards -->
    <div class="dashboard__stats">
      <div class="stat-card">
        <div class="stat-card__icon stat-card__icon--primary">
          <Scissors :size="22" />
        </div>
        <div class="stat-card__content">
          <p class="stat-card__label">Cortes no mês</p>
          <p class="stat-card__value">{{ stats.totalCutsMonth }}</p>
          <div class="stat-card__trend stat-card__trend--up">
            <ArrowUpRight :size="14" />
            <span>+12% vs mês anterior</span>
          </div>
        </div>
      </div>

      <div class="stat-card">
        <div class="stat-card__icon stat-card__icon--blue">
          <Calendar :size="22" />
        </div>
        <div class="stat-card__content">
          <p class="stat-card__label">Agendados hoje</p>
          <p class="stat-card__value">{{ stats.scheduledToday }}</p>
          <div class="stat-card__trend">
            <Clock :size="14" />
            <span>{{ stats.scheduledWeek }} esta semana</span>
          </div>
        </div>
      </div>

      <div class="stat-card">
        <div class="stat-card__icon stat-card__icon--green">
          <DollarSign :size="22" />
        </div>
        <div class="stat-card__content">
          <p class="stat-card__label">Receita mensal</p>
          <p class="stat-card__value">{{ formatCurrency(stats.revenueMonth) }}</p>
          <div class="stat-card__trend stat-card__trend--up">
            <ArrowUpRight :size="14" />
            <span>{{ formatCurrency(stats.revenueWeek) }} esta semana</span>
          </div>
        </div>
      </div>

      <div class="stat-card">
        <div class="stat-card__icon stat-card__icon--purple">
          <TrendingUp :size="22" />
        </div>
        <div class="stat-card__content">
          <p class="stat-card__label">Média por dia</p>
          <p class="stat-card__value">{{ formatCurrency(stats.averagePerDay) }}</p>
          <div class="stat-card__trend">
            <CheckCircle :size="14" />
            <span>{{ stats.completionRate }}% compareceram</span>
          </div>
        </div>
      </div>
    </div>

    <!-- Charts & Activities -->
    <div class="dashboard__grid">
      <!-- Revenue Chart -->
      <AppCard title="Receita Mensal" subtitle="Últimos 6 meses">
        <div class="chart">
          <div class="chart__bars">
            <div v-for="item in monthlyData" :key="item.month" class="chart__bar-group">
              <div class="chart__bar-wrapper">
                <div class="chart__bar" :style="{ height: getBarHeight(item.revenue) }">
                  <span class="chart__bar-value">{{ formatCurrency(item.revenue) }}</span>
                </div>
              </div>
              <span class="chart__bar-label">{{ item.month }}</span>
            </div>
          </div>
        </div>
      </AppCard>

      <!-- Today's Appointments -->
      <AppCard title="Agenda de Hoje" :subtitle="`${recentAppointments.length} agendamentos`">
        <div class="today-list">
          <div v-for="appointment in recentAppointments" :key="appointment.id" class="today-item">
            <div class="today-item__time">
              <span class="today-item__hour">{{ appointment.time }}</span>
            </div>
            <div class="today-item__line">
              <div
                class="today-item__dot"
                :style="{ background: getStatusColor(appointment.status) }"
              ></div>
            </div>
            <div class="today-item__content">
              <div class="today-item__header">
                <p class="today-item__name">{{ appointment.clientName }}</p>
                <AppBadge :type="statusBadgeType(appointment.status)" size="sm">
                  {{ getStatusLabel(appointment.status) }}
                </AppBadge>
              </div>
              <p class="today-item__service">
                {{ appointment.serviceName }} · {{ formatCurrency(appointment.price) }}
              </p>
            </div>
          </div>
        </div>
      </AppCard>
    </div>

    <!-- Quick Stats Row -->
    <div class="dashboard__quick-stats">
      <div class="quick-stat">
        <Users :size="20" class="quick-stat__icon" />
        <div>
          <p class="quick-stat__value">{{ stats.totalCutsWeek }}</p>
          <p class="quick-stat__label">Cortes esta semana</p>
        </div>
      </div>
      <div class="quick-stat">
        <BarChart3 :size="20" class="quick-stat__icon" />
        <div>
          <p class="quick-stat__value">{{ formatCurrency(stats.revenueWeek) }}</p>
          <p class="quick-stat__label">Receita semanal</p>
        </div>
      </div>
      <div class="quick-stat">
        <CheckCircle :size="20" class="quick-stat__icon" />
        <div>
          <p class="quick-stat__value">{{ stats.completionRate }}%</p>
          <p class="quick-stat__label">Taxa de comparecimento</p>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.dashboard {
  animation: fadeIn var(--transition-base) ease;
}

.dashboard__header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  margin-bottom: var(--space-xl);
  flex-wrap: wrap;
  gap: var(--space-md);
}

.dashboard__title {
  font-size: var(--font-size-3xl);
  font-weight: 700;
  color: var(--color-text-primary);
}

.dashboard__subtitle {
  color: var(--color-text-secondary);
  font-size: var(--font-size-sm);
  margin-top: 4px;
}

.dashboard__date {
  display: flex;
  align-items: center;
  gap: var(--space-sm);
  color: var(--color-text-secondary);
  font-size: var(--font-size-sm);
  background: var(--color-bg-card);
  padding: var(--space-sm) var(--space-md);
  border-radius: var(--radius-md);
  border: 1px solid var(--color-border);
  text-transform: capitalize;
}

/* ===== STAT CARDS ===== */
.dashboard__stats {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: var(--space-lg);
  margin-bottom: var(--space-xl);
}

.stat-card {
  background: var(--color-bg-card);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  padding: var(--space-lg);
  display: flex;
  align-items: flex-start;
  gap: var(--space-md);
  transition: all var(--transition-fast);
}

.stat-card:hover {
  border-color: var(--color-border-light);
  box-shadow: var(--shadow-md);
}

.stat-card__icon {
  width: 44px;
  height: 44px;
  border-radius: var(--radius-md);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.stat-card__icon--primary {
  background: rgba(212, 168, 67, 0.12);
  color: var(--color-primary);
}

.stat-card__icon--blue {
  background: rgba(59, 130, 246, 0.12);
  color: #3b82f6;
}

.stat-card__icon--green {
  background: rgba(16, 185, 129, 0.12);
  color: #10b981;
}

.stat-card__icon--purple {
  background: rgba(139, 92, 246, 0.12);
  color: #8b5cf6;
}

.stat-card__content {
  flex: 1;
  min-width: 0;
}

.stat-card__label {
  font-size: var(--font-size-sm);
  color: var(--color-text-secondary);
  margin-bottom: 4px;
}

.stat-card__value {
  font-size: var(--font-size-2xl);
  font-weight: 700;
  color: var(--color-text-primary);
  line-height: 1.2;
}

.stat-card__trend {
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: var(--font-size-xs);
  color: var(--color-text-tertiary);
  margin-top: 6px;
}

.stat-card__trend--up {
  color: var(--color-success);
}

.stat-card__trend--down {
  color: var(--color-error);
}

/* ===== GRID ===== */
.dashboard__grid {
  display: grid;
  grid-template-columns: 1.2fr 1fr;
  gap: var(--space-lg);
  margin-bottom: var(--space-xl);
}

/* ===== CHART ===== */
.chart {
  height: 240px;
}

.chart__bars {
  display: flex;
  align-items: flex-end;
  justify-content: space-around;
  height: 100%;
  gap: var(--space-md);
  padding-top: var(--space-xl);
}

.chart__bar-group {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--space-sm);
  flex: 1;
}

.chart__bar-wrapper {
  width: 100%;
  height: 180px;
  display: flex;
  align-items: flex-end;
  justify-content: center;
}

.chart__bar {
  width: 100%;
  max-width: 48px;
  background: linear-gradient(to top, var(--color-primary-dark), var(--color-primary));
  border-radius: var(--radius-sm) var(--radius-sm) 0 0;
  position: relative;
  min-height: 20px;
  transition: height var(--transition-slow);
}

.chart__bar:hover {
  opacity: 0.85;
}

.chart__bar-value {
  position: absolute;
  top: -22px;
  left: 50%;
  transform: translateX(-50%);
  font-size: var(--font-size-xs);
  color: var(--color-text-secondary);
  white-space: nowrap;
  opacity: 0;
  transition: opacity var(--transition-fast);
}

.chart__bar:hover .chart__bar-value {
  opacity: 1;
}

.chart__bar-label {
  font-size: var(--font-size-xs);
  color: var(--color-text-tertiary);
  font-weight: 500;
}

/* ===== TODAY LIST ===== */
.today-list {
  display: flex;
  flex-direction: column;
  gap: 0;
}

.today-item {
  display: flex;
  align-items: flex-start;
  gap: var(--space-md);
  padding: var(--space-md) 0;
  border-bottom: 1px solid var(--color-border);
}

.today-item:last-child {
  border-bottom: none;
}

.today-item__time {
  flex-shrink: 0;
  width: 50px;
}

.today-item__hour {
  font-size: var(--font-size-sm);
  font-weight: 600;
  color: var(--color-text-primary);
}

.today-item__line {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding-top: 4px;
}

.today-item__dot {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  flex-shrink: 0;
}

.today-item__content {
  flex: 1;
  min-width: 0;
}

.today-item__header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-sm);
  margin-bottom: 2px;
}

.today-item__name {
  font-size: var(--font-size-sm);
  font-weight: 600;
  color: var(--color-text-primary);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.today-item__service {
  font-size: var(--font-size-xs);
  color: var(--color-text-secondary);
}

/* ===== QUICK STATS ===== */
.dashboard__quick-stats {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: var(--space-lg);
}

.quick-stat {
  display: flex;
  align-items: center;
  gap: var(--space-md);
  background: var(--color-bg-card);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  padding: var(--space-lg);
}

.quick-stat__icon {
  color: var(--color-primary);
  flex-shrink: 0;
}

.quick-stat__value {
  font-size: var(--font-size-lg);
  font-weight: 700;
  color: var(--color-text-primary);
}

.quick-stat__label {
  font-size: var(--font-size-xs);
  color: var(--color-text-secondary);
}

/* ===== RESPONSIVE ===== */
@media (max-width: 768px) {
  .dashboard__grid {
    grid-template-columns: 1fr;
  }

  .dashboard__stats {
    grid-template-columns: 1fr 1fr;
  }

  .dashboard__title {
    font-size: var(--font-size-2xl);
  }
}

@media (max-width: 480px) {
  .dashboard__stats {
    grid-template-columns: 1fr;
  }
}
</style>
