<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import { useRoute } from 'vue-router'
import { useFormatters } from '@/composables/useFormatters'
import AppButton from '@/components/ui/AppButton.vue'
import AppInput from '@/components/ui/AppInput.vue'
import AppCard from '@/components/ui/AppCard.vue'
import {
  Scissors,
  Calendar,
  Clock,
  User,
  Phone,
  CheckCircle,
  ArrowLeft,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  MapPin,
} from 'lucide-vue-next'
import type { Service } from '@/types'

const route = useRoute()
const { formatCurrency, formatDuration, formatDateLong } = useFormatters()

const barbershopId = route.params.id as string
const step = ref(1) // 1=service, 2=date/time, 3=client info, 4=confirmation
const loading = ref(false)
const booked = ref(false)

// Mock data - será substituído pelo backend
const barbershopName = ref('Barbearia do João')
const barbershopAddress = ref('Rua das Flores, 123 - Centro')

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
    name: 'Sobrancelha',
    description: 'Design de sobrancelha',
    price: 20,
    duration: 15,
    active: true,
  },
  {
    id: '7',
    name: 'Hidratação',
    description: 'Hidratação profunda dos fios',
    price: 50,
    duration: 35,
    active: true,
  },
])

const selectedServiceId = ref<string>('')
const selectedDate = ref('')
const selectedTime = ref('')
const clientName = ref('')
const clientPhone = ref('')

const errors = ref({
  name: '',
  phone: '',
})

const selectedService = computed(() => services.value.find((s) => s.id === selectedServiceId.value))

// Generate next 14 days
const availableDates = computed(() => {
  const dates = []
  const today = new Date()
  for (let i = 0; i < 14; i++) {
    const d = new Date(today)
    d.setDate(d.getDate() + i)
    const dayOfWeek = d.getDay()
    // Skip Sundays (0)
    if (dayOfWeek !== 0) {
      dates.push({
        value: d.toISOString().split('T')[0] || '',
        dayName: d.toLocaleDateString('pt-BR', { weekday: 'short' }),
        dayNumber: d.getDate(),
        monthName: d.toLocaleDateString('pt-BR', { month: 'short' }),
        isToday: i === 0,
      })
    }
  }
  return dates
})

