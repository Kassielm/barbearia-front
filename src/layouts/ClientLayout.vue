<script setup lang="ts">
import { Scissors } from 'lucide-vue-next'
</script>

<template>
  <div class="client-layout">
    <header class="client-header">
      <div class="client-header__inner">
        <div class="client-header__logo">
          <Scissors :size="24" class="client-header__icon" />
          <span class="client-header__title">Agendamento Online</span>
        </div>
      </div>
    </header>
    <main class="client-main">
      <RouterView />
    </main>
    <footer class="client-footer">
      <p>Powered by <strong>BarberPro</strong></p>
    </footer>
  </div>
</template>

<style scoped>
.client-layout {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background: var(--color-bg-primary);
}

.client-header {
  background: var(--color-bg-secondary);
  border-bottom: 1px solid var(--color-border);
  padding: var(--space-md) var(--space-lg);
}

.client-header__inner {
  max-width: 640px;
  margin: 0 auto;
}

.client-header__logo {
  display: flex;
  align-items: center;
  gap: var(--space-sm);
}

.client-header__icon {
  color: var(--color-primary);
}

.client-header__title {
  font-size: var(--font-size-lg);
  font-weight: 700;
  color: var(--color-text-primary);
}

.client-main {
  flex: 1;
  max-width: 640px;
  width: 100%;
  margin: 0 auto;
  padding: var(--space-xl) var(--space-lg);
}

.client-footer {
  text-align: center;
  padding: var(--space-lg);
  color: var(--color-text-tertiary);
  font-size: var(--font-size-sm);
  border-top: 1px solid var(--color-border);
}

.client-footer strong {
  color: var(--color-primary);
}
</style>
