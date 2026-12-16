<template>
  <main class="catalog-view">
    <!-- En-tête de la section catalogue + Barre de recherche -->
    <div class="catalog-header">
      <h2 class="catalog-title">Toutes les recettes</h2>

      <div class="search-box">
        <label for="search-input" class="sr-only">Rechercher une recette</label>
        <input
          id="search-input"
          :value="modelValue"
          type="search"
          placeholder="Rechercher un plat..."
          class="search-input"
          @input="$emit('update:modelValue', $event.target.value)"
        />
        <span class="search-icon" aria-hidden="true">
          <UiIcon name="search" />
        </span>
      </div>
    </div>

    <!-- Barre de filtres (Interaction CSS 2) -->
    <section class="filters-section" aria-label="Filtres de recettes">
      <div class="filter-group">
        <span class="filter-label">FILTRES :</span>
        <button
          v-for="cat in categories"
          :key="cat"
          type="button"
          class="filter-btn"
          :class="{ active: selectedCategory === cat }"
          @click="selectedCategory = cat"
        >
          {{ cat }}
          <span v-if="cat === 'Tous'" class="count">({{ recipes.length }})</span>
        </button>
      </div>

      <div class="sub-filters">
        <label class="sub-filter-label" for="max-time-filter">
          Temps max :
          <select id="max-time-filter" v-model="selectedMaxTime" class="sub-filter-select">
            <option value="">Tous</option>
            <option value="20">≤ 20 min</option>
            <option value="30">≤ 30 min</option>
            <option value="45">≤ 45 min</option>
          </select>
        </label>

        <label class="sub-filter-label" for="difficulty-filter">
          Difficulté :
          <select id="difficulty-filter" v-model="selectedDifficulty" class="sub-filter-select">
            <option value="Tous">Tous niveaux</option>
            <option v-for="diff in difficulties" :key="diff" :value="diff">
              {{ diff }}
            </option>
          </select>
        </label>
      </div>
    </section>

    <hr class="separator" />

    <!-- États réseau -->
    <div v-if="loading" class="state-msg" role="status">
      Chargement des recettes...
    </div>
    <template v-else-if="error">
      <div class="error-banner" role="alert">
        <p class="error-banner-text">{{ error }}</p>
        <button type="button" class="state-btn" @click="$emit('retry')">
          Réessayer
        </button>
      </div>

      <div class="recipe-grid">
        <RecipeCard
          v-for="n in 8"
          :key="`placeholder-${n}`"
          placeholder
        />
      </div>
    </template>
    <div v-else-if="filteredRecipes.length === 0" class="state-msg" role="status">
      <p v-if="modelValue">
        Aucune recette trouvée pour "{{ modelValue }}"<span v-if="hasActiveFilters"> avec les filtres sélectionnés</span>.
      </p>
      <p v-else>Aucune recette disponible avec les filtres sélectionnés.</p>
      <button
        v-if="modelValue || hasActiveFilters"
        type="button"
        class="state-btn"
        @click="resetFilters"
      >
        Réinitialiser les filtres
      </button>
    </div>

    <!-- Grille de RecipeCards -->
    <div v-else ref="recipeGridRef" class="recipe-grid">
      <RecipeCard
        v-for="recipe in filteredRecipes"
        :key="recipe.id"
        :recipe="recipe"
        @select="$emit('select-recipe', $event)"
      />
    </div>
  </main>
</template>

<script setup>
import { ref, computed, watch, nextTick, onMounted, onUnmounted } from 'vue';
import gsap from 'gsap';
import RecipeCard from './RecipeCard.vue';
import UiIcon from './UiIcon.vue';

const props = defineProps({
  recipes: { type: Array, required: true },
  loading: { type: Boolean, default: false },
  error: { type: String, default: null },
  modelValue: { type: String, default: '' }
});

const emit = defineEmits(['select-recipe', 'update:modelValue', 'retry']);

const selectedCategory = ref('Tous');
const selectedMaxTime = ref('');
const selectedDifficulty = ref('Tous');
const categories = ['Tous', 'Pâtisserie', 'Plats chauds', 'En-cas'];
const difficulties = ['Facile', 'Moyen', 'Chef'];
const recipeGridRef = ref(null);
let catalogObserver = null;
let hasAnimatedCatalog = false;

const hasActiveFilters = computed(() => {
  return selectedCategory.value !== 'Tous' || selectedMaxTime.value !== '' || selectedDifficulty.value !== 'Tous';
});

const filteredRecipes = computed(() => {
  const maxMinutes = selectedMaxTime.value ? Number(selectedMaxTime.value) : null;
  const query = props.modelValue.trim().toLowerCase();

  return props.recipes.filter(recipe => {
    const matchesCat = selectedCategory.value === 'Tous' || recipe.category === selectedCategory.value;
    const matchesDifficulty = selectedDifficulty.value === 'Tous' || recipe.difficulty === selectedDifficulty.value;
    const matchesTime = maxMinutes === null || recipe.prepTime <= maxMinutes;
    const matchesSearch = recipe.name.toLowerCase().includes(query);
    return matchesCat && matchesDifficulty && matchesTime && matchesSearch;
  });
});

function resetFilters() {
  selectedCategory.value = 'Tous';
  selectedMaxTime.value = '';
  selectedDifficulty.value = 'Tous';
  emit('update:modelValue', '');
}

