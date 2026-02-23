<script setup lang="ts">
import { reactive, ref, computed } from 'vue'
import { useAuthStore } from '@/stores/auth'
import { useToastStore } from '@/stores/toast'
import AppCard from '@/components/ui/AppCard.vue'
import AppInput from '@/components/ui/AppInput.vue'
import AppButton from '@/components/ui/AppButton.vue'
import { User, Mail, Phone, Camera, Save, Clock, Copy, Check, Shield, Lock } from 'lucide-vue-next'

const authStore = useAuthStore()
const toastStore = useToastStore()

const loading = ref(false)
const passwordLoading = ref(false)
const linkCopied = ref(false)

const profileForm = reactive({
  name: authStore.user?.name || 'João Barbeiro',
  email: authStore.user?.email || 'joao@email.com',
  phone: authStore.user?.phone || '(11) 99999-9999',
})

const passwordForm = reactive({
  currentPassword: '',
  newPassword: '',
  confirmPassword: '',
})

const passwordErrors = reactive({
  currentPassword: '',
  newPassword: '',
  confirmPassword: '',
})

const shopSettings = reactive({
  shopName: 'Barbearia do João',
  openTime: '08:00',
  closeTime: '20:00',
  slotDuration: 30,
})

const workingDays = ref([1, 2, 3, 4, 5, 6]) // Seg a Sab

const dayNames = [
  { value: 0, label: 'Dom' },
  { value: 1, label: 'Seg' },
  { value: 2, label: 'Ter' },
  { value: 3, label: 'Qua' },
  { value: 4, label: 'Qui' },
  { value: 5, label: 'Sex' },
  { value: 6, label: 'Sáb' },
]

function toggleDay(day: number) {
  const idx = workingDays.value.indexOf(day)
  if (idx !== -1) {
    workingDays.value.splice(idx, 1)
  } else {
    workingDays.value.push(day)
    workingDays.value.sort()
  }
}

async function saveProfile() {
  loading.value = true
  try {
    await new Promise((resolve) => setTimeout(resolve, 800))
    toastStore.success('Perfil atualizado!', 'Suas informações foram salvas.')
  } catch {
    toastStore.error('Erro ao salvar')
  } finally {
    loading.value = false
  }
}

function validatePasswordForm(): boolean {
  let valid = true
  passwordErrors.currentPassword = ''
  passwordErrors.newPassword = ''
  passwordErrors.confirmPassword = ''

  if (!passwordForm.currentPassword) {
    passwordErrors.currentPassword = 'Senha atual é obrigatória'
    valid = false
  }
  if (!passwordForm.newPassword || passwordForm.newPassword.length < 6) {
    passwordErrors.newPassword = 'Nova senha (mín. 6 caracteres)'
    valid = false
  }
  if (passwordForm.newPassword !== passwordForm.confirmPassword) {
    passwordErrors.confirmPassword = 'As senhas não coincidem'
    valid = false
  }
  return valid
}

async function changePassword() {
  if (!validatePasswordForm()) return

  passwordLoading.value = true
  try {
    await new Promise((resolve) => setTimeout(resolve, 800))
    toastStore.success('Senha alterada!', 'Sua senha foi atualizada com sucesso.')
    passwordForm.currentPassword = ''
    passwordForm.newPassword = ''
    passwordForm.confirmPassword = ''
  } catch {
    toastStore.error('Erro ao alterar senha')
  } finally {
    passwordLoading.value = false
  }
}

async function copyBookingLink() {
  const barbershopId = authStore.barbershopId || 'minha-barbearia'
  const link = `${window.location.origin}/b/${barbershopId}`
  try {
    await navigator.clipboard.writeText(link)
    linkCopied.value = true
    toastStore.success('Link copiado!', link)
    setTimeout(() => (linkCopied.value = false), 2000)
  } catch {
    toastStore.error('Erro ao copiar')
  }
}

function handleAvatarUpload(event: Event) {
  const target = event.target as HTMLInputElement
  const file = target.files?.[0]
  if (file) {
    toastStore.info('Foto selecionada', 'A foto será enviada ao salvar.')
  }
}

