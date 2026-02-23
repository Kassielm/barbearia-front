<script setup lang="ts">
import { reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { useToastStore } from '@/stores/toast'
import { Mail, Lock, Scissors } from 'lucide-vue-next'
import AppInput from '@/components/ui/AppInput.vue'
import AppButton from '@/components/ui/AppButton.vue'

const router = useRouter()
const authStore = useAuthStore()
const toastStore = useToastStore()

const form = reactive({
  email: '',
  password: '',
})

const errors = reactive({
  email: '',
  password: '',
})

const loading = ref(false)

function validate(): boolean {
  let valid = true
  errors.email = ''
  errors.password = ''

  if (!form.email) {
    errors.email = 'E-mail é obrigatório'
    valid = false
  } else if (!/\S+@\S+\.\S+/.test(form.email)) {
    errors.email = 'E-mail inválido'
    valid = false
  }

  if (!form.password) {
    errors.password = 'Senha é obrigatória'
    valid = false
  } else if (form.password.length < 6) {
    errors.password = 'Mínimo 6 caracteres'
    valid = false
  }

  return valid
}

async function handleSubmit() {
  if (!validate()) return

  loading.value = true
  try {
    await authStore.login({
      email: form.email,
      password: form.password,
    })
    toastStore.success('Bem-vindo de volta!')
  } catch (err: any) {
    toastStore.error('Falha no login', err.response?.data?.message || 'Verifique suas credenciais')
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <div class="login-page">
    <div class="login-card">
      <!-- Header -->
      <div class="login-card__header">
        <div class="login-card__logo">
          <Scissors :size="32" />
        </div>
        <h1 class="login-card__title">BarberPro</h1>
        <p class="login-card__subtitle">Faça login para gerenciar sua barbearia</p>
      </div>

      <!-- Form -->
      <form class="login-card__form" @submit.prevent="handleSubmit">
        <AppInput
          v-model="form.email"
          label="E-mail"
          type="email"
          placeholder="seu@email.com"
          :icon="Mail"
          :error="errors.email"
          required
        />

        <AppInput
          v-model="form.password"
          label="Senha"
          type="password"
          placeholder="Sua senha"
          :icon="Lock"
          :error="errors.password"
          required
        />

        <AppButton type="submit" variant="primary" block :loading="loading" size="lg">
          Entrar
        </AppButton>
      </form>

      <!-- Footer -->
      <div class="login-card__footer">
        <p>
          Não tem uma conta?
          <RouterLink to="/register" class="login-card__link">Criar conta</RouterLink>
        </p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.login-page {
  animation: fadeIn var(--transition-base) ease;
}

.login-card {
  background: var(--color-bg-card);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-xl);
  padding: var(--space-2xl);
  box-shadow: var(--shadow-lg);
}

.login-card__header {
  text-align: center;
  margin-bottom: var(--space-xl);
}

.login-card__logo {
  width: 64px;
  height: 64px;
  border-radius: var(--radius-lg);
  background: linear-gradient(135deg, var(--color-primary), var(--color-primary-dark));
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto var(--space-md);
  color: var(--color-text-inverse);
}

.login-card__title {
  font-size: var(--font-size-2xl);
  font-weight: 700;
  background: linear-gradient(135deg, var(--color-primary), var(--color-primary-light));
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  margin-bottom: var(--space-xs);
}

.login-card__subtitle {
  color: var(--color-text-secondary);
  font-size: var(--font-size-sm);
}

.login-card__form {
  display: flex;
  flex-direction: column;
  gap: var(--space-lg);
}

.login-card__footer {
  text-align: center;
  margin-top: var(--space-xl);
  color: var(--color-text-secondary);
  font-size: var(--font-size-sm);
}

.login-card__link {
  color: var(--color-primary);
  font-weight: 600;
}

.login-card__link:hover {
  color: var(--color-primary-light);
  text-decoration: underline;
}
</style>
