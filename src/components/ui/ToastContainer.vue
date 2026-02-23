<script setup lang="ts">
import { useToastStore } from '@/stores/toast'
import { X, CheckCircle, AlertCircle, AlertTriangle, Info } from 'lucide-vue-next'

const toastStore = useToastStore()

const icons = {
  success: CheckCircle,
  error: AlertCircle,
  warning: AlertTriangle,
  info: Info,
}
</script>

<template>
  <Teleport to="body">
    <div class="toast-container">
      <TransitionGroup name="toast">
        <div
          v-for="toast in toastStore.toasts"
          :key="toast.id"
          class="toast"
          :class="`toast--${toast.type}`"
        >
          <component :is="icons[toast.type]" :size="20" class="toast__icon" />
          <div class="toast__content">
            <p class="toast__title">{{ toast.title }}</p>
            <p v-if="toast.message" class="toast__message">{{ toast.message }}</p>
          </div>
          <button class="toast__close" @click="toastStore.removeToast(toast.id)">
            <X :size="16" />
          </button>
        </div>
      </TransitionGroup>
    </div>
  </Teleport>
</template>

<style scoped>
.toast-container {
  position: fixed;
  top: var(--space-lg);
  right: var(--space-lg);
  z-index: 2000;
  display: flex;
  flex-direction: column;
  gap: var(--space-sm);
  max-width: 380px;
}

.toast {
  display: flex;
  align-items: flex-start;
  gap: var(--space-sm);
  padding: var(--space-md) var(--space-lg);
  border-radius: var(--radius-md);
  border: 1px solid var(--color-border);
  background: var(--color-bg-card);
  box-shadow: var(--shadow-lg);
}

.toast--success {
  border-left: 3px solid var(--color-success);
}
.toast--success .toast__icon {
  color: var(--color-success);
}

.toast--error {
  border-left: 3px solid var(--color-error);
}
.toast--error .toast__icon {
  color: var(--color-error);
}

.toast--warning {
  border-left: 3px solid var(--color-warning);
}
.toast--warning .toast__icon {
  color: var(--color-warning);
}

.toast--info {
  border-left: 3px solid var(--color-info);
}
.toast--info .toast__icon {
  color: var(--color-info);
}

.toast__content {
  flex: 1;
}

.toast__title {
  font-size: var(--font-size-sm);
  font-weight: 600;
  color: var(--color-text-primary);
}

.toast__message {
  font-size: var(--font-size-xs);
  color: var(--color-text-secondary);
  margin-top: 2px;
}

.toast__close {
  background: none;
  color: var(--color-text-tertiary);
  display: flex;
  padding: 2px;
  border-radius: var(--radius-sm);
  flex-shrink: 0;
}

.toast__close:hover {
  color: var(--color-text-primary);
}

/* Transitions */
.toast-enter-active {
  transition: all var(--transition-base);
}
.toast-leave-active {
  transition: all var(--transition-fast);
}
.toast-enter-from {
  opacity: 0;
  transform: translateX(100%);
}
.toast-leave-to {
  opacity: 0;
  transform: translateX(100%);
}
</style>
