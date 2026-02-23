<script setup lang="ts">
import { ref, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import {
  LayoutDashboard,
  Calendar,
  History,
  Scissors,
  CalendarPlus,
  Settings,
  LogOut,
  Menu,
  X,
  ChevronLeft,
  // User,
  Copy,
  Check,
} from 'lucide-vue-next'
import { useToastStore } from '@/stores/toast'

const route = useRoute()
const router = useRouter()
const authStore = useAuthStore()
const toastStore = useToastStore()

const sidebarCollapsed = ref(false)
const mobileOpen = ref(false)
const linkCopied = ref(false)

const menuItems = [
  { label: 'Dashboard', icon: LayoutDashboard, route: '/admin' },
  { label: 'Agendamentos', icon: Calendar, route: '/admin/appointments' },
  { label: 'Histórico', icon: History, route: '/admin/history' },
  { label: 'Serviços & Preços', icon: Scissors, route: '/admin/services' },
  { label: 'Agendar Manual', icon: CalendarPlus, route: '/admin/manual-booking' },
  { label: 'Configurações', icon: Settings, route: '/admin/settings' },
]

function isActive(path: string) {
  if (path === '/admin') return route.path === '/admin'
  return route.path.startsWith(path)
}

function navigate(path: string) {
  router.push(path)
  mobileOpen.value = false
}

function toggleSidebar() {
  sidebarCollapsed.value = !sidebarCollapsed.value
}

async function copyBookingLink() {
  const barbershopId = authStore.barbershopId || 'minha-barbearia'
  const link = `${window.location.origin}/b/${barbershopId}`
  try {
    await navigator.clipboard.writeText(link)
    linkCopied.value = true
    toastStore.success('Link copiado!', 'Envie para seus clientes agendarem.')
    setTimeout(() => (linkCopied.value = false), 2000)
  } catch {
    toastStore.error('Erro ao copiar link')
  }
}

function handleLogout() {
  authStore.logout()
}

const userInitial = computed(() => {
  return authStore.userName?.charAt(0).toUpperCase() || 'B'
})
</script>

<template>
  <div class="admin-layout" :class="{ 'admin-layout--collapsed': sidebarCollapsed }">
    <!-- Mobile Header -->
    <header class="mobile-header">
      <button class="mobile-header__toggle" @click="mobileOpen = true">
        <Menu :size="24" />
      </button>
      <span class="mobile-header__logo">✂️ BarberPro</span>
      <div class="mobile-header__avatar">{{ userInitial }}</div>
    </header>

    <!-- Backdrop mobile -->
    <Transition name="fade">
      <div v-if="mobileOpen" class="sidebar-backdrop" @click="mobileOpen = false" />
    </Transition>

    <!-- Sidebar -->
    <aside class="sidebar" :class="{ 'sidebar--open': mobileOpen }">
      <div class="sidebar__header">
        <div class="sidebar__logo" v-show="!sidebarCollapsed">
          <span class="sidebar__logo-icon">✂️</span>
          <span class="sidebar__logo-text">BarberPro</span>
        </div>
        <button class="sidebar__toggle" @click="toggleSidebar">
          <ChevronLeft :size="20" :class="{ 'rotate-180': sidebarCollapsed }" />
        </button>
        <button class="sidebar__close-mobile" @click="mobileOpen = false">
          <X :size="20" />
        </button>
      </div>

      <!-- Navigation -->
      <nav class="sidebar__nav">
        <button
          v-for="item in menuItems"
          :key="item.route"
          class="sidebar__item"
          :class="{ 'sidebar__item--active': isActive(item.route) }"
          @click="navigate(item.route)"
          :title="sidebarCollapsed ? item.label : ''"
        >
          <component :is="item.icon" :size="20" class="sidebar__item-icon" />
          <span v-show="!sidebarCollapsed" class="sidebar__item-label">{{ item.label }}</span>
        </button>
      </nav>

      <!-- Copy Link -->
      <div class="sidebar__section" v-show="!sidebarCollapsed">
        <button class="sidebar__copy-link" @click="copyBookingLink">
          <component :is="linkCopied ? Check : Copy" :size="16" />
          <span>{{ linkCopied ? 'Copiado!' : 'Copiar link de agendamento' }}</span>
        </button>
      </div>

      <!-- User Section -->
      <div class="sidebar__footer">
        <div class="sidebar__user" v-show="!sidebarCollapsed">
          <div class="sidebar__avatar">
            <img v-if="authStore.userAvatar" :src="authStore.userAvatar" alt="Avatar" />
            <span v-else>{{ userInitial }}</span>
          </div>
          <div class="sidebar__user-info">
            <p class="sidebar__user-name">{{ authStore.userName || 'Barbeiro' }}</p>
            <p class="sidebar__user-role">Administrador</p>
          </div>
        </div>
        <button
          class="sidebar__logout"
          @click="handleLogout"
          :title="sidebarCollapsed ? 'Sair' : ''"
        >
          <LogOut :size="20" />
          <span v-show="!sidebarCollapsed">Sair</span>
        </button>
      </div>
    </aside>

    <!-- Main Content -->
    <main class="main-content">
      <RouterView />
    </main>
  </div>
</template>

<style scoped>
.admin-layout {
  display: flex;
  min-height: 100vh;
}

/* ===== SIDEBAR ===== */
.sidebar {
  position: fixed;
  left: 0;
  top: 0;
  bottom: 0;
  width: var(--sidebar-width);
  background: var(--color-bg-secondary);
  border-right: 1px solid var(--color-border);
  display: flex;
  flex-direction: column;
  transition: width var(--transition-base);
  z-index: 100;
  overflow: hidden;
}

.admin-layout--collapsed .sidebar {
  width: var(--sidebar-collapsed);
}

.sidebar__header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: var(--space-lg);
  border-bottom: 1px solid var(--color-border);
  min-height: 65px;
}

