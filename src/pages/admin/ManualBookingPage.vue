<script setup lang="ts">
import { reactive, ref, computed } from 'vue'
import { useFormatters } from '@/composables/useFormatters'
import { useToastStore } from '@/stores/toast'
import AppCard from '@/components/ui/AppCard.vue'
import AppInput from '@/components/ui/AppInput.vue'
import AppSelect from '@/components/ui/AppSelect.vue'
import AppButton from '@/components/ui/AppButton.vue'
import { CalendarPlus, User, Phone, Clock, CheckCircle } from 'lucide-vue-next'
import type { Service } from '@/types'

const { formatCurrency, formatDuration } = useFormatters()
const toastStore = useToastStore()

const step = ref(1)
const loading = ref(false)
const success = ref(false)

const form = reactive({
  clientName: '',
  clientPhone: '',
  serviceId: '',
  date: new Date().toISOString().split('T')[0] || '',
  time: '',
  notes: '',
})

const errors = reactive({
  clientName: '',
  clientPhone: '',
  serviceId: '',
  date: '',
  time: '',
})

// Mock services
const services: Service[] = [
  { id: '1', name: 'Corte Degradê', description: '', price: 45, duration: 30, active: true },
  { id: '2', name: 'Barba Completa', description: '', price: 35, duration: 25, active: true },
  { id: '3', name: 'Corte + Barba', description: '', price: 70, duration: 50, active: true },
  { id: '4', name: 'Corte Social', description: '', price: 40, duration: 30, active: true },
  { id: '5', name: 'Pigmentação', description: '', price: 60, duration: 40, active: true },
]

const serviceOptions = services.map((s) => ({
  value: s.id,
  label: `${s.name} - ${formatCurrency(s.price)} (${formatDuration(s.duration)})`,
}))

const selectedService = computed(() => services.find((s) => s.id === form.serviceId))

const availableTimes = [
  '08:00',
  '08:30',
  '09:00',
  '09:30',
  '10:00',
  '10:30',
  '11:00',
  '11:30',
  '13:00',
  '13:30',
  '14:00',
  '14:30',
  '15:00',
  '15:30',
  '16:00',
  '16:30',
  '17:00',
  '17:30',
  '18:00',
  '18:30',
  '19:00',
  '19:30',
]

function validateStep1(): boolean {
  let valid = true
  errors.clientName = ''
  errors.clientPhone = ''

  if (!form.clientName || form.clientName.length < 2) {
    errors.clientName = 'Nome é obrigatório'
    valid = false
  }
  if (!form.clientPhone) {
    errors.clientPhone = 'Telefone é obrigatório'
    valid = false
  }
  return valid
}

function validateStep2(): boolean {
  let valid = true
  errors.serviceId = ''
  errors.date = ''
  errors.time = ''

  if (!form.serviceId) {
    errors.serviceId = 'Selecione um serviço'
    valid = false
  }
  if (!form.date) {
    errors.date = 'Selecione uma data'
    valid = false
  }
  if (!form.time) {
    errors.time = 'Selecione um horário'
    valid = false
  }
  return valid
}

function nextStep() {
  if (step.value === 1 && validateStep1()) {
    step.value = 2
  } else if (step.value === 2 && validateStep2()) {
    step.value = 3
  }
}

function prevStep() {
  if (step.value > 1) step.value--
}

async function handleSubmit() {
  loading.value = true
  try {
    // Simular chamada API
    await new Promise((resolve) => setTimeout(resolve, 1000))
    success.value = true
    toastStore.success('Agendamento criado!', 'O cliente foi agendado com sucesso.')
  } catch {
    toastStore.error('Erro', 'Não foi possível criar o agendamento.')
  } finally {
    loading.value = false
  }
}

function resetForm() {
  form.clientName = ''
  form.clientPhone = ''
  form.serviceId = ''
  form.date = new Date().toISOString().split('T')[0] || ''
  form.time = ''
  form.notes = ''
  step.value = 1
  success.value = false
}
</script>

