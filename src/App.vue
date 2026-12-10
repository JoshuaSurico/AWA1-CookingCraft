<template>
  <div class="app-shell">
    <AppNavbar @go-home="selectedRecipe = null" />

    <!-- PAGE D'ACCUEIL : HERO PLEIN ÉCRAN + CATALOGUE EN DESSOUS -->
    <template v-if="!selectedRecipe">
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
        @back="selectedRecipe = null"
      />
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue';
import AppNavbar from './components/AppNavbar.vue';
import HeroSection from './components/HeroSection.vue';
import RecipeList from './components/RecipeList.vue';
import RecipeDetail from './components/RecipeDetail.vue';

const recipes = ref([]);
const loading = ref(true);
const error = ref(null);
const searchQuery = ref('');
const selectedRecipe = ref(null);
const catalogRef = ref(null);

// La première recette sert de "Recette de la semaine"
const featuredRecipe = computed(() => recipes.value[0] || null);

onMounted(async () => {
  try {
    const res = await fetch('http://localhost:3001/api/items');
    if (!res.ok) throw new Error(`Erreur réseau (${res.status})`);
    recipes.value = await res.json();
  } catch (err) {
    error.value = "Impossible de joindre l'API Express. Assurez-vous que `npm run server` tourne.";
  } finally {
    loading.value = false;
  }
});

function handleSelectRecipe(recipe) {
  selectedRecipe.value = recipe;
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  window.scrollTo({ top: 0, behavior: prefersReduced ? 'auto' : 'smooth' });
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