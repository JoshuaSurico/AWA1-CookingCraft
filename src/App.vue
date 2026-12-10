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
        />
      </div>
    </template>

    <!-- PAGE 2 : DÉTAIL D'UNE RECETTE -->
    <div v-else class="app-container detail-wrapper">
      <RecipeDetail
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

const recipes = ref([]);
const loading = ref(true);
const error = ref(null);
const searchQuery = ref('');
const selectedRecipe = ref(null);
const activeView = ref('home');
const catalogRef = ref(null);

// La première recette sert de "Recette de la semaine"
const featuredRecipe = computed(() => recipes.value[0] || null);

function syncRecipeFromUrl() {
  const params = new URLSearchParams(window.location.search);
  const recipeId = params.get('recipe');
  const view = params.get('view');

  if (recipeId) {
    const found = recipes.value.find((r) => r.id === recipeId);
    selectedRecipe.value = found || null;
    activeView.value = 'home';
    return;
  }

  selectedRecipe.value = null;
  activeView.value = view === 'craft' ? 'craft' : 'home';
}

onMounted(async () => {
  window.addEventListener('popstate', syncRecipeFromUrl);
  try {
    const res = await fetch('http://localhost:3001/api/items');
    if (!res.ok) throw new Error(`Erreur réseau (${res.status})`);
    recipes.value = await res.json();
    syncRecipeFromUrl();
  } catch (err) {
    error.value = "Impossible de joindre l'API Express. Assurez-vous que `npm run server` tourne.";
  } finally {
    loading.value = false;
  }
});

onUnmounted(() => {
  window.removeEventListener('popstate', syncRecipeFromUrl);
});

function handleSelectRecipe(recipe) {
  selectedRecipe.value = recipe;
  activeView.value = 'home';
  const url = new URL(window.location.href);
  if (url.searchParams.get('recipe') !== recipe.id || url.searchParams.has('view')) {
    url.searchParams.delete('view');
    url.searchParams.set('recipe', recipe.id);
    window.history.pushState({ recipeId: recipe.id }, '', url);
  }
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  window.scrollTo({ top: 0, behavior: prefersReduced ? 'auto' : 'smooth' });
}

function handleGoHome() {
  selectedRecipe.value = null;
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
</style>