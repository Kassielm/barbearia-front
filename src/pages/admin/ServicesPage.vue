<script setup lang="ts">
import { ref, computed } from 'vue'
import { useFormatters } from '@/composables/useFormatters'
import { useToastStore } from '@/stores/toast'
import AppCard from '@/components/ui/AppCard.vue'
import AppButton from '@/components/ui/AppButton.vue'
import AppInput from '@/components/ui/AppInput.vue'
import AppModal from '@/components/ui/AppModal.vue'
import AppBadge from '@/components/ui/AppBadge.vue'
import {
  Plus,
  Pencil,
  Trash2,
  ToggleLeft,
  ToggleRight,
  Scissors,
  DollarSign,
  Clock,
} from 'lucide-vue-next'
import type { Service, ServiceFormData } from '@/types'

const { formatCurrency, formatDuration } = useFormatters()
const toastStore = useToastStore()

const showModal = ref(false)
const editingService = ref<Service | null>(null)

const form = ref<ServiceFormData>({
  name: '',
  description: '',
  price: 0,
  duration: 30,
  active: true,
})

// Mock data
const services = ref<Service[]>([
  {
    id: '1',
    name: 'Corte Degradê',
    description: 'Corte moderno com degradê lateral',
    price: 45,
    duration: 30,
    active: true,
  },
  {
    id: '2',
    name: 'Barba Completa',
    description: 'Barba com navalha e toalha quente',
    price: 35,
    duration: 25,
    active: true,
  },
  {
    id: '3',
    name: 'Corte + Barba',
    description: 'Combo corte e barba completa',
    price: 70,
    duration: 50,
    active: true,
  },
  {
    id: '4',
    name: 'Corte Social',
    description: 'Corte social clássico',
    price: 40,
    duration: 30,
    active: true,
  },
  {
    id: '5',
    name: 'Pigmentação',
    description: 'Pigmentação capilar',
    price: 60,
    duration: 40,
    active: true,
  },
  {
    id: '6',
    name: 'Selagem',
    description: 'Selagem capilar progressiva',
    price: 80,
    duration: 60,
    active: false,
  },
  {
    id: '7',
    name: 'Sobrancelha',
    description: 'Design de sobrancelha',
    price: 20,
    duration: 15,
    active: true,
  },
  {
    id: '8',
    name: 'Hidratação',
    description: 'Hidratação profunda dos fios',
    price: 50,
    duration: 35,
    active: true,
  },
])

const activeServices = computed(() => services.value.filter((s) => s.active))
const inactiveServices = computed(() => services.value.filter((s) => !s.active))

function openCreateModal() {
  editingService.value = null
  form.value = { name: '', description: '', price: 0, duration: 30, active: true }
  showModal.value = true
}

function openEditModal(service: Service) {
  editingService.value = service
  form.value = {
    name: service.name,
    description: service.description || '',
    price: service.price,
    duration: service.duration,
    active: service.active,
  }
  showModal.value = true
}

function handleSave() {
  if (!form.value.name || form.value.price <= 0) {
    toastStore.warning('Preencha os campos', 'Nome e preço são obrigatórios')
    return
  }

  if (editingService.value) {
    const idx = services.value.findIndex((s) => s.id === editingService.value!.id)
    if (idx !== -1) {
      services.value[idx] = { ...services.value[idx]!, ...form.value }
    }
    toastStore.success('Serviço atualizado!')
  } else {
    const newService: Service = {
      id: crypto.randomUUID(),
      ...form.value,
    }
    services.value.push(newService)
    toastStore.success('Serviço criado!')
  }

  showModal.value = false
}

function toggleService(id: string) {
  const idx = services.value.findIndex((s) => s.id === id)
  if (idx !== -1) {
    services.value[idx]!.active = !services.value[idx]!.active
    toastStore.info(services.value[idx]!.active ? 'Serviço ativado' : 'Serviço desativado')
  }
}

function deleteService(id: string) {
  services.value = services.value.filter((s) => s.id !== id)
  toastStore.success('Serviço excluído')
}
</script>