const bookingLink = computed(() => {
  const barbershopId = authStore.barbershopId || 'minha-barbearia'
  return `${window.location.origin}/b/${barbershopId}`
})
</script>

<template>
  <div class="settings-page">
    <div class="page-header">
      <div>
        <h1 class="page-title">Configurações</h1>
        <p class="page-subtitle">Gerencie seu perfil e preferências</p>
      </div>
    </div>

    <div class="settings-grid">
      <!-- Profile Section -->
      <AppCard title="Informações Pessoais" subtitle="Seus dados de perfil">
        <form class="settings-form" @submit.prevent="saveProfile">
          <!-- Avatar -->
          <div class="avatar-section">
            <div class="avatar-preview">
              <img v-if="authStore.userAvatar" :src="authStore.userAvatar" alt="Avatar" />
              <span v-else class="avatar-preview__initial">
                {{ profileForm.name.charAt(0).toUpperCase() }}
              </span>
              <label class="avatar-preview__upload">
                <Camera :size="16" />
                <input type="file" accept="image/*" class="sr-only" @change="handleAvatarUpload" />
              </label>
            </div>
            <div class="avatar-info">
              <p class="avatar-info__name">{{ profileForm.name }}</p>
              <p class="avatar-info__role">Barbeiro / Administrador</p>
            </div>
          </div>

          <AppInput v-model="profileForm.name" label="Nome completo" :icon="User" />
          <AppInput v-model="profileForm.email" label="E-mail" type="email" :icon="Mail" />
          <AppInput v-model="profileForm.phone" label="WhatsApp" :icon="Phone" />

          <div class="form-footer">
            <AppButton variant="primary" type="submit" :loading="loading">
              <Save :size="18" />
              Salvar Alterações
            </AppButton>
          </div>
        </form>
      </AppCard>

      <!-- Shop Settings -->
      <AppCard title="Configurações da Barbearia" subtitle="Horários de funcionamento">
        <form class="settings-form" @submit.prevent="saveProfile">
          <AppInput v-model="shopSettings.shopName" label="Nome da barbearia" />

          <div class="form-row">
            <AppInput v-model="shopSettings.openTime" label="Abertura" type="time" />
            <AppInput v-model="shopSettings.closeTime" label="Fechamento" type="time" />
          </div>

          <AppInput
            v-model.number="shopSettings.slotDuration"
            label="Duração do slot (minutos)"
            type="number"
          />

          <!-- Working Days -->
          <div class="working-days">
            <label class="working-days__label">Dias de funcionamento</label>
            <div class="working-days__grid">
              <button
                v-for="day in dayNames"
                :key="day.value"
                type="button"
                class="day-toggle"
                :class="{ 'day-toggle--active': workingDays.includes(day.value) }"
                @click="toggleDay(day.value)"
              >
                {{ day.label }}
              </button>
            </div>
          </div>

          <div class="form-footer">
            <AppButton variant="primary" type="submit" :loading="loading">
              <Save :size="18" />
              Salvar
            </AppButton>
          </div>
        </form>
      </AppCard>

      <!-- Booking Link -->
      <AppCard title="Link de Agendamento" subtitle="Compartilhe com seus clientes">
        <div class="booking-link-section">
          <p class="booking-link-text">Envie este link para seus clientes agendarem online:</p>
          <div class="booking-link-box">
            <span class="booking-link-url">{{ bookingLink }}</span>
            <AppButton variant="outline" size="sm" @click="copyBookingLink">
              <component :is="linkCopied ? Check : Copy" :size="16" />
              {{ linkCopied ? 'Copiado!' : 'Copiar' }}
            </AppButton>
          </div>
        </div>
      </AppCard>

      <!-- Change Password -->
      <AppCard title="Alterar Senha" subtitle="Segurança da sua conta">
        <template #header>
          <Shield :size="20" class="text-muted" />
        </template>
        <form class="settings-form" @submit.prevent="changePassword">
          <AppInput
            v-model="passwordForm.currentPassword"
            label="Senha atual"
            type="password"
            :icon="Lock"
            :error="passwordErrors.currentPassword"
          />
          <AppInput
            v-model="passwordForm.newPassword"
            label="Nova senha"
            type="password"
            :icon="Lock"
            :error="passwordErrors.newPassword"
          />
          <AppInput
            v-model="passwordForm.confirmPassword"
            label="Confirmar nova senha"
            type="password"
            :icon="Lock"
            :error="passwordErrors.confirmPassword"
          />
          <div class="form-footer">
            <AppButton variant="primary" type="submit" :loading="passwordLoading">
              <Lock :size="18" />
              Alterar Senha
            </AppButton>
          </div>
        </form>
      </AppCard>
    </div>
  </div>
