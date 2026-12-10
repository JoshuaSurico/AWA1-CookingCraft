<template>
  <header class="main-header">
    <div class="header-inner">
      <div
        class="brand"
        role="button"
        tabindex="0"
        @click="$emit('go-home')"
        @keydown.enter="$emit('go-home')"
      >
        <span class="logo-icon" aria-hidden="true">
          <MinecraftIcon name="minecraft-cake" />
        </span>
        <h1 class="logo-title">CookingCraft</h1>
      </div>

      <span class="header-tagline">Du bloc à l'assiette</span>
    </div>
  </header>
</template>

<script setup>
import MinecraftIcon from './MinecraftIcon.vue';

defineEmits(['go-home']);
</script>

<style scoped>
.main-header {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 50;
  background: rgba(249, 250, 251, 0.92);
  backdrop-filter: blur(8px);
  border-bottom: 2px solid #e5e7eb;
}

.header-inner {
  max-width: 1440px;
  margin: 0 auto;
  padding: 0.75rem 2rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 1rem;
}

.brand {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  cursor: pointer;
  border-radius: 6px;
  padding: 0.25rem 0.5rem;
}

.brand:focus-visible {
  outline: 3px solid #2563eb;
  outline-offset: 2px;
}

.logo-icon { font-size: 1.75rem; }
.logo-title { font-size: 1.5rem; margin: 0; font-weight: 800; color: #1f2937; }

.header-tagline {
  font-size: 0.85rem;
  font-weight: 600;
  color: #6b7280;
}
</style>