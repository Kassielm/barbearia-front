<script setup lang="ts">
import { computed } from 'vue'
import { Loader2 } from 'lucide-vue-next'

interface Props {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger'
  size?: 'sm' | 'md' | 'lg'
  loading?: boolean
  disabled?: boolean
  block?: boolean
  type?: 'button' | 'submit' | 'reset'
}

const props = withDefaults(defineProps<Props>(), {
  variant: 'primary',
  size: 'md',
  loading: false,
  disabled: false,
  block: false,
  type: 'button',
})

const classes = computed(() => [
  'btn',
  `btn--${props.variant}`,
  `btn--${props.size}`,
  {
    'btn--block': props.block,
    'btn--loading': props.loading,
    'btn--disabled': props.disabled || props.loading,
  },
])
</script>

<template>
  <button :class="classes" :type="type" :disabled="disabled || loading">
    <Loader2 v-if="loading" class="btn__spinner" :size="16" />
    <slot v-else />
  </button>
</template>

<style scoped>
.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--space-sm);
  font-weight: 600;
  border-radius: var(--radius-md);
  transition: all var(--transition-fast);
  white-space: nowrap;
  cursor: pointer;
  border: 1px solid transparent;
  letter-spacing: 0.01em;
}

.btn--sm {
  padding: 0.4rem 0.85rem;
  font-size: var(--font-size-sm);
}

.btn--md {
  padding: 0.6rem 1.25rem;
  font-size: var(--font-size-base);
}

.btn--lg {
  padding: 0.8rem 1.75rem;
  font-size: var(--font-size-lg);
}

.btn--block {
  width: 100%;
}

/* Variants */
.btn--primary {
  background: var(--color-primary);
  color: var(--color-text-inverse);
}
.btn--primary:hover:not(.btn--disabled) {
  background: var(--color-primary-light);
  box-shadow: var(--shadow-glow);
}

.btn--secondary {
  background: var(--color-bg-tertiary);
  color: var(--color-text-primary);
}
.btn--secondary:hover:not(.btn--disabled) {
  background: var(--color-bg-hover);
}

.btn--outline {
  background: transparent;
  color: var(--color-primary);
  border-color: var(--color-primary);
}
.btn--outline:hover:not(.btn--disabled) {
  background: rgba(212, 168, 67, 0.1);
}

.btn--ghost {
  background: transparent;
  color: var(--color-text-secondary);
}
.btn--ghost:hover:not(.btn--disabled) {
  background: var(--color-bg-tertiary);
  color: var(--color-text-primary);
}

.btn--danger {
  background: var(--color-error);
  color: #fff;
}
.btn--danger:hover:not(.btn--disabled) {
  background: #dc2626;
}

.btn--disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.btn__spinner {
  animation: spin 1s linear infinite;
}
</style>
