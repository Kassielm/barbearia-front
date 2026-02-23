<script setup lang="ts">
import { reactive, ref } from 'vue'
import { useAuthStore } from '@/stores/auth'
import { useToastStore } from '@/stores/toast'
import { Mail, Lock, User, Phone, Scissors } from 'lucide-vue-next'
import AppInput from '@/components/ui/AppInput.vue'
import AppButton from '@/components/ui/AppButton.vue'

const authStore = useAuthStore()
const toastStore = useToastStore()

const form = reactive({
  name: '',
  email: '',
  phone: '',
  password: '',
  passwordConfirmation: '',
})

const errors = reactive({
  name: '',
  email: '',
  phone: '',
  password: '',
  passwordConfirmation: '',
})

const loading = ref(false)

function validate(): boolean {
  let valid = true
  Object.keys(errors).forEach((key) => {
    ;(errors as any)[key] = ''
  })

  if (!form.name || form.name.length < 2) {
    errors.name = 'Nome é obrigatório (mín. 2 caracteres)'
    valid = false
  }

  if (!form.email) {
    errors.email = 'E-mail é obrigatório'
    valid = false
  } else if (!/\S+@\S+\.\S+/.test(form.email)) {
    errors.email = 'E-mail inválido'
    valid = false
  }

  if (!form.phone) {
    errors.phone = 'Telefone é obrigatório'
    valid = false
  }

  if (!form.password) {
    errors.password = 'Senha é obrigatória'
    valid = false
  } else if (form.password.length < 6) {
    errors.password = 'Mínimo 6 caracteres'
    valid = false
  }

  if (form.password !== form.passwordConfirmation) {
    errors.passwordConfirmation = 'As senhas não coincidem'
    valid = false
  }

  return valid
}

async function handleSubmit() {
  if (!validate()) return

  loading.value = true
  try {
    await authStore.register(form)
    toastStore.success('Conta criada com sucesso!', 'Bem-vindo ao BarberPro')
  } catch (err: any) {
    toastStore.error('Erro ao criar conta', err.response?.data?.message || 'Tente novamente')
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <div class="register-page">
    <div class="register-card">
      <!-- Header -->
      <div class="register-card__header">
        <div class="register-card__logo">
          <Scissors :size="32" />
        </div>
        <h1 class="register-card__title">Criar Conta</h1>
        <p class="register-card__subtitle">Cadastre-se e comece a gerenciar sua barbearia</p>
      </div>

      <!-- Form -->
      <form class="register-card__form" @submit.prevent="handleSubmit">
        <AppInput
          v-model="form.name"
          label="Nome completo"
          placeholder="Seu nome"
          :icon="User"
          :error="errors.name"
          required
        />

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
          v-model="form.phone"
          label="WhatsApp"
          placeholder="(11) 99999-9999"
          :icon="Phone"
          :error="errors.phone"
          required
        />

        <AppInput
          v-model="form.password"
          label="Senha"
          type="password"
          placeholder="Mínimo 6 caracteres"
          :icon="Lock"
          :error="errors.password"
          required
        />

        <AppInput
          v-model="form.passwordConfirmation"
          label="Confirmar senha"
          type="password"
          placeholder="Repita a senha"
          :icon="Lock"
          :error="errors.passwordConfirmation"
          required
        />

        <AppButton type="submit" variant="primary" block :loading="loading" size="lg">
          Criar conta
        </AppButton>
      </form>

      <!-- Footer -->
      <div class="register-card__footer">
        <p>
          Já tem uma conta?
          <RouterLink to="/login" class="register-card__link">Fazer login</RouterLink>
        </p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.register-page {
  animation: fadeIn var(--transition-base) ease;
}

.register-card {
  background: var(--color-bg-card);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-xl);
  padding: var(--space-2xl);
  box-shadow: var(--shadow-lg);
}

.register-card__header {
  text-align: center;
  margin-bottom: var(--space-xl);
}

.register-card__logo {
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

.register-card__title {
  font-size: var(--font-size-2xl);
  font-weight: 700;
  background: linear-gradient(135deg, var(--color-primary), var(--color-primary-light));
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  margin-bottom: var(--space-xs);
}

.register-card__subtitle {
  color: var(--color-text-secondary);
  font-size: var(--font-size-sm);
}

.register-card__form {
  display: flex;
  flex-direction: column;
  gap: var(--space-md);
}

.register-card__footer {
  text-align: center;
  margin-top: var(--space-xl);
  color: var(--color-text-secondary);
  font-size: var(--font-size-sm);
}

.register-card__link {
  color: var(--color-primary);
  font-weight: 600;
}

.register-card__link:hover {
  color: var(--color-primary-light);
  text-decoration: underline;
}
</style>