<template>
  <div class="services-page">
    <div class="page-header">
      <div>
        <h1 class="page-title">Serviços & Preços</h1>
        <p class="page-subtitle">Gerencie os serviços oferecidos na sua barbearia</p>
      </div>
      <AppButton variant="primary" @click="openCreateModal">
        <Plus :size="18" />
        Novo Serviço
      </AppButton>
    </div>

    <!-- Active Services -->
    <div class="services-section">
      <h2 class="section-title">
        Serviços Ativos
        <AppBadge type="success" size="sm">{{ activeServices.length }}</AppBadge>
      </h2>
      <div class="services-grid">
        <div v-for="service in activeServices" :key="service.id" class="service-card">
          <div class="service-card__header">
            <div class="service-card__icon">
              <Scissors :size="20" />
            </div>
            <div class="service-card__actions">
              <button class="icon-btn" title="Editar" @click="openEditModal(service)">
                <Pencil :size="16" />
              </button>
              <button class="icon-btn" title="Desativar" @click="toggleService(service.id)">
                <ToggleRight :size="18" class="text-success" />
              </button>
              <button
                class="icon-btn icon-btn--danger"
                title="Excluir"
                @click="deleteService(service.id)"
              >
                <Trash2 :size="16" />
              </button>
            </div>
          </div>
          <h3 class="service-card__name">{{ service.name }}</h3>
          <p v-if="service.description" class="service-card__desc">{{ service.description }}</p>
          <div class="service-card__footer">
            <div class="service-card__meta">
              <DollarSign :size="14" />
              <span class="service-card__price">{{ formatCurrency(service.price) }}</span>
            </div>
            <div class="service-card__meta">
              <Clock :size="14" />
              <span>{{ formatDuration(service.duration) }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Inactive Services -->
    <div v-if="inactiveServices.length" class="services-section">
      <h2 class="section-title">
        Serviços Inativos
        <AppBadge type="neutral" size="sm">{{ inactiveServices.length }}</AppBadge>
      </h2>
      <div class="services-grid">
        <div
          v-for="service in inactiveServices"
          :key="service.id"
          class="service-card service-card--inactive"
        >
          <div class="service-card__header">
            <div class="service-card__icon service-card__icon--inactive">
              <Scissors :size="20" />
            </div>
            <div class="service-card__actions">
              <button class="icon-btn" title="Editar" @click="openEditModal(service)">
                <Pencil :size="16" />
              </button>
              <button class="icon-btn" title="Ativar" @click="toggleService(service.id)">
                <ToggleLeft :size="18" />
              </button>
              <button
                class="icon-btn icon-btn--danger"
                title="Excluir"
                @click="deleteService(service.id)"
              >
                <Trash2 :size="16" />
              </button>
            </div>
          </div>
          <h3 class="service-card__name">{{ service.name }}</h3>
          <p v-if="service.description" class="service-card__desc">{{ service.description }}</p>
          <div class="service-card__footer">
            <div class="service-card__meta">
              <DollarSign :size="14" />
              <span class="service-card__price">{{ formatCurrency(service.price) }}</span>
            </div>
            <div class="service-card__meta">
              <Clock :size="14" />
              <span>{{ formatDuration(service.duration) }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Modal Create/Edit -->
    <AppModal
      v-model="showModal"
      :title="editingService ? 'Editar Serviço' : 'Novo Serviço'"
      size="sm"
    >
      <form class="service-form" @submit.prevent="handleSave">
        <AppInput
          v-model="form.name"
          label="Nome do serviço"
          placeholder="Ex: Corte Degradê"
          required
        />
        <AppInput
          v-model="form.description"
          label="Descrição"
          placeholder="Breve descrição do serviço"
        />

        <div class="form-row">
          <AppInput
            v-model.number="form.price"
            label="Preço (R$)"
            type="number"
            placeholder="0.00"
            required
          />
          <AppInput
            v-model.number="form.duration"
            label="Duração (min)"
            type="number"
            placeholder="30"
            required
          />
        </div>

        <div class="form-actions">
          <AppButton variant="secondary" @click="showModal = false">Cancelar</AppButton>
          <AppButton variant="primary" type="submit">
            {{ editingService ? 'Salvar' : 'Criar' }}
          </AppButton>
        </div>
      </form>
    </AppModal>
  </div>
</template>

<style scoped>
.services-page {
  animation: fadeIn var(--transition-base) ease;
}

.page-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: var(--space-xl);
  flex-wrap: wrap;
  gap: var(--space-md);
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

/* Section */
.services-section {
  margin-bottom: var(--space-xl);
}

.section-title {
  font-size: var(--font-size-lg);
  font-weight: 600;
  color: var(--color-text-primary);
  display: flex;
  align-items: center;
  gap: var(--space-sm);
  margin-bottom: var(--space-lg);
}

/* Services Grid */
.services-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: var(--space-md);
}

.service-card {
  background: var(--color-bg-card);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  padding: var(--space-lg);
  transition: all var(--transition-fast);
}

.service-card:hover {
  border-color: var(--color-border-light);
  box-shadow: var(--shadow-sm);
}

.service-card--inactive {
  opacity: 0.6;
}

.service-card__header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: var(--space-md);
}

.service-card__icon {
  width: 40px;
  height: 40px;
  border-radius: var(--radius-md);
  background: rgba(212, 168, 67, 0.12);
  color: var(--color-primary);
  display: flex;
  align-items: center;
  justify-content: center;
}

.service-card__icon--inactive {
  background: var(--color-bg-tertiary);
  color: var(--color-text-tertiary);
}

.service-card__actions {
  display: flex;
  gap: 2px;
}

.icon-btn {
  background: none;
  color: var(--color-text-tertiary);
  display: flex;
  padding: 6px;
  border-radius: var(--radius-sm);
  transition: all var(--transition-fast);
}

.icon-btn:hover {
  background: var(--color-bg-tertiary);
  color: var(--color-text-primary);
}

.icon-btn--danger:hover {
  background: var(--color-error-bg);
  color: var(--color-error);
}

.text-success {
  color: var(--color-success);
}

.service-card__name {
  font-size: var(--font-size-base);
  font-weight: 600;
  margin-bottom: 4px;
}

.service-card__desc {
  font-size: var(--font-size-sm);
  color: var(--color-text-secondary);
  margin-bottom: var(--space-md);
  line-height: 1.4;
}

.service-card__footer {
  display: flex;
  gap: var(--space-lg);
  padding-top: var(--space-md);
  border-top: 1px solid var(--color-border);
}

.service-card__meta {
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: var(--font-size-sm);
  color: var(--color-text-secondary);
}

.service-card__price {
  font-weight: 700;
  color: var(--color-success);
}

/* Form */
.service-form {
  display: flex;
  flex-direction: column;
  gap: var(--space-lg);
}

.form-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: var(--space-md);
}

.form-actions {
  display: flex;
  justify-content: flex-end;
  gap: var(--space-sm);
  padding-top: var(--space-md);
}
</style>
