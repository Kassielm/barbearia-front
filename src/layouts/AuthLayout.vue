<script setup lang="ts"></script>

<template>
  <div class="auth-layout">
    <div class="auth-layout__bg">
      <div class="auth-layout__pattern"></div>
    </div>
    <div class="auth-layout__content">
      <RouterView />
    </div>
  </div>
</template>

<style scoped>
.auth-layout {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  overflow: hidden;
}

.auth-layout__bg {
  position: absolute;
  inset: 0;
  background: linear-gradient(135deg, #0f0f0f 0%, #1a1a1a 50%, #0f0f0f 100%);
}

.auth-layout__pattern {
  position: absolute;
  inset: 0;
  background-image:
    radial-gradient(circle at 25% 25%, rgba(212, 168, 67, 0.05) 0%, transparent 50%),
    radial-gradient(circle at 75% 75%, rgba(212, 168, 67, 0.03) 0%, transparent 50%);
}

.auth-layout__content {
  position: relative;
  z-index: 1;
  width: 100%;
  max-width: 440px;
  padding: var(--space-lg);
}
</style>
