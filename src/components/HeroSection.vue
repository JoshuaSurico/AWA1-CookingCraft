<!-- src/components/HeroSection.vue -->
<template>
  <section class="hero-section" aria-label="Recette à la une">
    <div class="hero-inner">
      <div class="hero-content">
        <span v-if="recipe" class="hero-badge"><UiIcon name="star" /> Recette de la semaine</span>
        <h2 class="hero-title">Du bloc à l’assiette : cuisinez l’univers Minecraft</h2>
        <p class="hero-subtitle">
          Découvrez comment reproduire les plats cultes du jeu dans votre vraie cuisine, avec les vrais ingrédients et un établi étape par étape.
        </p>

        <div class="hero-actions">
          <button type="button" class="hero-btn primary" @click="$emit('explore')">
            <UiIcon name="search" /> Explorer les recettes ↓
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
          <span class="featured-tag"><UiIcon name="flame" /> À la une</span>
          <span class="featured-time"><UiIcon name="clock" /> {{ recipe.prepTime }} min</span>
        </div>

        <div class="featured-visual">
          <span class="featured-emoji" aria-hidden="true">
            <MinecraftIcon :name="recipe.id" />
          </span>
        </div>

        <div class="featured-body">
          <h3 class="featured-title">{{ recipe.name }}</h3>
          <p class="featured-meta">{{ recipe.category }} • Difficulté : {{ recipe.difficulty }}</p>

          <div class="featured-footer">
            <HungerBar :points="recipe.hungerPoints || 7" :max="10" :show-label="false" size="medium" />
            <span class="featured-cta">Voir la recette →</span>
          </div>
        </div>
      </article>

      <!-- Image par défaut lorsque le serveur est indisponible -->
      <div
        v-else
        class="featured-card featured-card--fallback"
        aria-label="Illustration par défaut CookingCraft"
      >
        <div class="featured-header">
          <span class="featured-tag"><UiIcon name="flame" /> CookingCraft</span>
          <span class="featured-time">Aperçu</span>
        </div>

        <div class="featured-visual">
          <span class="featured-emoji" aria-hidden="true">
            <MinecraftIcon name="minecraft-cake" />
          </span>
        </div>

        <div class="featured-body">
          <h3 class="featured-title">L'atelier culinaire Minecraft</h3>
          <p class="featured-meta">Recettes pixelisées prêtes à cuisiner</p>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import HungerBar from './HungerBar.vue';
import MinecraftIcon from './MinecraftIcon.vue';
import UiIcon from './UiIcon.vue';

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
  flex-direction: column;
  padding: 4.125rem 0 0;
  background-color: #f8fafc;
  background-image:
    radial-gradient(circle at 78% 42%, rgba(251, 191, 36, 0.16) 0%, transparent 45%),
    linear-gradient(to right, rgba(15, 23, 42, 0.035) 1px, transparent 1px),
    linear-gradient(to bottom, rgba(15, 23, 42, 0.035) 1px, transparent 1px);
  background-size: 100% 100%, 48px 48px, 48px 48px;
  border-bottom: 2px solid #374151;
}

.hero-inner {
  width: 100%;
  flex: 1;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0;
  align-items: stretch;
}

.hero-content {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: flex-start;
  padding: clamp(2rem, 5vw, 4.5rem) clamp(1.5rem, 5vw, 5rem);
  max-width: 780px;
  width: 100%;
  margin-left: auto;
}

@media (max-width: 900px) {
  .hero-section {
    padding: 4rem 0 0;
  }

  .hero-inner {
    grid-template-columns: 1fr;
  }

  .hero-content {
    margin-left: 0;
    padding: 2rem 1.25rem;
  }
}

.hero-badge {
  display: inline-block;
  background: #fef3c7;
  color: #92400e;
  border: 1.5px solid #f59e0b;
  font-weight: 800;
  font-size: 0.9rem;
  padding: 0.35rem 0.95rem;
  border-radius: 999px;
  margin-bottom: 1.35rem;
}

.hero-title {
  font-size: clamp(2.4rem, 4.6vw, 4.5rem);
  line-height: 1.06;
  letter-spacing: -0.03em;
  font-weight: 900;
  color: #111827;
  margin: 0 0 1.35rem 0;
}

.hero-subtitle {
  font-size: clamp(1.05rem, 1.35vw, 1.35rem);
  line-height: 1.55;
  color: #4b5563;
  max-width: 56ch;
  margin: 0 0 2.25rem 0;
}

.hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
}

.hero-btn {
  border: 2px solid #374151;
  border-radius: 10px;
  padding: 0.95rem 1.65rem;
  font-size: 1.05rem;
  font-weight: 700;
  cursor: pointer;
  box-shadow: 0 4px 0 #374151;
  transition: transform 0.1s ease, box-shadow 0.1s ease, background-color 0.15s ease;
}

.hero-btn.primary {
  background: #1f2937;
  color: #ffffff;
  border-color: #111827;
  box-shadow: 0 4px 0 #111827;
}

.hero-btn.primary:hover {
  background: #374151;
}

.hero-btn.secondary {
  background: #ffffff;
  color: #1f2937;
}

.hero-btn.secondary:hover {
  background: #f3f4f6;
}

.hero-btn:active {
  transform: translateY(2px);
  box-shadow: 0 1px 0 #111827;
}

.hero-btn:focus-visible {
  outline: 3px solid #2563eb;
  outline-offset: 3px;
}

/* Carte vedette à droite : occupe toute la moitié droite du hero */
.featured-card {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  background: #ffffff;
  border-left: 2px solid #374151;
  padding: clamp(1.5rem, 3vw, 2.75rem);
  cursor: pointer;
  transition: background-color 0.2s ease;
}

.featured-card:hover {
  background: #fefce8;
}

.featured-card:hover .featured-emoji {
  transform: scale(1.06);
}

.featured-card--fallback {
  cursor: default;
}

.featured-card--fallback:hover {
  background: #ffffff;
}

.featured-card--fallback:hover .featured-emoji {
  transform: none;
}

.featured-card:focus-visible {
  outline: 3px solid #2563eb;
  outline-offset: -3px;
}

@media (max-width: 900px) {
  .featured-card {
    border-left: none;
    border-top: 2px solid #374151;
    padding: 1.5rem 1.25rem;
  }
}

.featured-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 0.95rem;
  font-weight: 700;
  margin-bottom: 1rem;
}

.featured-tag {
  color: #dc2626;
}

.featured-time {
  color: #4b5563;
}

.featured-visual {
  flex: 1;
  min-height: 260px;
  background: radial-gradient(circle at center, #fef3c7 0%, #f3f4f6 75%);
  border: 1.5px solid #e5e7eb;
  border-radius: 14px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 1.25rem;
}

.featured-emoji {
  font-size: clamp(7rem, 12vw, 13rem);
  filter: drop-shadow(0 8px 12px rgba(0, 0, 0, 0.12));
  transition: transform 0.2s ease;
}

.featured-title {
  font-size: clamp(1.35rem, 1.9vw, 1.8rem);
  font-weight: 800;
  margin: 0 0 0.35rem 0;
  color: #111827;
}

.featured-meta {
  font-size: 1rem;
  color: #6b7280;
  margin: 0 0 1.15rem 0;
}

.featured-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  flex-wrap: wrap;
}

.featured-cta {
  font-size: 0.95rem;
  font-weight: 800;
  color: #1f2937;
}

@media (prefers-reduced-motion: reduce) {
  .hero-btn:active,
  .featured-card:hover .featured-emoji {
    transform: none !important;
  }
}
</style>