function setupCatalogObserver() {
  if (hasAnimatedCatalog || catalogObserver || !recipeGridRef.value) return;
  if (typeof IntersectionObserver === 'undefined') return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  catalogObserver = new IntersectionObserver(
    (entries) => {
      const entry = entries[0];
      if (!entry || !entry.isIntersecting || hasAnimatedCatalog) return;
      hasAnimatedCatalog = true;
      catalogObserver?.disconnect();
      catalogObserver = null;

      const cards = recipeGridRef.value?.querySelectorAll('.recipe-card');
      if (cards && cards.length > 0) {
        gsap.fromTo(
          cards,
          { y: 28, scale: 0.96, opacity: 0.2 },
          {
            y: 0,
            scale: 1,
            opacity: 1,
            duration: 0.45,
            stagger: 0.2,
            ease: 'power2.out',
            clearProps: 'transform,opacity'
          }
        );
      }
    },
    { threshold: 0.12 }
  );

  catalogObserver.observe(recipeGridRef.value);
}

onMounted(() => {
  setupCatalogObserver();
});

watch(
  () => [props.loading, filteredRecipes.value.length],
  async ([isLoading, count]) => {
    if (!isLoading && count > 0) {
      await nextTick();
      setupCatalogObserver();
    }
  }
);

onUnmounted(() => {
  if (catalogObserver) {
    catalogObserver.disconnect();
    catalogObserver = null;
  }
  if (recipeGridRef.value) {
    gsap.killTweensOf(recipeGridRef.value.querySelectorAll('.recipe-card'));
  }
});
</script>

<style scoped>
/* En-tête catalogue + Barre de recherche */
.catalog-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 1rem;
  margin-bottom: 1rem;
}

.catalog-title {
  font-size: 1.5rem;
  font-weight: 800;
  color: #111827;
  margin: 0;
}

.search-box {
  position: relative;
  display: flex;
  align-items: center;
}

.search-input {
  background: #ffffff;
  color: #1f2937;
  padding: 0.55rem 2.35rem 0.55rem 0.85rem;
  border: 2px solid #374151;
  border-radius: 8px;
  font-size: 0.95rem;
  width: 260px;
  outline: none;
  box-shadow: 0 2px 0 #374151;
  transition: border-color 0.2s ease, box-shadow 0.2s ease, width 0.2s ease;
}

.search-input:focus-visible {
  border-color: #2563eb;
  box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.25);
  width: 300px;
}

.search-icon {
  position: absolute;
  right: 0.75rem;
  pointer-events: none;
}

.sr-only {
  position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px;
  overflow: hidden; clip: rect(0, 0, 0, 0); border: 0;
}

/* ==========================================================================
   INTERACTION CSS 2 : Boutons de filtre mécaniques
   ========================================================================== */
.filters-section { margin: 0.75rem 0 1.25rem 0; }
.filter-group { display: flex; flex-wrap: wrap; align-items: center; gap: 0.5rem; }
.filter-label { font-weight: 700; font-size: 0.85rem; color: #4b5563; }

.filter-btn {
  background-color: #ffffff;
  border: 2px solid #374151;
  border-radius: 6px;
  padding: 0.4rem 0.75rem;
  font-size: 0.85rem;
  font-weight: 600;
  cursor: pointer;
  box-shadow: 0 2px 0 #374151;
  transition: transform 0.1s ease, box-shadow 0.1s ease, background-color 0.2s ease, color 0.2s ease;
}
.filter-btn:hover { background-color: #f3f4f6; }
.filter-btn:focus-visible { outline: 3px solid #2563eb; outline-offset: 2px; }
.filter-btn:active { transform: translateY(2px); box-shadow: 0 0 0 #374151; }
.filter-btn.active {
  background-color: #1f2937;
  color: #ffffff;
  border-color: #111827;
  box-shadow: 0 1px 0 #111827;
}

.sub-filters {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 1.25rem;
  font-size: 0.85rem;
  color: #4b5563;
  margin-top: 0.75rem;
}
.sub-filter-label {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  font-weight: 600;
}
.sub-filter-select {
  background-color: #ffffff;
  color: #111827;
  border: 2px solid #374151;
  border-radius: 6px;
  padding: 0.25rem 0.5rem;
  font-size: 0.85rem;
  font-weight: 600;
  cursor: pointer;
  box-shadow: 0 2px 0 #374151;
  transition: border-color 0.2s ease, background-color 0.2s ease;
}
.sub-filter-select:hover {
  background-color: #f3f4f6;
}
.sub-filter-select:focus-visible {
  outline: 3px solid #2563eb;
  outline-offset: 2px;
}
.separator { border: none; border-top: 2px dashed #9ca3af; margin: 1rem 0 1.5rem 0; }
.recipe-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 1.25rem;
}

@media (max-width: 1180px) {
  .recipe-grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}

@media (max-width: 860px) {
  .recipe-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 560px) {
  .recipe-grid {
    grid-template-columns: 1fr;
  }
}
.state-msg { text-align: center; padding: 2.5rem; font-weight: 600; color: #6b7280; }
.state-msg p { margin: 0; }
.error-banner {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  margin-bottom: 1.5rem;
  padding: 1rem 1.25rem;
  background-color: #fef2f2;
  color: #b91c1c;
  border: 2px solid #b91c1c;
  border-radius: 12px;
  box-shadow: 0 4px 0 #b91c1c;
  font-weight: 600;
}
.error-banner-text {
  margin: 0;
}
.error-banner .state-btn {
  margin-top: 0;
}
.state-btn {
  margin-top: 0.9rem;
  background-color: #1f2937;
  color: #ffffff;
  border: 2px solid #111827;
  border-radius: 6px;
  padding: 0.45rem 0.95rem;
  font-size: 0.85rem;
  font-weight: 700;
  cursor: pointer;
}
.state-btn:hover { background-color: #374151; }
.state-btn:focus-visible { outline: 3px solid #2563eb; outline-offset: 2px; }

@media (prefers-reduced-motion: reduce) {
  .filter-btn:active { transform: none !important; }
  .search-input:focus-visible { width: 260px; }
}
</style>