<template>
  <div class="manual-booking">
    <div class="page-header">
      <div>
        <h1 class="page-title">Agendar Manualmente</h1>
        <p class="page-subtitle">Crie um agendamento para um cliente</p>
      </div>
    </div>

    <!-- Success State -->
    <div v-if="success" class="success-state">
      <div class="success-state__icon">
        <CheckCircle :size="64" />
      </div>
      <h2 class="success-state__title">Agendamento Criado!</h2>
      <p class="success-state__text">
        {{ form.clientName }} agendado para {{ form.date }} às {{ form.time }}
      </p>
      <AppButton variant="primary" @click="resetForm" size="lg"> Novo Agendamento </AppButton>
    </div>

    <template v-else>
      <!-- Steps Indicator -->
      <div class="steps">
        <div
          v-for="s in 3"
          :key="s"
          class="step"
          :class="{ 'step--active': step >= s, 'step--current': step === s }"
        >
          <div class="step__number">{{ s }}</div>
          <span class="step__label">{{
            s === 1 ? 'Cliente' : s === 2 ? 'Serviço' : 'Confirmar'
          }}</span>
        </div>
      </div>

      <AppCard>
        <!-- Step 1: Client Info -->
        <div v-if="step === 1" class="form-step">
          <h2 class="form-step__title">
            <User :size="22" />
            Dados do Cliente
          </h2>
          <div class="form-fields">
            <AppInput
              v-model="form.clientName"
              label="Nome do cliente"
              placeholder="Nome completo"
              :icon="User"
              :error="errors.clientName"
              required
            />
            <AppInput
              v-model="form.clientPhone"
              label="WhatsApp"
              placeholder="(11) 99999-9999"
              :icon="Phone"
              :error="errors.clientPhone"
              required
            />
            <AppInput
              v-model="form.notes"
              label="Observações (opcional)"
              placeholder="Alguma observação sobre o atendimento"
            />
          </div>
        </div>

        <!-- Step 2: Service & Time -->
        <div v-if="step === 2" class="form-step">
          <h2 class="form-step__title">
            <Clock :size="22" />
            Serviço e Horário
          </h2>
          <div class="form-fields">
            <AppSelect
              v-model="form.serviceId"
              label="Serviço"
              :options="serviceOptions"
              placeholder="Selecione o serviço"
              :error="errors.serviceId"
              required
            />

            <AppInput v-model="form.date" label="Data" type="date" :error="errors.date" required />

            <div>
              <label class="time-label">Horário <span class="required">*</span></label>
              <span v-if="errors.time" class="time-error">{{ errors.time }}</span>
              <div class="time-grid">
                <button
                  v-for="t in availableTimes"
                  :key="t"
                  type="button"
                  class="time-slot"
                  :class="{ 'time-slot--selected': form.time === t }"
                  @click="form.time = t"
                >
                  {{ t }}
                </button>
              </div>
            </div>
          </div>
        </div>

        <!-- Step 3: Confirm -->
        <div v-if="step === 3" class="form-step">
          <h2 class="form-step__title">
            <CheckCircle :size="22" />
            Confirmar Agendamento
          </h2>
          <div class="confirm-details">
            <div class="confirm-row">
              <span class="confirm-label">Cliente</span>
              <span class="confirm-value">{{ form.clientName }}</span>
            </div>
            <div class="confirm-row">
              <span class="confirm-label">Telefone</span>
              <span class="confirm-value">{{ form.clientPhone }}</span>
            </div>
            <div class="confirm-row">
              <span class="confirm-label">Serviço</span>
              <span class="confirm-value">{{ selectedService?.name }}</span>
            </div>
            <div class="confirm-row">
              <span class="confirm-label">Preço</span>
              <span class="confirm-value confirm-value--price">{{
                formatCurrency(selectedService?.price || 0)
              }}</span>
            </div>
            <div class="confirm-row">
              <span class="confirm-label">Duração</span>
              <span class="confirm-value">{{
                formatDuration(selectedService?.duration || 0)
              }}</span>
            </div>
            <div class="confirm-row">
              <span class="confirm-label">Data</span>
              <span class="confirm-value">{{ form.date }}</span>
            </div>
            <div class="confirm-row">
              <span class="confirm-label">Horário</span>
              <span class="confirm-value confirm-value--time">{{ form.time }}</span>
            </div>
            <div v-if="form.notes" class="confirm-row">
              <span class="confirm-label">Observações</span>
              <span class="confirm-value">{{ form.notes }}</span>
            </div>
          </div>
        </div>

        <!-- Actions -->
        <div class="form-actions">
          <AppButton v-if="step > 1" variant="secondary" @click="prevStep"> Voltar </AppButton>
          <div class="form-actions__spacer"></div>
          <AppButton v-if="step < 3" variant="primary" @click="nextStep"> Próximo </AppButton>
          <AppButton v-else variant="primary" :loading="loading" @click="handleSubmit">
            <CalendarPlus :size="18" />
            Confirmar Agendamento
          </AppButton>
        </div>
      </AppCard>
    </template>
  </div>
