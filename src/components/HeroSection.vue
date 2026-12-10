<!-- src/components/HeroSection.vue -->
<template>
  <section class="hero-section" aria-label="Recette à la une">
    <div class="hero-inner">
      <div class="hero-content">
        <span class="hero-badge">⭐ Recette de la semaine</span>
        <h2 class="hero-title">Du bloc à l’assiette : cuisinez l’univers Minecraft</h2>
        <p class="hero-subtitle">
          Découvrez comment reproduire les plats cultes du jeu dans votre vraie cuisine, avec les vrais ingrédients et un établi étape par étape.
        </p>

        <div class="hero-actions">
          <button type="button" class="hero-btn primary" @click="$emit('explore')">
            🔍 Explorer les recettes ↓
          </button>
          <button v-if="recipe" type="button" class="hero-btn secondary" @click="$emit('select', recipe)">
            Cuisiner « {{ recipe.name }} » →
          </button>
        </div>
      </div>

      <!-- Carte vedette de la recette de la semaine -->
      <article
        v-if="recipe"
        class="featured-card"
        tabindex="0"
        role="button"
        :aria-label="`Voir la recette de la semaine : ${recipe.name}`"
        @click="$emit('select', recipe)"
        @keydown.enter="$emit('select', recipe)"
        @keydown.space.prevent="$emit('select', recipe)"
      >
        <div class="featured-header">
          <span class="featured-tag">🔥 À la une</span>
          <span class="featured-time">⏱️ {{ recipe.prepTime }} min</span>
        </div>

        <div class="featured-visual">
          <span class="featured-emoji">{{ getFoodIcon(recipe.id) }}</span>
        </div>

        <h3 class="featured-title">{{ recipe.name }}</h3>
        <p class="featured-meta">{{ recipe.category }} • Difficulté : {{ recipe.difficulty }}</p>

        <div class="featured-hunger">
          <HungerBar :points="recipe.hungerPoints || 7" :max="10" :show-label="false" size="small" />
        </div>
      </article>
    </div>
  </section>
</template>

<script setup>
import HungerBar from './HungerBar.vue';
import { getFoodIcon } from '../utils/minecraftIcons';

defineProps({
  recipe: { type: Object, required: false, default: null }
});

defineEmits(['select', 'explore']);
</script>

<style scoped>
.hero-section {
  width: 100%;
  min-height: 100dvh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 5.5rem 2rem 2.5rem;
  background: linear-gradient(180deg, #ffffff 0%, #f3f4f6 100%);
  border-bottom: 2px solid #374151;
}

.hero-inner {
  max-width: 1440px;
  width: 100%;
  display: grid;
  grid-template-columns: 1.4fr 1fr;
  gap: 3.5rem;
  align-items: center;
}

@media (max-width: 820px) {
  .hero-section {
    padding: 5rem 1.25rem 2rem;
  }

  .hero-inner {
    grid-template-columns: 1fr;
    gap: 2rem;
  }
}

.hero-badge {
  display: inline-block;
  background: #fef3c7;
  color: #92400e;
  border: 1px solid #f59e0b;
  font-weight: 800;
  font-size: 0.8rem;
  padding: 0.25rem 0.75rem;
  border-radius: 999px;
  margin-bottom: 1rem;
}

.hero-title {
  font-size: 2.1rem;
  line-height: 1.15;
  font-weight: 900;
  color: #111827;
  margin: 0 0 1rem 0;
}

.hero-subtitle {
  font-size: 1rem;
  line-height: 1.55;
  color: #4b5563;
  margin: 0 0 1.75rem 0;
}

.hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.85rem;
}

.hero-btn {
  border: 2px solid #374151;
  border-radius: 8px;
  padding: 0.75rem 1.25rem;
  font-size: 0.95rem;
  font-weight: 700;
  cursor: pointer;
  box-shadow: 0 3px 0 #374151;
  transition: transform 0.1s ease, box-shadow 0.1s ease, background-color 0.15s ease;
}

.hero-btn.primary {
  background: #1f2937;
  color: #ffffff;
  border-color: #111827;
  box-shadow: 0 3px 0 #111827;
}

.hero-btn.primary:hover {
  background: #374151;
}

.hero-btn.secondary {
  background: #f3f4f6;
  color: #1f2937;
}

.hero-btn.secondary:hover {
  background: #e5e7eb;
}

.hero-btn:active {
  transform: translateY(2px);
  box-shadow: 0 1px 0 #111827;
}

.hero-btn:focus-visible {
  outline: 3px solid #2563eb;
  outline-offset: 3px;
}

/* Carte vedette à droite */
.featured-card {
  background: #f9fafb;
  border: 2px solid #374151;
  border-radius: 12px;
  padding: 1.25rem;
  cursor: pointer;
  box-shadow: 0 4px 0 #374151;
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.featured-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 0 #111827;
}

.featured-card:focus-visible {
  outline: 3px solid #2563eb;
  outline-offset: 4px;
}

.featured-header {
  display: flex;
  justify-content: space-between;
  font-size: 0.8rem;
  font-weight: 700;
  margin-bottom: 0.75rem;
}

.featured-tag {
  color: #dc2626;
}

.featured-time {
  color: #4b5563;
}

.featured-visual {
  background: #ffffff;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  height: 110px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 0.85rem;
}

.featured-emoji {
  font-size: 3.75rem;
}

.featured-title {
  font-size: 1.15rem;
  font-weight: 800;
  margin: 0 0 0.25rem 0;
  color: #111827;
}

.featured-meta {
  font-size: 0.85rem;
  color: #6b7280;
  margin: 0 0 0.75rem 0;
}

@media (prefers-reduced-motion: reduce) {
  .hero-btn:active,
  .featured-card:hover {
    transform: none !important;
  }
}
</style>