</template>

<style scoped>
.settings-page {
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

.settings-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));
  gap: var(--space-lg);
}

.settings-form {
  display: flex;
  flex-direction: column;
  gap: var(--space-lg);
}

.form-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: var(--space-md);
}

.form-footer {
  display: flex;
  justify-content: flex-end;
  padding-top: var(--space-md);
}

/* Avatar */
.avatar-section {
  display: flex;
  align-items: center;
  gap: var(--space-lg);
  padding-bottom: var(--space-lg);
  border-bottom: 1px solid var(--color-border);
}

.avatar-preview {
  width: 72px;
  height: 72px;
  border-radius: var(--radius-full);
  background: var(--color-primary);
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  overflow: visible;
  flex-shrink: 0;
}

.avatar-preview img {
  width: 100%;
  height: 100%;
  border-radius: var(--radius-full);
  object-fit: cover;
}

.avatar-preview__initial {
  font-size: var(--font-size-2xl);
  font-weight: 700;
  color: var(--color-text-inverse);
}

.avatar-preview__upload {
  position: absolute;
  bottom: -2px;
  right: -2px;
  width: 28px;
  height: 28px;
  border-radius: 50%;
  background: var(--color-bg-card);
  border: 2px solid var(--color-border);
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  color: var(--color-text-secondary);
  transition: all var(--transition-fast);
}

.avatar-preview__upload:hover {
  background: var(--color-bg-hover);
  color: var(--color-primary);
}

.avatar-info__name {
  font-size: var(--font-size-lg);
  font-weight: 600;
}

.avatar-info__role {
  font-size: var(--font-size-sm);
  color: var(--color-text-secondary);
}

/* Working Days */
.working-days__label {
  font-size: var(--font-size-sm);
  font-weight: 500;
  color: var(--color-text-secondary);
  display: block;
  margin-bottom: var(--space-sm);
}

.working-days__grid {
  display: flex;
  gap: var(--space-sm);
  flex-wrap: wrap;
}

.day-toggle {
  padding: var(--space-sm) var(--space-md);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  background: var(--color-bg-secondary);
  color: var(--color-text-secondary);
  font-size: var(--font-size-sm);
  font-weight: 500;
  transition: all var(--transition-fast);
  cursor: pointer;
}

.day-toggle:hover {
  border-color: var(--color-primary);
  color: var(--color-primary);
}

.day-toggle--active {
  background: var(--color-primary);
  border-color: var(--color-primary);
  color: var(--color-text-inverse);
}

/* Booking Link */
.booking-link-text {
  font-size: var(--font-size-sm);
  color: var(--color-text-secondary);
  margin-bottom: var(--space-md);
}

.booking-link-box {
  display: flex;
  align-items: center;
  gap: var(--space-md);
  background: var(--color-bg-secondary);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  padding: var(--space-md);
}

.booking-link-url {
  flex: 1;
  font-size: var(--font-size-sm);
  color: var(--color-primary);
  font-weight: 500;
  word-break: break-all;
}

.text-muted {
  color: var(--color-text-tertiary);
}

@media (max-width: 768px) {
  .settings-grid {
    grid-template-columns: 1fr;
  }

  .form-row {
    grid-template-columns: 1fr;
  }
}
</style>