// Mock available times based on selected date
const availableTimes = computed(() => {
  const allTimes = [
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
  // Simular alguns horários indisponíveis
  const unavailable = ['09:30', '14:00', '16:30']
  return allTimes.map((t) => ({
    time: t,
    available: !unavailable.includes(t),
  }))
})

function selectService(id: string) {
  selectedServiceId.value = id
  step.value = 2
}

function selectDate(date: string) {
  selectedDate.value = date
  selectedTime.value = '' // Reset time when date changes
}

function selectTime(time: string) {
  selectedTime.value = time
}

function goToStep(s: number) {
  step.value = s
}

function nextStep() {
  if (step.value === 2) {
    if (!selectedDate.value || !selectedTime.value) return
    step.value = 3
  } else if (step.value === 3) {
    if (!validateClientInfo()) return
    step.value = 4
  }
}

function prevStep() {
  if (step.value > 1) {
    step.value--
  }
}

function validateClientInfo(): boolean {
  errors.value.name = ''
  errors.value.phone = ''
  let valid = true

  if (!clientName.value || clientName.value.length < 2) {
    errors.value.name = 'Por favor, informe seu nome'
    valid = false
  }
  if (!clientPhone.value || clientPhone.value.replace(/\D/g, '').length < 10) {
    errors.value.phone = 'Por favor, informe seu WhatsApp'
    valid = false
  }
  return valid
}

async function confirmBooking() {
  loading.value = true
  try {
    await new Promise((resolve) => setTimeout(resolve, 1500))
    booked.value = true
  } catch {
    // Handle error
  } finally {
    loading.value = false
  }
}

function resetBooking() {
  selectedServiceId.value = ''
  selectedDate.value = ''
  selectedTime.value = ''
  clientName.value = ''
  clientPhone.value = ''
  step.value = 1
  booked.value = false
}

const stepLabels = ['Serviço', 'Data & Hora', 'Seus Dados', 'Confirmar']
</script>

<template>
  <div class="booking-page">
    <!-- Barbershop Info -->
    <div class="shop-info">
      <div class="shop-info__icon">
        <Scissors :size="28" />
      </div>
      <h1 class="shop-info__name">{{ barbershopName }}</h1>
      <p class="shop-info__address">
        <MapPin :size="14" />
        {{ barbershopAddress }}
      </p>
    </div>

    <!-- Success State -->
    <div v-if="booked" class="booking-success">
      <div class="booking-success__icon">
        <CheckCircle :size="72" />
      </div>
      <h2 class="booking-success__title">Agendamento Confirmado!</h2>
      <p class="booking-success__text">Você receberá uma confirmação pelo WhatsApp.</p>
      <div class="booking-success__details">
        <div class="detail-row">
          <Scissors :size="16" />
          <span>{{ selectedService?.name }}</span>
        </div>
        <div class="detail-row">
          <Calendar :size="16" />
          <span>{{ formatDateLong(selectedDate) }}</span>
        </div>
        <div class="detail-row">
          <Clock :size="16" />
          <span>{{ selectedTime }}</span>
        </div>
      </div>
      <AppButton variant="outline" @click="resetBooking" class="booking-success__btn">
        Agendar outro horário
      </AppButton>
    </div>

    <template v-else>
      <!-- Progress Steps -->
      <div class="progress-bar">
        <div
          v-for="(label, idx) in stepLabels"
          :key="idx"
          class="progress-step"
          :class="{
            'progress-step--done': step > idx + 1,
            'progress-step--active': step === idx + 1,
          }"
        >
          <div class="progress-step__dot">
            <CheckCircle v-if="step > idx + 1" :size="14" />
            <span v-else>{{ idx + 1 }}</span>
          </div>
          <span class="progress-step__label">{{ label }}</span>
        </div>
        <div class="progress-bar__line">
          <div class="progress-bar__fill" :style="{ width: `${((step - 1) / 3) * 100}%` }"></div>
        </div>
      </div>

      <!-- Step 1: Choose Service -->
      <div v-if="step === 1" class="step-content animate-slide-up">
        <h2 class="step-title">Escolha o serviço</h2>
        <div class="service-list">
          <button
            v-for="service in services"
            :key="service.id"
            class="service-option"
            :class="{ 'service-option--selected': selectedServiceId === service.id }"
            @click="selectService(service.id)"
          >
            <div class="service-option__icon">
              <Scissors :size="20" />
            </div>
            <div class="service-option__info">
              <h3 class="service-option__name">{{ service.name }}</h3>
              <p v-if="service.description" class="service-option__desc">
                {{ service.description }}
              </p>
            </div>
            <div class="service-option__meta">
              <span class="service-option__price">{{ formatCurrency(service.price) }}</span>
              <span class="service-option__duration">{{ formatDuration(service.duration) }}</span>
            </div>
          </button>
        </div>
      </div>

      <!-- Step 2: Date & Time -->
      <div v-if="step === 2" class="step-content animate-slide-up">
        <h2 class="step-title">Escolha a data e horário</h2>

        <div class="selected-service-summary">
          <Scissors :size="16" />
          <span>{{ selectedService?.name }}</span>
          <span class="divider">·</span>
          <span>{{ formatCurrency(selectedService?.price || 0) }}</span>
          <button class="change-btn" @click="step = 1">Alterar</button>
        </div>

        <!-- Date Picker -->
        <div class="date-picker">
          <h3 class="subsection-title">
            <Calendar :size="18" />
            Data
          </h3>
          <div class="date-scroll">
            <button
              v-for="d in availableDates"
              :key="d.value"
              class="date-card"
              :class="{
                'date-card--selected': selectedDate === d.value,
                'date-card--today': d.isToday,
              }"
              @click="selectDate(d.value)"
            >
              <span class="date-card__day-name">{{ d.dayName }}</span>
              <span class="date-card__day-number">{{ d.dayNumber }}</span>
              <span class="date-card__month">{{ d.monthName }}</span>
            </button>
          </div>
        </div>

        <!-- Time Picker -->
        <div v-if="selectedDate" class="time-picker">
          <h3 class="subsection-title">
            <Clock :size="18" />
            Horário
          </h3>
          <div class="time-grid">
            <button
              v-for="slot in availableTimes"
              :key="slot.time"
              class="time-slot"
              :class="{
                'time-slot--selected': selectedTime === slot.time,
                'time-slot--unavailable': !slot.available,
              }"
              :disabled="!slot.available"
              @click="selectTime(slot.time)"
            >
              {{ slot.time }}
            </button>
          </div>
        </div>

        <div class="step-actions">
          <AppButton variant="secondary" @click="prevStep">
            <ArrowLeft :size="18" />
            Voltar
          </AppButton>
          <AppButton variant="primary" :disabled="!selectedDate || !selectedTime" @click="nextStep">
            Próximo
            <ArrowRight :size="18" />
          </AppButton>
        </div>
      </div>

      <!-- Step 3: Client Info -->
      <div v-if="step === 3" class="step-content animate-slide-up">
        <h2 class="step-title">Seus dados</h2>
        <p class="step-description">
          Precisamos do seu nome e WhatsApp para confirmar o agendamento.
        </p>

        <div class="client-form">
          <AppInput
            v-model="clientName"
            label="Nome completo"
            placeholder="Seu nome"
            :icon="User"
            :error="errors.name"
            required
          />
          <AppInput
            v-model="clientPhone"
            label="WhatsApp"
            placeholder="(11) 99999-9999"
            :icon="Phone"
            :error="errors.phone"
            required
          />
        </div>

        <div class="step-actions">
          <AppButton variant="secondary" @click="prevStep">
            <ArrowLeft :size="18" />
            Voltar
          </AppButton>
          <AppButton variant="primary" @click="nextStep">
            Próximo
            <ArrowRight :size="18" />
          </AppButton>
        </div>
      </div>

      <!-- Step 4: Confirm -->
      <div v-if="step === 4" class="step-content animate-slide-up">
        <h2 class="step-title">Confirmar agendamento</h2>
        <p class="step-description">Verifique os dados antes de confirmar.</p>

        <AppCard>
          <div class="confirm-summary">
            <div class="confirm-item">
              <div class="confirm-item__icon"><Scissors :size="18" /></div>
              <div>
                <p class="confirm-item__label">Serviço</p>
                <p class="confirm-item__value">{{ selectedService?.name }}</p>
              </div>
              <span class="confirm-item__price">{{
                formatCurrency(selectedService?.price || 0)
              }}</span>
            </div>
            <div class="confirm-item">
              <div class="confirm-item__icon"><Calendar :size="18" /></div>
              <div>
                <p class="confirm-item__label">Data</p>
                <p class="confirm-item__value">{{ formatDateLong(selectedDate) }}</p>
              </div>
            </div>
            <div class="confirm-item">
              <div class="confirm-item__icon"><Clock :size="18" /></div>
              <div>
                <p class="confirm-item__label">Horário</p>
                <p class="confirm-item__value">
                  {{ selectedTime }} ({{ formatDuration(selectedService?.duration || 0) }})
                </p>
              </div>
            </div>
            <div class="confirm-item">
              <div class="confirm-item__icon"><User :size="18" /></div>
              <div>
                <p class="confirm-item__label">Nome</p>
                <p class="confirm-item__value">{{ clientName }}</p>
              </div>
            </div>
            <div class="confirm-item">
              <div class="confirm-item__icon"><Phone :size="18" /></div>
              <div>
                <p class="confirm-item__label">WhatsApp</p>
                <p class="confirm-item__value">{{ clientPhone }}</p>
              </div>
            </div>
          </div>
        </AppCard>

        <div class="step-actions">
          <AppButton variant="secondary" @click="prevStep">
            <ArrowLeft :size="18" />
            Voltar
          </AppButton>
          <AppButton variant="primary" :loading="loading" @click="confirmBooking" size="lg">
            <CheckCircle :size="18" />
            Confirmar Agendamento
          </AppButton>
        </div>
      </div>
    </template>
  </div>
