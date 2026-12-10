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

      <nav class="header-nav" aria-label="Navigation principale">
        <button
          type="button"
          class="nav-link"
          :class="{ active: currentView === 'home' }"
          @click="$emit('go-home')"
        >
          Recettes
        </button>
        <button
          type="button"
          class="nav-link"
          :class="{ active: currentView === 'craft' }"
          @click="$emit('go-craft')"
        >
          <UiIcon name="hammer" /> Table de craft
        </button>
      </nav>
    </div>
  </header>
</template>

<script setup>
import MinecraftIcon from './MinecraftIcon.vue';
import UiIcon from './UiIcon.vue';

defineProps({
  currentView: { type: String, default: 'home' }
});

defineEmits(['go-home', 'go-craft']);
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

.header-nav {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.nav-link {
  background: transparent;
  border: 2px solid transparent;
  border-radius: 8px;
  padding: 0.4rem 0.85rem;
  font-size: 0.9rem;
  font-weight: 700;
  color: #4b5563;
  cursor: pointer;
  transition: background-color 0.15s ease, color 0.15s ease, border-color 0.15s ease;
}

.nav-link:hover {
  background: #f3f4f6;
  color: #111827;
}

.nav-link.active {
  background: #1f2937;
  color: #ffffff;
  border-color: #111827;
}

.nav-link:focus-visible {
  outline: 3px solid #2563eb;
  outline-offset: 2px;
}
</style>