.sidebar__logo {
  display: flex;
  align-items: center;
  gap: var(--space-sm);
}

.sidebar__logo-icon {
  font-size: 1.5rem;
}

.sidebar__logo-text {
  font-size: var(--font-size-xl);
  font-weight: 700;
  background: linear-gradient(135deg, var(--color-primary), var(--color-primary-light));
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.sidebar__toggle {
  background: none;
  color: var(--color-text-secondary);
  display: flex;
  padding: 6px;
  border-radius: var(--radius-sm);
  transition: all var(--transition-fast);
}

.sidebar__toggle:hover {
  background: var(--color-bg-tertiary);
  color: var(--color-text-primary);
}

.sidebar__close-mobile {
  display: none;
  background: none;
  color: var(--color-text-secondary);
  padding: 6px;
  border-radius: var(--radius-sm);
}

.rotate-180 {
  transform: rotate(180deg);
}

/* Navigation */
.sidebar__nav {
  flex: 1;
  padding: var(--space-md);
  display: flex;
  flex-direction: column;
  gap: 4px;
  overflow-y: auto;
}

.sidebar__item {
  display: flex;
  align-items: center;
  gap: var(--space-md);
  padding: 0.65rem 0.85rem;
  border-radius: var(--radius-md);
  color: var(--color-text-secondary);
  background: none;
  font-size: var(--font-size-sm);
  font-weight: 500;
  transition: all var(--transition-fast);
  white-space: nowrap;
  width: 100%;
  text-align: left;
}

.sidebar__item:hover {
  background: var(--color-bg-tertiary);
  color: var(--color-text-primary);
}

.sidebar__item--active {
  background: rgba(212, 168, 67, 0.12);
  color: var(--color-primary);
}

.sidebar__item--active .sidebar__item-icon {
  color: var(--color-primary);
}

.sidebar__item-icon {
  flex-shrink: 0;
}

/* Copy Link */
.sidebar__section {
  padding: 0 var(--space-md) var(--space-md);
}

.sidebar__copy-link {
  display: flex;
  align-items: center;
  gap: var(--space-sm);
  width: 100%;
  padding: 0.6rem 0.85rem;
  border-radius: var(--radius-md);
  background: rgba(212, 168, 67, 0.08);
  border: 1px dashed var(--color-primary);
  color: var(--color-primary);
  font-size: var(--font-size-sm);
  font-weight: 500;
  transition: all var(--transition-fast);
  cursor: pointer;
}

.sidebar__copy-link:hover {
  background: rgba(212, 168, 67, 0.15);
}

/* Footer */
.sidebar__footer {
  padding: var(--space-md);
  border-top: 1px solid var(--color-border);
  display: flex;
  flex-direction: column;
  gap: var(--space-sm);
}

.sidebar__user {
  display: flex;
  align-items: center;
  gap: var(--space-sm);
  padding: var(--space-sm);
}

.sidebar__avatar {
  width: 36px;
  height: 36px;
  border-radius: var(--radius-full);
  background: var(--color-primary);
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
  font-size: var(--font-size-sm);
  color: var(--color-text-inverse);
  overflow: hidden;
  flex-shrink: 0;
}

.sidebar__avatar img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.sidebar__user-info {
  overflow: hidden;
}

.sidebar__user-name {
  font-size: var(--font-size-sm);
  font-weight: 600;
  color: var(--color-text-primary);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.sidebar__user-role {
  font-size: var(--font-size-xs);
  color: var(--color-text-tertiary);
}

.sidebar__logout {
  display: flex;
  align-items: center;
  gap: var(--space-sm);
  padding: 0.5rem 0.85rem;
  border-radius: var(--radius-md);
  background: none;
  color: var(--color-text-secondary);
  font-size: var(--font-size-sm);
  font-weight: 500;
  width: 100%;
  transition: all var(--transition-fast);
}

.sidebar__logout:hover {
  background: var(--color-error-bg);
  color: var(--color-error);
}

/* ===== MAIN CONTENT ===== */
.main-content {
  flex: 1;
  margin-left: var(--sidebar-width);
  padding: var(--space-xl) var(--space-2xl);
  transition: margin-left var(--transition-base);
  min-height: 100vh;
  max-width: 100%;
  overflow-x: hidden;
}

.admin-layout--collapsed .main-content {
  margin-left: var(--sidebar-collapsed);
}

/* ===== MOBILE HEADER ===== */
.mobile-header {
  display: none;
}

.sidebar-backdrop {
  display: none;
}

/* ===== RESPONSIVE ===== */
@media (max-width: 768px) {
  .mobile-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    height: 56px;
    background: var(--color-bg-secondary);
    border-bottom: 1px solid var(--color-border);
    padding: 0 var(--space-lg);
    z-index: 90;
  }

  .mobile-header__toggle {
    background: none;
    color: var(--color-text-primary);
    display: flex;
    padding: 4px;
  }

  .mobile-header__logo {
    font-size: var(--font-size-lg);
    font-weight: 700;
    color: var(--color-primary);
  }

  .mobile-header__avatar {
    width: 32px;
    height: 32px;
    border-radius: var(--radius-full);
    background: var(--color-primary);
    display: flex;
    align-items: center;
    justify-content: center;
    font-weight: 700;
    font-size: var(--font-size-sm);
    color: var(--color-text-inverse);
  }

  .sidebar {
    transform: translateX(-100%);
    width: var(--sidebar-width) !important;
  }

  .sidebar--open {
    transform: translateX(0);
  }

  .sidebar__toggle {
    display: none;
  }

  .sidebar__close-mobile {
    display: flex;
  }

  .sidebar-backdrop {
    display: block;
    position: fixed;
    inset: 0;
    background: rgba(0, 0, 0, 0.5);
    z-index: 99;
  }

  .main-content {
    margin-left: 0 !important;
    padding: calc(56px + var(--space-lg)) var(--space-md) var(--space-lg);
  }
}

/* Fade transition */
.fade-enter-active,
.fade-leave-active {
  transition: opacity var(--transition-fast);
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