</template>

<style scoped>
.manual-booking {
  max-width: 640px;
  animation: fadeIn var(--transition-base) ease;
}

.page-header {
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

/* Steps */
.steps {
  display: flex;
  align-items: center;
  gap: var(--space-sm);
  margin-bottom: var(--space-xl);
}

.step {
  display: flex;
  align-items: center;
  gap: var(--space-sm);
  flex: 1;
  padding: var(--space-sm) var(--space-md);
  border-radius: var(--radius-md);
  background: var(--color-bg-card);
  border: 1px solid var(--color-border);
  transition: all var(--transition-fast);
}

.step--active {
  border-color: var(--color-primary);
}

.step--current {
  background: rgba(212, 168, 67, 0.08);
}

.step__number {
  width: 28px;
  height: 28px;
  border-radius: 50%;
  background: var(--color-bg-tertiary);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: var(--font-size-sm);
  font-weight: 700;
  color: var(--color-text-tertiary);
  flex-shrink: 0;
}

.step--active .step__number {
  background: var(--color-primary);
  color: var(--color-text-inverse);
}

.step__label {
  font-size: var(--font-size-sm);
  font-weight: 500;
  color: var(--color-text-tertiary);
}

.step--active .step__label {
  color: var(--color-text-primary);
}

/* Form Step */
.form-step__title {
  display: flex;
  align-items: center;
  gap: var(--space-sm);
  font-size: var(--font-size-xl);
  font-weight: 600;
  color: var(--color-primary);
  margin-bottom: var(--space-xl);
}

.form-fields {
  display: flex;
  flex-direction: column;
  gap: var(--space-lg);
}

/* Time Grid */
.time-label {
  font-size: var(--font-size-sm);
  font-weight: 500;
  color: var(--color-text-secondary);
  display: block;
  margin-bottom: var(--space-sm);
}

.required {
  color: var(--color-error);
}

.time-error {
  font-size: var(--font-size-xs);
  color: var(--color-error);
}

.time-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(72px, 1fr));
  gap: var(--space-sm);
}

.time-slot {
  padding: var(--space-sm);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  background: var(--color-bg-secondary);
  color: var(--color-text-secondary);
  font-size: var(--font-size-sm);
  font-weight: 500;
  text-align: center;
  transition: all var(--transition-fast);
  cursor: pointer;
}

.time-slot:hover {
  border-color: var(--color-primary);
  color: var(--color-primary);
}

.time-slot--selected {
  background: var(--color-primary);
  border-color: var(--color-primary);
  color: var(--color-text-inverse);
}

/* Confirm Details */
.confirm-details {
  display: flex;
  flex-direction: column;
  gap: 0;
}

.confirm-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: var(--space-md) 0;
  border-bottom: 1px solid var(--color-border);
}

.confirm-row:last-child {
  border-bottom: none;
}

.confirm-label {
  font-size: var(--font-size-sm);
  color: var(--color-text-secondary);
}

.confirm-value {
  font-size: var(--font-size-sm);
  font-weight: 600;
  color: var(--color-text-primary);
}

.confirm-value--price {
  color: var(--color-success);
}

.confirm-value--time {
  color: var(--color-primary);
}

/* Actions */
.form-actions {
  display: flex;
  align-items: center;
  gap: var(--space-sm);
  margin-top: var(--space-xl);
  padding-top: var(--space-lg);
  border-top: 1px solid var(--color-border);
}

.form-actions__spacer {
  flex: 1;
}

/* Success State */
.success-state {
  text-align: center;
  padding: var(--space-2xl);
  animation: slideUp var(--transition-base) ease;
}

.success-state__icon {
  color: var(--color-success);
  margin-bottom: var(--space-lg);
}

.success-state__title {
  font-size: var(--font-size-2xl);
  font-weight: 700;
  margin-bottom: var(--space-sm);
}

.success-state__text {
  color: var(--color-text-secondary);
  margin-bottom: var(--space-xl);
}

@media (max-width: 480px) {
  .steps {
    flex-direction: column;
  }

  .time-grid {
    grid-template-columns: repeat(4, 1fr);
  }
}
</style>
