import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import type { User, LoginPayload, RegisterPayload } from '@/types'
import { authService } from '@/services/auth.service'

export const useAuthStore = defineStore('auth', () => {
  const router = useRouter()

  const user = ref<User | null>(null)
  const token = ref<string | null>(localStorage.getItem('token'))
  const loading = ref(false)
  const error = ref<string | null>(null)

  const isAuthenticated = computed(() => !!token.value)
  const userName = computed(() => user.value?.name ?? '')
  const userAvatar = computed(() => user.value?.avatarUrl ?? '')
  const barbershopId = computed(() => user.value?.barbershopId ?? '')

  function setAuth(newToken: string, newUser: User) {
    token.value = newToken
    user.value = newUser
    localStorage.setItem('token', newToken)
  }

  function clearAuth() {
    token.value = null
    user.value = null
    localStorage.removeItem('token')
  }

  async function login(payload: LoginPayload) {
    loading.value = true
    error.value = null
    try {
      const response = await authService.login(payload)
      setAuth(response.token, response.user)
      router.push('/admin')
    } catch (err: any) {
      error.value = err.response?.data?.message || 'Erro ao fazer login'
      throw err
    } finally {
      loading.value = false
    }
  }

  async function register(payload: RegisterPayload) {
    loading.value = true
    error.value = null
    try {
      const response = await authService.register(payload)
      setAuth(response.token, response.user)
      router.push('/admin')
    } catch (err: any) {
      error.value = err.response?.data?.message || 'Erro ao criar conta'
      throw err
    } finally {
      loading.value = false
    }
  }

  async function fetchUser() {
    if (!token.value) return
    try {
      user.value = await authService.me()
    } catch {
      clearAuth()
    }
  }

  async function updateProfile(data: Partial<User>) {
    loading.value = true
    try {
      user.value = await authService.updateProfile(data)
    } catch (err: any) {
      error.value = err.response?.data?.message || 'Erro ao atualizar perfil'
      throw err
    } finally {
      loading.value = false
    }
  }

  function logout() {
    clearAuth()
    router.push('/login')
  }

  return {
    user,
    token,
    loading,
    error,
    isAuthenticated,
    userName,
    userAvatar,
    barbershopId,
    login,
    register,
    fetchUser,
    updateProfile,
    logout,
  }
})
