<script setup lang="ts">
import { ref, computed } from 'vue'
import { useFormatters } from '@/composables/useFormatters'
import AppCard from '@/components/ui/AppCard.vue'
import AppBadge from '@/components/ui/AppBadge.vue'
import AppInput from '@/components/ui/AppInput.vue'
import AppSelect from '@/components/ui/AppSelect.vue'
import {
  History,
  Search,
  Calendar,
  Download,
  Phone,
  ChevronLeft,
  ChevronRight,
} from 'lucide-vue-next'
import type { Appointment } from '@/types'

const { formatCurrency, formatDate, formatPhone, getStatusLabel, formatDuration } = useFormatters()

const searchQuery = ref('')
const filterStatus = ref('all')
const currentPage = ref(1)
const itemsPerPage = 10

// Mock data de histórico
const allHistory = ref<Appointment[]>([
  {
    id: '1',
    clientName: 'João Silva',
    clientPhone: '11999999999',
    serviceId: '1',
    serviceName: 'Corte Degradê',
    date: '2026-02-22',
    time: '09:00',
    duration: 30,
    price: 45,
    status: 'completed',
    createdAt: '2026-02-21T10:00:00',
  },
  {
    id: '2',
    clientName: 'Pedro Santos',
    clientPhone: '11988888888',
    serviceId: '2',
    serviceName: 'Barba Completa',
    date: '2026-02-22',
    time: '10:30',
    duration: 25,
    price: 35,
    status: 'completed',
    createdAt: '2026-02-21T11:00:00',
  },
  {
    id: '3',
    clientName: 'Lucas Oliveira',
    clientPhone: '11977777777',
    serviceId: '3',
    serviceName: 'Corte + Barba',
    date: '2026-02-21',
    time: '14:00',
    duration: 50,
    price: 70,
    status: 'completed',
    createdAt: '2026-02-20T09:00:00',
  },
  {
    id: '4',
    clientName: 'Carlos Mendes',
    clientPhone: '11966666666',
    serviceId: '1',
    serviceName: 'Corte Social',
    date: '2026-02-21',
    time: '15:30',
    duration: 30,
    price: 40,
    status: 'no-show',
    createdAt: '2026-02-20T14:00:00',
  },
  {
    id: '5',
    clientName: 'Rafael Costa',
    clientPhone: '11955555555',
    serviceId: '4',
    serviceName: 'Pigmentação',
    date: '2026-02-20',
    time: '11:00',
    duration: 40,
    price: 60,
    status: 'completed',
    createdAt: '2026-02-19T10:00:00',
  },
  {
    id: '6',
    clientName: 'Bruno Almeida',
    clientPhone: '11944444444',
    serviceId: '1',
    serviceName: 'Corte Degradê',
    date: '2026-02-20',
    time: '09:00',
    duration: 30,
    price: 45,
    status: 'cancelled',
    createdAt: '2026-02-18T16:00:00',
  },
  {
    id: '7',
    clientName: 'Matheus Rocha',
    clientPhone: '11933333333',
    serviceId: '5',
    serviceName: 'Selagem',
    date: '2026-02-19',
    time: '13:00',
    duration: 60,
    price: 80,
    status: 'completed',
    createdAt: '2026-02-18T11:00:00',
  },
  {
    id: '8',
    clientName: 'André Ferreira',
    clientPhone: '11922222222',
    serviceId: '3',
    serviceName: 'Corte + Barba',
    date: '2026-02-19',
    time: '16:00',
    duration: 50,
    price: 70,
    status: 'completed',
    createdAt: '2026-02-18T08:00:00',
  },
])

const filteredHistory = computed(() => {
  let list = [...allHistory.value]

  if (searchQuery.value) {
    const q = searchQuery.value.toLowerCase()
    list = list.filter(
      (a) =>
        a.clientName.toLowerCase().includes(q) ||
        a.serviceName.toLowerCase().includes(q) ||
        a.clientPhone.includes(q),
    )
  }

  if (filterStatus.value !== 'all') {
    list = list.filter((a) => a.status === filterStatus.value)
  }

  return list.sort((a, b) => b.date.localeCompare(a.date) || b.time.localeCompare(a.time))
})

const paginatedHistory = computed(() => {
  const start = (currentPage.value - 1) * itemsPerPage
  return filteredHistory.value.slice(start, start + itemsPerPage)
})

const totalPages = computed(() => Math.ceil(filteredHistory.value.length / itemsPerPage))

const totalRevenue = computed(() =>
  filteredHistory.value
    .filter((a) => a.status === 'completed')
    .reduce((sum, a) => sum + a.price, 0),
)

const completedCount = computed(
  () => filteredHistory.value.filter((a) => a.status === 'completed').length,
)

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

const statusOptions = [
  { value: 'all', label: 'Todos os status' },
  { value: 'completed', label: 'Concluído' },
  { value: 'cancelled', label: 'Cancelado' },
  { value: 'no-show', label: 'Não compareceu' },
]
</script>