</template>

<style scoped>
.booking-page {
  animation: fadeIn var(--transition-base) ease;
}

/* Shop Info */
.shop-info {
  text-align: center;
  margin-bottom: var(--space-xl);
  padding-bottom: var(--space-xl);
  border-bottom: 1px solid var(--color-border);
}

.shop-info__icon {
  width: 56px;
  height: 56px;
  border-radius: var(--radius-lg);
  background: linear-gradient(135deg, var(--color-primary), var(--color-primary-dark));
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto var(--space-md);
  color: var(--color-text-inverse);
}

.shop-info__name {
  font-size: var(--font-size-2xl);
  font-weight: 700;
  margin-bottom: 4px;
}

.shop-info__address {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 4px;
  color: var(--color-text-secondary);
  font-size: var(--font-size-sm);
}

/* Progress Bar */
.progress-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: var(--space-xl);
  position: relative;
  padding: 0 var(--space-sm);
}

.progress-bar__line {
  position: absolute;
  top: 14px;
  left: 40px;
  right: 40px;
  height: 2px;
  background: var(--color-border);
  z-index: 0;
}

.progress-bar__fill {
  height: 100%;
  background: var(--color-primary);
  transition: width var(--transition-base);
  border-radius: 2px;
}

.progress-step {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  z-index: 1;
}

