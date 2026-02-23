<script setup lang="ts">
interface Props {
  modelValue: string | number
  label?: string
  options: { value: string | number; label: string }[]
  placeholder?: string
  error?: string
  disabled?: boolean
  required?: boolean
}

defineProps<Props>()

const emit = defineEmits<{
  'update:modelValue': [value: string | number]
}>()

function onChange(event: Event) {
  const target = event.target as HTMLSelectElement
  emit('update:modelValue', target.value)
}
</script>

<template>
  <div class="select-group" :class="{ 'select-group--error': error }">
    <label v-if="label" class="select-group__label">
      {{ label }}
      <span v-if="required" class="select-group__required">*</span>
    </label>
    <select
      :value="modelValue"
      :disabled="disabled"
      :required="required"
      class="select-group__select"
      @change="onChange"
    >
      <option v-if="placeholder" value="" disabled>{{ placeholder }}</option>
      <option v-for="opt in options" :key="opt.value" :value="opt.value">
        {{ opt.label }}
      </option>
    </select>
    <span v-if="error" class="select-group__error">{{ error }}</span>
  </div>
</template>

<style scoped>
.select-group {
  display: flex;
  flex-direction: column;
  gap: var(--space-xs);
}

.select-group__label {
  font-size: var(--font-size-sm);
  font-weight: 500;
  color: var(--color-text-secondary);
}

.select-group__required {
  color: var(--color-error);
}

.select-group__select {
  width: 100%;
  padding: 0.65rem 0.9rem;
  background: var(--color-bg-input);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  color: var(--color-text-primary);
  font-size: var(--font-size-base);
  transition: all var(--transition-fast);
  outline: none;
  cursor: pointer;
  appearance: none;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%23a0a0a0' stroke-width='2'%3E%3Cpolyline points='6,9 12,15 18,9'/%3E%3C/svg%3E");
  background-repeat: no-repeat;
  background-position: right 12px center;
  padding-right: 2.5rem;
}

.select-group__select:focus {
  border-color: var(--color-primary);
  box-shadow: 0 0 0 3px rgba(212, 168, 67, 0.15);
}

.select-group--error .select-group__select {
  border-color: var(--color-error);
}

.select-group__error {
  font-size: var(--font-size-xs);
  color: var(--color-error);
}
</style>
