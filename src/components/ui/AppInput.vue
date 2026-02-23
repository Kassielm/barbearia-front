<script setup lang="ts">
import { computed, ref } from 'vue'
import { Eye, EyeOff } from 'lucide-vue-next'

interface Props {
  modelValue: string | number
  label?: string
  type?: string
  placeholder?: string
  error?: string
  disabled?: boolean
  required?: boolean
  icon?: any
}

const props = withDefaults(defineProps<Props>(), {
  type: 'text',
  placeholder: '',
  error: '',
  disabled: false,
  required: false,
})

const emit = defineEmits<{
  'update:modelValue': [value: string | number]
}>()

const showPassword = ref(false)

const inputType = computed(() => {
  if (props.type === 'password') {
    return showPassword.value ? 'text' : 'password'
  }
  return props.type
})

function onInput(event: Event) {
  const target = event.target as HTMLInputElement
  emit('update:modelValue', target.value)
}
</script>

<template>
  <div
    class="input-group"
    :class="{ 'input-group--error': error, 'input-group--disabled': disabled }"
  >
    <label v-if="label" class="input-group__label">
      {{ label }}
      <span v-if="required" class="input-group__required">*</span>
    </label>
    <div class="input-group__wrapper">
      <component v-if="icon" :is="icon" class="input-group__icon" :size="18" />
      <input
        :type="inputType"
        :value="modelValue"
        :placeholder="placeholder"
        :disabled="disabled"
        :required="required"
        class="input-group__input"
        :class="{ 'input-group__input--icon': icon }"
        @input="onInput"
      />
      <button
        v-if="type === 'password'"
        type="button"
        class="input-group__toggle"
        @click="showPassword = !showPassword"
        tabindex="-1"
      >
        <EyeOff v-if="showPassword" :size="18" />
        <Eye v-else :size="18" />
      </button>
    </div>
    <span v-if="error" class="input-group__error">{{ error }}</span>
  </div>
</template>

<style scoped>
.input-group {
  display: flex;
  flex-direction: column;
  gap: var(--space-xs);
}

.input-group__label {
  font-size: var(--font-size-sm);
  font-weight: 500;
  color: var(--color-text-secondary);
}

.input-group__required {
  color: var(--color-error);
  margin-left: 2px;
}

.input-group__wrapper {
  position: relative;
  display: flex;
  align-items: center;
}

.input-group__icon {
  position: absolute;
  left: 12px;
  color: var(--color-text-tertiary);
  pointer-events: none;
}

.input-group__input {
  width: 100%;
  padding: 0.65rem 0.9rem;
  background: var(--color-bg-input);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  color: var(--color-text-primary);
  font-size: var(--font-size-base);
  transition: all var(--transition-fast);
  outline: none;
}

.input-group__input--icon {
  padding-left: 2.5rem;
}

.input-group__input::placeholder {
  color: var(--color-text-tertiary);
}

.input-group__input:focus {
  border-color: var(--color-primary);
  box-shadow: 0 0 0 3px rgba(212, 168, 67, 0.15);
}

.input-group--error .input-group__input {
  border-color: var(--color-error);
}

.input-group--error .input-group__input:focus {
  box-shadow: 0 0 0 3px rgba(239, 68, 68, 0.15);
}

.input-group--disabled .input-group__input {
  opacity: 0.5;
  cursor: not-allowed;
}

.input-group__toggle {
  position: absolute;
  right: 10px;
  background: none;
  border: none;
  color: var(--color-text-tertiary);
  cursor: pointer;
  display: flex;
  padding: 4px;
}

.input-group__toggle:hover {
  color: var(--color-text-secondary);
}

.input-group__error {
  font-size: var(--font-size-xs);
  color: var(--color-error);
}
</style>