.progress-step__dot {
  width: 28px;
  height: 28px;
  border-radius: 50%;
  background: var(--color-bg-tertiary);
  border: 2px solid var(--color-border);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: var(--font-size-xs);
  font-weight: 700;
  color: var(--color-text-tertiary);
  transition: all var(--transition-fast);
}

.progress-step--active .progress-step__dot {
  background: var(--color-primary);
  border-color: var(--color-primary);
  color: var(--color-text-inverse);
}

.progress-step--done .progress-step__dot {
  background: var(--color-success);
  border-color: var(--color-success);
  color: #fff;
}

.progress-step__label {
  font-size: var(--font-size-xs);
  color: var(--color-text-tertiary);
  font-weight: 500;
}

.progress-step--active .progress-step__label {
  color: var(--color-primary);
}

.progress-step--done .progress-step__label {
  color: var(--color-text-secondary);
}

/* Step Content */
.step-title {
  font-size: var(--font-size-xl);
  font-weight: 700;
  margin-bottom: var(--space-sm);
}

.step-description {
  color: var(--color-text-secondary);
  font-size: var(--font-size-sm);
  margin-bottom: var(--space-xl);
}

/* Service List */
.service-list {
  display: flex;
  flex-direction: column;
  gap: var(--space-sm);
}

.service-option {
  display: flex;
  align-items: center;
  gap: var(--space-md);
  padding: var(--space-md) var(--space-lg);
  background: var(--color-bg-card);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  cursor: pointer;
  transition: all var(--transition-fast);
  text-align: left;
  width: 100%;
}

.service-option:hover {
  border-color: var(--color-border-light);
  background: var(--color-bg-hover);
}

.service-option--selected {
  border-color: var(--color-primary);
  background: rgba(212, 168, 67, 0.06);
}

.service-option__icon {
  width: 42px;
  height: 42px;
  border-radius: var(--radius-md);
  background: rgba(212, 168, 67, 0.1);
  color: var(--color-primary);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.service-option__info {
  flex: 1;
  min-width: 0;
}

.service-option__name {
  font-size: var(--font-size-base);
  font-weight: 600;
  color: var(--color-text-primary);
}

.service-option__desc {
  font-size: var(--font-size-xs);
  color: var(--color-text-secondary);
  margin-top: 2px;
}

.service-option__meta {
  text-align: right;
  flex-shrink: 0;
}

.service-option__price {
  display: block;
  font-size: var(--font-size-base);
  font-weight: 700;
  color: var(--color-success);
}

.service-option__duration {
  font-size: var(--font-size-xs);
  color: var(--color-text-tertiary);
}

/* Selected Service Summary */
.selected-service-summary {
  display: flex;
  align-items: center;
  gap: var(--space-sm);
  padding: var(--space-sm) var(--space-md);
  background: rgba(212, 168, 67, 0.08);
  border: 1px solid rgba(212, 168, 67, 0.2);
  border-radius: var(--radius-md);
  margin-bottom: var(--space-xl);
  font-size: var(--font-size-sm);
  color: var(--color-primary);
  font-weight: 500;
}

.divider {
  color: var(--color-text-tertiary);
}

.change-btn {
  margin-left: auto;
  background: none;
  font-size: var(--font-size-xs);
  color: var(--color-text-secondary);
  text-decoration: underline;
  cursor: pointer;
}

/* Date Picker */
.subsection-title {
  display: flex;
  align-items: center;
  gap: var(--space-sm);
  font-size: var(--font-size-base);
  font-weight: 600;
  color: var(--color-text-primary);
  margin-bottom: var(--space-md);
}

.date-scroll {
  display: flex;
  gap: var(--space-sm);
  overflow-x: auto;
  padding-bottom: var(--space-sm);
  margin-bottom: var(--space-xl);
}

.date-card {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2px;
  padding: var(--space-sm) var(--space-md);
  min-width: 64px;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  background: var(--color-bg-card);
  cursor: pointer;
  transition: all var(--transition-fast);
}

.date-card:hover {
  border-color: var(--color-primary);
}

.date-card--selected {
  background: var(--color-primary);
  border-color: var(--color-primary);
  color: var(--color-text-inverse);
}

.date-card--today {
  border-color: var(--color-primary);
}

.date-card__day-name {
  font-size: var(--font-size-xs);
  text-transform: capitalize;
  color: inherit;
  opacity: 0.7;
}

.date-card__day-number {
  font-size: var(--font-size-xl);
  font-weight: 700;
  color: inherit;
  line-height: 1;
}

.date-card__month {
  font-size: var(--font-size-xs);
  text-transform: capitalize;
  color: inherit;
  opacity: 0.7;
}

/* Time Grid */
.time-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(72px, 1fr));
  gap: var(--space-sm);
}