<template>
  <div class="history-page">
    <div class="page-header">
      <div>
        <h1 class="page-title">Histórico de Cortes</h1>
        <p class="page-subtitle">Consulte todos os atendimentos realizados</p>
      </div>
    </div>

    <!-- Summary Cards -->
    <div class="summary-cards">
      <div class="summary-card">
        <p class="summary-card__value">{{ completedCount }}</p>
        <p class="summary-card__label">Concluídos</p>
      </div>
      <div class="summary-card">
        <p class="summary-card__value">{{ formatCurrency(totalRevenue) }}</p>
        <p class="summary-card__label">Receita total</p>
      </div>
      <div class="summary-card">
        <p class="summary-card__value">{{ filteredHistory.length }}</p>
        <p class="summary-card__label">Total registros</p>
      </div>
    </div>

    <!-- Filters -->
    <div class="filters-row">
      <div class="filters-row__search">
        <AppInput
          v-model="searchQuery"
          placeholder="Buscar por nome, serviço ou telefone..."
          :icon="Search"
        />
      </div>
      <div class="filters-row__select">
        <AppSelect v-model="filterStatus" :options="statusOptions" placeholder="Status" />
      </div>
    </div>

    <!-- Table -->
    <AppCard :padding="false">
      <div class="table-wrapper">
        <table class="table">
          <thead>
            <tr>
              <th>Data</th>
              <th>Horário</th>
              <th>Cliente</th>
              <th>Serviço</th>
              <th>Valor</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="item in paginatedHistory" :key="item.id">
              <td>{{ formatDate(item.date) }}</td>
              <td>
                <span class="table__time">{{ item.time }}</span>
              </td>
              <td>
                <div class="table__client">
                  <p class="table__client-name">{{ item.clientName }}</p>
                  <p class="table__client-phone">{{ formatPhone(item.clientPhone) }}</p>
                </div>
              </td>
              <td>
                <div>
                  <p>{{ item.serviceName }}</p>
                  <p class="table__duration">{{ formatDuration(item.duration) }}</p>
                </div>
              </td>
              <td class="table__price">{{ formatCurrency(item.price) }}</td>
              <td>
                <AppBadge :type="statusBadgeType(item.status)" size="sm">
                  {{ getStatusLabel(item.status) }}
                </AppBadge>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <div v-if="paginatedHistory.length === 0" class="empty-state">
        <History :size="48" class="empty-state__icon" />
        <p class="empty-state__title">Nenhum registro encontrado</p>
        <p class="empty-state__text">Tente ajustar os filtros de busca.</p>
      </div>

      <!-- Pagination -->
      <template #footer v-if="totalPages > 1">
        <div class="pagination">
          <button class="pagination__btn" :disabled="currentPage <= 1" @click="currentPage--">
            <ChevronLeft :size="16" />
          </button>
          <span class="pagination__info"> Página {{ currentPage }} de {{ totalPages }} </span>
          <button
            class="pagination__btn"
            :disabled="currentPage >= totalPages"
            @click="currentPage++"
          >
            <ChevronRight :size="16" />
          </button>
        </div>
      </template>
    </AppCard>
  </div>
</template>

<style scoped>
.history-page {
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

/* Summary Cards */
.summary-cards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
  gap: var(--space-md);
  margin-bottom: var(--space-xl);
}

.summary-card {
  background: var(--color-bg-card);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  padding: var(--space-lg);
  text-align: center;
}

.summary-card__value {
  font-size: var(--font-size-2xl);
  font-weight: 700;
  color: var(--color-primary);
}

.summary-card__label {
  font-size: var(--font-size-sm);
  color: var(--color-text-secondary);
  margin-top: 2px;
}

/* Filters */
.filters-row {
  display: flex;
  gap: var(--space-md);
  margin-bottom: var(--space-lg);
}

.filters-row__search {
  flex: 1;
}

.filters-row__select {
  width: 200px;
}

/* Table */
.table-wrapper {
  overflow-x: auto;
}

.table {
  width: 100%;
  border-collapse: collapse;
}

.table th {
  text-align: left;
  padding: var(--space-md) var(--space-lg);
  font-size: var(--font-size-xs);
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: var(--color-text-tertiary);
  border-bottom: 1px solid var(--color-border);
  white-space: nowrap;
}

.table td {
  padding: var(--space-md) var(--space-lg);
  font-size: var(--font-size-sm);
  border-bottom: 1px solid var(--color-border);
  color: var(--color-text-primary);
}

.table tbody tr:hover {
  background: var(--color-bg-hover);
}

.table tbody tr:last-child td {
  border-bottom: none;
}

.table__time {
  font-weight: 600;
  color: var(--color-primary);
}

.table__client-name {
  font-weight: 500;
}

.table__client-phone {
  font-size: var(--font-size-xs);
  color: var(--color-text-tertiary);
}

.table__duration {
  font-size: var(--font-size-xs);
  color: var(--color-text-tertiary);
}

.table__price {
  font-weight: 600;
  color: var(--color-success);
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
}

.empty-state__text {
  font-size: var(--font-size-sm);
}

/* Pagination */
.pagination {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: var(--space-md);
}

.pagination__btn {
  background: var(--color-bg-tertiary);
  color: var(--color-text-secondary);
  display: flex;
  padding: 6px;
  border-radius: var(--radius-sm);
  transition: all var(--transition-fast);
}

.pagination__btn:hover:not(:disabled) {
  background: var(--color-bg-hover);
  color: var(--color-text-primary);
}

.pagination__btn:disabled {
  opacity: 0.3;
  cursor: not-allowed;
}

.pagination__info {
  font-size: var(--font-size-sm);
  color: var(--color-text-secondary);
}

@media (max-width: 640px) {
  .filters-row {
    flex-direction: column;
  }

  .filters-row__select {
    width: 100%;
  }
}
</style>
