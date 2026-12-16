<template>
  <div class="app-shell">
    <AppNavbar
      :current-view="selectedRecipe ? 'detail' : activeView"
      @go-home="handleGoHome"
      @go-craft="handleGoCraft"
    />

    <!-- PAGE 3 : ATELIER DE CRAFT INTERACTIF 3x3 -->
    <div v-if="!selectedRecipe && activeView === 'craft'" class="app-container detail-wrapper">
      <CraftingTableView
        :recipes="recipes"
        @select-recipe="handleSelectRecipe"
      />
    </div>

    <!-- PAGE D'ACCUEIL : HERO PLEIN ÉCRAN + CATALOGUE EN DESSOUS -->
    <template v-else-if="!selectedRecipe">
      <HeroSection
        :recipe="featuredRecipe"
        @select="handleSelectRecipe"
        @explore="scrollToCatalog"
      />

      <div ref="catalogRef" id="catalog" class="app-container">
        <RecipeList
          v-model="searchQuery"
          :recipes="recipes"
          :loading="loading"
          :error="error"
          @select-recipe="handleSelectRecipe"
          @retry="fetchRecipes"
        />
      </div>
    </template>

    <!-- PAGE 2 : DÉTAIL D'UNE RECETTE -->
    <div v-else class="app-container detail-wrapper">
      <div v-if="detailLoading" class="network-state" role="status">
        Chargement de la recette...
      </div>
      <template v-else-if="detailError">
        <div class="error-banner" role="alert">
          <p class="error-banner-text">{{ detailError }}</p>
          <button type="button" class="state-action-btn" @click="handleGoHome">
            ← Retour au catalogue
          </button>
        </div>
        <RecipeDetail
          :recipe="selectedRecipe"
          placeholder
          @back="handleGoHome"
        />
      </template>
      <RecipeDetail
        v-else-if="selectedRecipe"
        :recipe="selectedRecipe"
        @back="handleGoHome"
      />
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue';
import AppNavbar from './components/AppNavbar.vue';
import HeroSection from './components/HeroSection.vue';
import RecipeList from './components/RecipeList.vue';
import RecipeDetail from './components/RecipeDetail.vue';
import CraftingTableView from './components/CraftingTableView.vue';

const API_BASE = 'http://localhost:3001/api/items';

const recipes = ref([]);
const loading = ref(true);
const error = ref(null);
const detailLoading = ref(false);
const detailError = ref(null);
const searchQuery = ref('');
const selectedRecipe = ref(null);
const activeView = ref('home');
const catalogRef = ref(null);

// La première recette sert de "Recette de la semaine"
const featuredRecipe = computed(() => recipes.value[0] || null);

async function fetchRecipes() {
  loading.value = true;
  error.value = null;
  try {
    const res = await fetch(API_BASE);
    if (!res.ok) {
      const payload = await res.json().catch(() => null);
      throw new Error(payload?.error || `Erreur réseau (${res.status})`);
    }
    recipes.value = await res.json();
  } catch (err) {
    error.value = err instanceof TypeError
      ? 'Service temporairement indisponible. Impossible de charger les recettes (erreur réseau).'
      : err.message;
  } finally {
    loading.value = false;
  }
}

async function fetchRecipeDetail(recipeId) {
  detailLoading.value = true;
  detailError.value = null;
  activeView.value = 'home';

  try {
    const res = await fetch(`${API_BASE}/${encodeURIComponent(recipeId)}`);
    const payload = await res.json().catch(() => null);
    if (!res.ok) {
      selectedRecipe.value = { id: recipeId };
      throw new Error(payload?.error || `Impossible de charger la recette '${recipeId}' (${res.status}).`);
    }
    selectedRecipe.value = payload;
  } catch (err) {
    selectedRecipe.value = { id: recipeId };
    detailError.value = err instanceof TypeError
      ? 'Service temporairement indisponible. Impossible de charger cette recette (erreur réseau).'
      : err.message;
  } finally {
    detailLoading.value = false;
  }
}

async function syncRecipeFromUrl() {
  const params = new URLSearchParams(window.location.search);
  const recipeId = params.get('recipe');
  const view = params.get('view');

  if (recipeId) {
    await fetchRecipeDetail(recipeId);
    return;
  }

  detailError.value = null;
  selectedRecipe.value = null;
  activeView.value = view === 'craft' ? 'craft' : 'home';
}

onMounted(async () => {
  window.addEventListener('popstate', syncRecipeFromUrl);
  await fetchRecipes();
  await syncRecipeFromUrl();
});

onUnmounted(() => {
  window.removeEventListener('popstate', syncRecipeFromUrl);
});

async function handleSelectRecipe(recipe) {
  const url = new URL(window.location.href);
  if (url.searchParams.get('recipe') !== recipe.id || url.searchParams.has('view')) {
    url.searchParams.delete('view');
    url.searchParams.set('recipe', recipe.id);
    window.history.pushState({ recipeId: recipe.id }, '', url);
  }
  await fetchRecipeDetail(recipe.id);
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  window.scrollTo({ top: 0, behavior: prefersReduced ? 'auto' : 'smooth' });
}

function handleGoHome() {
  selectedRecipe.value = null;
  detailError.value = null;
  activeView.value = 'home';
  const url = new URL(window.location.href);
  if (url.searchParams.has('recipe') || url.searchParams.has('view')) {
    url.searchParams.delete('recipe');
    url.searchParams.delete('view');
    window.history.pushState({}, '', url);
  }
}

function handleGoCraft() {
  selectedRecipe.value = null;
  detailError.value = null;
  activeView.value = 'craft';
  const url = new URL(window.location.href);
  if (url.searchParams.get('view') !== 'craft' || url.searchParams.has('recipe')) {
    url.searchParams.delete('recipe');
    url.searchParams.set('view', 'craft');
    window.history.pushState({ view: 'craft' }, '', url);
  }
  window.scrollTo({ top: 0, behavior: 'auto' });
}

function scrollToCatalog() {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  catalogRef.value?.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth' });

  // Mettre le focus dans la barre de recherche pour démarrer la recherche au clavier
  setTimeout(() => {
    document.getElementById('search-input')?.focus({ preventScroll: true });
  }, 300);
}
</script>

<style>
*,
*::before,
*::after {
  box-sizing: border-box;
}
body {
  margin: 0;
  background-color: #f9fafb;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
}
.app-container {
  max-width: 1440px;
  margin: 0 auto;
  padding: 2rem 2rem;
}
.detail-wrapper {
  padding-top: 5.5rem;
}
#catalog {
  scroll-margin-top: 4.5rem;
}
.network-state {
  text-align: center;
  padding: 3rem 1.5rem;
  font-weight: 600;
  color: #4b5563;
  background: #ffffff;
  border: 2px solid #374151;
  border-radius: 12px;
  box-shadow: 0 4px 0 #374151;
}
.network-state.error {
  color: #b91c1c;
  border-color: #b91c1c;
  box-shadow: 0 4px 0 #b91c1c;
}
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
.error-banner .state-action-btn {
  margin-top: 0;
}
.state-action-btn {
  margin-top: 0.75rem;
  background: #1f2937;
  color: #ffffff;
  border: 2px solid #111827;
  border-radius: 8px;
  padding: 0.5rem 1rem;
  font-weight: 700;
  cursor: pointer;
}
.state-action-btn:hover {
  background: #374151;
}
.state-action-btn:focus-visible {
  outline: 3px solid #2563eb;
  outline-offset: 2px;
}
</style>