.time-slot {
  padding: var(--space-sm);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  background: var(--color-bg-card);
  color: var(--color-text-secondary);
  font-size: var(--font-size-sm);
  font-weight: 500;
  text-align: center;
  cursor: pointer;
  transition: all var(--transition-fast);
}

.time-slot:hover:not(.time-slot--unavailable) {
  border-color: var(--color-primary);
  color: var(--color-primary);
}

.time-slot--selected {
  background: var(--color-primary) !important;
  border-color: var(--color-primary) !important;
  color: var(--color-text-inverse) !important;
}

.time-slot--unavailable {
  opacity: 0.3;
  cursor: not-allowed;
  text-decoration: line-through;
}

/* Client Form */
.client-form {
  display: flex;
  flex-direction: column;
  gap: var(--space-lg);
  margin-bottom: var(--space-lg);
}

/* Confirm Summary */
.confirm-summary {
  display: flex;
  flex-direction: column;
}

.confirm-item {
  display: flex;
  align-items: center;
  gap: var(--space-md);
  padding: var(--space-md) 0;
  border-bottom: 1px solid var(--color-border);
}

.confirm-item:last-child {
  border-bottom: none;
}

.confirm-item__icon {
  width: 36px;
  height: 36px;
  border-radius: var(--radius-md);
  background: var(--color-bg-tertiary);
  color: var(--color-primary);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.confirm-item__label {
  font-size: var(--font-size-xs);
  color: var(--color-text-tertiary);
}

.confirm-item__value {
  font-size: var(--font-size-sm);
  font-weight: 600;
  color: var(--color-text-primary);
}

.confirm-item__price {
  margin-left: auto;
  font-size: var(--font-size-lg);
  font-weight: 700;
  color: var(--color-success);
}

/* Step Actions */
.step-actions {
  display: flex;
  justify-content: space-between;
  gap: var(--space-md);
  margin-top: var(--space-xl);
  padding-top: var(--space-lg);
  border-top: 1px solid var(--color-border);
}

/* Success State */
.booking-success {
  text-align: center;
  padding: var(--space-xl) 0;
  animation: slideUp var(--transition-base) ease;
}

.booking-success__icon {
  color: var(--color-success);
  margin-bottom: var(--space-lg);
}

.booking-success__title {
  font-size: var(--font-size-2xl);
  font-weight: 700;
  margin-bottom: var(--space-sm);
}

.booking-success__text {
  color: var(--color-text-secondary);
  margin-bottom: var(--space-xl);
}

.booking-success__details {
  display: flex;
  flex-direction: column;
  gap: var(--space-md);
  background: var(--color-bg-card);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  padding: var(--space-lg);
  margin-bottom: var(--space-xl);
  text-align: left;
}

.detail-row {
  display: flex;
  align-items: center;
  gap: var(--space-sm);
  color: var(--color-text-primary);
  font-size: var(--font-size-sm);
  font-weight: 500;
}

.detail-row svg {
  color: var(--color-primary);
  flex-shrink: 0;
}

.booking-success__btn {
  margin: 0 auto;
}
</style>
