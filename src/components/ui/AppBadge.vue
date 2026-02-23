<script setup lang="ts">
import { computed } from 'vue'

interface Props {
  type?: 'success' | 'error' | 'warning' | 'info' | 'neutral'
  size?: 'sm' | 'md'
  dot?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  type: 'neutral',
  size: 'md',
  dot: false,
})

const classes = computed(() => [
  'badge',
  `badge--${props.type}`,
  `badge--${props.size}`,
  { 'badge--dot': props.dot },
])
</script>

<template>
  <span :class="classes">
    <span v-if="dot" class="badge__dot"></span>
    <slot />
  </span>
</template>

<style scoped>
.badge {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  font-weight: 600;
  border-radius: var(--radius-full);
  white-space: nowrap;
}

.badge--sm {
  padding: 2px 8px;
  font-size: var(--font-size-xs);
}

.badge--md {
  padding: 3px 10px;
  font-size: var(--font-size-sm);
}

.badge--success {
  background: var(--color-success-bg);
  color: var(--color-success);
}
.badge--error {
  background: var(--color-error-bg);
  color: var(--color-error);
}
.badge--warning {
  background: var(--color-warning-bg);
  color: var(--color-warning);
}
.badge--info {
  background: var(--color-info-bg);
  color: var(--color-info);
}
.badge--neutral {
  background: var(--color-bg-tertiary);
  color: var(--color-text-secondary);
}

.badge__dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: currentColor;
}
</style>
