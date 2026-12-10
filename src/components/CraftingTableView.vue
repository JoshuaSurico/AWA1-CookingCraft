<template>
  <main class="craft-page">
    <div class="craft-page-header">
      <div>
        <h2 class="craft-page-title">Table de craft</h2>
        <p class="craft-page-subtitle">
          Glissez-déposez des ingrédients dans la grille (ou cliquez pour placer) afin de découvrir la recette réelle correspondante.
        </p>
      </div>

      <button
        type="button"
        class="clear-btn"
        :disabled="isGridEmpty"
        @click="clearGrid"
      >
        ↺ Vider la grille
      </button>
    </div>

    <div class="craft-workspace">
      <!-- Palette d'ingrédients à glisser -->
      <section class="palette-panel" aria-label="Ingrédients disponibles">
        <div class="palette-header">
          <h3 class="panel-title">Ingrédients</h3>
          <span v-if="selectedIngredient" class="selected-hint">
            Sélectionné : <strong>{{ formatSlotName(selectedIngredient) }}</strong>
          </span>
        </div>

        <div class="ingredients-palette">
          <button
            v-for="slug in availableIngredients"
            :key="slug"
            type="button"
            class="palette-item"
            :class="{ 'is-selected': selectedIngredient === slug }"
            draggable="true"
            :title="`Glisser ou cliquer : ${formatSlotName(slug)}`"
            @dragstart="onDragStart($event, slug)"
            @click="selectOrToggleIngredient(slug)"
          >
            <span class="palette-icon" aria-hidden="true">
              <MinecraftIcon :name="slug" />
            </span>
            <span class="palette-label">{{ formatSlotName(slug) }}</span>
          </button>
        </div>
      </section>

      <!-- Établi interactif 3x3 + Résultat -->
      <section class="workbench-panel" aria-label="Table de craft interactive">
        <div class="crafting-stage">
          <div class="grid-3x3" role="grid" aria-label="Grille de craft 3 par 3">
            <div
              v-for="(slot, idx) in grid"
              :key="idx"
              class="craft-slot"
              :class="{
                'is-drag-over': dragOverIndex === idx,
                'is-filled': Boolean(slot)
              }"
              tabindex="0"
              role="button"
              :aria-label="slot ? `Case ${idx + 1} : ${formatSlotName(slot)} (cliquer pour retirer)` : `Case ${idx + 1} vide`"
              @dragover.prevent="dragOverIndex = idx"
              @dragleave="onDragLeave(idx)"
              @drop.prevent="onDropSlot($event, idx)"
              @click="handleSlotClick(idx)"
              @keydown.enter="handleSlotClick(idx)"
              @keydown.space.prevent="handleSlotClick(idx)"
            >
              <span v-if="slot" class="slot-icon" aria-hidden="true">
                <MinecraftIcon :name="slot" />
              </span>
            </div>
          </div>

          <div class="craft-arrow" aria-hidden="true">
            <UiIcon name="arrow-right" />
          </div>

          <div
            ref="resultBoxRef"
            class="craft-result-slot"
            :class="{ 'has-match': Boolean(matchedRecipe) }"
            :title="matchedRecipe ? matchedRecipe.name : 'Aucun plat trouvé'"
          >
            <span v-if="matchedRecipe" class="result-icon" aria-hidden="true">
              <MinecraftIcon :name="matchedRecipe.id" />
            </span>
            <span v-else class="result-empty">?</span>
          </div>
        </div>

        <!-- Résultat de la recette trouvée -->
        <div v-if="matchedRecipe" class="match-card">
          <div class="match-info">
            <span class="match-badge">Recette découverte</span>
            <h3 class="match-title">{{ matchedRecipe.name }}</h3>
            <p class="match-meta">
              {{ matchedRecipe.category }} • <UiIcon name="clock" /> {{ matchedRecipe.prepTime }} min • {{ matchedRecipe.difficulty }}
            </p>
            <HungerBar :points="matchedRecipe.hungerPoints || 5" :max="10" :show-label="true" size="small" />
          </div>

          <button
            type="button"
            class="open-recipe-btn"
            @click="$emit('select-recipe', matchedRecipe)"
          >
            Ouvrir la recette complète <UiIcon name="arrow-right" />
          </button>
        </div>

        <div v-else class="no-match-box">
          <p class="no-match-text">
            {{ isGridEmpty
              ? 'Glissez des ingrédients dans la grille ou essayez une recette connue ci-dessous :'
              : 'Aucune recette connue pour cette disposition. Essayez une autre forme ou chargez un indice :' }}
          </p>
          <div class="preset-pills">
            <button
              v-for="r in recipes"
              :key="r.id"
              type="button"
              class="preset-pill"
              @click="loadRecipeIntoGrid(r)"
            >
              <MinecraftIcon :name="r.id" /> {{ r.name }}
            </button>
          </div>
        </div>
      </section>
    </div>
  </main>
</template>

<script setup>
import { ref, computed, watch, nextTick } from 'vue';
import gsap from 'gsap';
import MinecraftIcon from './MinecraftIcon.vue';
import UiIcon from './UiIcon.vue';
import HungerBar from './HungerBar.vue';
import { formatSlotName } from '../utils/minecraftIcons';

const props = defineProps({
  recipes: { type: Array, required: true }
});

defineEmits(['select-recipe']);

const grid = ref(Array(9).fill(null));
const dragOverIndex = ref(null);
const selectedIngredient = ref(null);
const resultBoxRef = ref(null);

const availableIngredients = computed(() => {
  const set = new Set();
  for (const r of props.recipes) {
    for (const slot of r.minecraftGrid || []) {
      if (slot) set.add(slot);
    }
  }
  return Array.from(set).sort();
});

const isGridEmpty = computed(() => grid.value.every((s) => !s));

function trimShape(arr) {
  let minR = 3, maxR = -1, minC = 3, maxC = -1;
  for (let i = 0; i < 9; i++) {
    if (arr[i]) {
      const r = Math.floor(i / 3);
      const c = i % 3;
      if (r < minR) minR = r;
      if (r > maxR) maxR = r;
      if (c < minC) minC = c;
      if (c > maxC) maxC = c;
    }
  }
  if (maxR === -1) return '';
  const rows = [];
  for (let r = minR; r <= maxR; r++) {
    const cols = [];
    for (let c = minC; c <= maxC; c++) {
      cols.push(arr[r * 3 + c] || '');
    }
    rows.push(cols.join(','));
  }
  return rows.join(';');
}

const matchedRecipe = computed(() => {
  if (isGridEmpty.value) return null;

  // Correspondance exacte de la forme (permet de décaler une ligne/motif valide, mais refuse les mauvaises formes)
  const currentShape = trimShape(grid.value);
  return props.recipes.find((r) => trimShape(r.minecraftGrid || []) === currentShape) || null;
});

watch(matchedRecipe, async (newMatch) => {
  if (!newMatch || !resultBoxRef.value) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  await nextTick();
  gsap.fromTo(
    resultBoxRef.value,
    { scale: 0.85 },
    { scale: 1, duration: 0.35, ease: 'back.out(1.8)', clearProps: 'transform' }
  );
});

function onDragStart(event, slug) {
  event.dataTransfer.effectAllowed = 'copy';
  event.dataTransfer.setData('text/plain', slug);
  selectedIngredient.value = slug;
}

function onDragLeave(idx) {
  if (dragOverIndex.value === idx) dragOverIndex.value = null;
}

function onDropSlot(event, idx) {
  dragOverIndex.value = null;
  const slug = event.dataTransfer.getData('text/plain') || selectedIngredient.value;
  if (!slug) return;
  const next = [...grid.value];
  next[idx] = slug;
  grid.value = next;
}

function selectOrToggleIngredient(slug) {
  selectedIngredient.value = selectedIngredient.value === slug ? null : slug;
}

function handleSlotClick(idx) {
  const next = [...grid.value];
  if (selectedIngredient.value && !next[idx]) {
    next[idx] = selectedIngredient.value;
  } else if (next[idx]) {
    next[idx] = null;
  } else if (selectedIngredient.value) {
    next[idx] = selectedIngredient.value;
  }
  grid.value = next;
}

function clearGrid() {
  grid.value = Array(9).fill(null);
}

function loadRecipeIntoGrid(recipe) {
  grid.value = (recipe.minecraftGrid || Array(9).fill(null)).map((s) => s || null);
}
</script>

<style scoped>
.craft-page {
  padding-top: 1rem;
}

.craft-page-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  flex-wrap: wrap;
  gap: 1rem;
  margin-bottom: 1.5rem;
}

.craft-page-title {
  margin: 0 0 0.35rem 0;
  font-size: 1.85rem;
  font-weight: 900;
  color: #111827;
}

.craft-page-subtitle {
  margin: 0;
  font-size: 0.95rem;
  color: #4b5563;
}

.clear-btn {
  background: #ffffff;
  border: 2px solid #374151;
  border-radius: 8px;
  padding: 0.5rem 1rem;
  font-weight: 700;
  font-size: 0.9rem;
  color: #1f2937;
  cursor: pointer;
  box-shadow: 0 2px 0 #374151;
}

.clear-btn:disabled {
  opacity: 0.45;
  cursor: not-allowed;
  box-shadow: none;
}

.craft-workspace {
  display: grid;
  grid-template-columns: 1fr 1.25fr;
  gap: 1.5rem;
  align-items: start;
}

@media (max-width: 900px) {
  .craft-workspace {
    grid-template-columns: 1fr;
  }
}

.palette-panel,
.workbench-panel {
  background: #ffffff;
  border: 2px solid #374151;
  border-radius: 14px;
  padding: 1.35rem;
  box-shadow: 0 4px 0 #374151;
}

.palette-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-bottom: 1rem;
}

.panel-title {
  margin: 0;
  font-size: 1.15rem;
  font-weight: 800;
  color: #111827;
}

.selected-hint {
  font-size: 0.82rem;
  color: #b45309;
  background: #fef3c7;
  padding: 0.2rem 0.6rem;
  border-radius: 999px;
  border: 1px solid #f59e0b;
}

.ingredients-palette {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(135px, 1fr));
  gap: 0.65rem;
}

.palette-item {
  display: flex;
  align-items: center;
  gap: 0.55rem;
  background: #f9fafb;
  border: 2px solid #d1d5db;
  border-radius: 8px;
  padding: 0.5rem 0.65rem;
  cursor: grab;
  text-align: left;
  transition: border-color 0.15s ease, background-color 0.15s ease, transform 0.1s ease;
}

.palette-item:hover {
  background: #f3f4f6;
  border-color: #6b7280;
}

.palette-item.is-selected {
  background: #fef3c7;
  border-color: #f59e0b;
}

.palette-item:active {
  cursor: grabbing;
}

.palette-icon {
  font-size: 1.5rem;
  line-height: 1;
}

.palette-label {
  font-size: 0.82rem;
  font-weight: 600;
  color: #1f2937;
  text-transform: capitalize;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.crafting-stage {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 1.75rem;
  padding: 1.25rem;
  background: #e5e7eb;
  border: 2px solid #9ca3af;
  border-radius: 12px;
  margin-bottom: 1.25rem;
  flex-wrap: wrap;
}

.grid-3x3 {
  display: grid;
  grid-template-columns: repeat(3, 68px);
  grid-template-rows: repeat(3, 68px);
  gap: 6px;
  background: #9ca3af;
  padding: 8px;
  border: 3px solid #4b5563;
  border-radius: 6px;
}

.craft-slot {
  background: #d1d5db;
  border: 2px inset #6b7280;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: background-color 0.15s ease, border-color 0.15s ease;
}

.craft-slot:hover,
.craft-slot.is-drag-over {
  background: #fef3c7;
  border-color: #f59e0b;
}

.craft-slot:focus-visible {
  outline: 3px solid #2563eb;
  outline-offset: 2px;
}

.slot-icon {
  font-size: 2.1rem;
}

.craft-arrow {
  font-size: 2rem;
  color: #4b5563;
}

.craft-result-slot {
  width: 84px;
  height: 84px;
  background: #d1d5db;
  border: 3px solid #4b5563;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.craft-result-slot.has-match {
  background: #fffbeb;
  border-color: #f59e0b;
  box-shadow: 0 0 0 4px rgba(245, 158, 11, 0.25);
}

.result-icon {
  font-size: 2.85rem;
}

.result-empty {
  font-size: 1.75rem;
  font-weight: 800;
  color: #9ca3af;
}

.match-card {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 1rem;
  background: #f0fdf4;
  border: 2px solid #16a34a;
  border-radius: 10px;
  padding: 1rem 1.25rem;
}

.match-badge {
  display: inline-block;
  background: #dcfce7;
  color: #15803d;
  font-size: 0.75rem;
  font-weight: 800;
  padding: 0.15rem 0.55rem;
  border-radius: 999px;
  margin-bottom: 0.35rem;
}

.match-title {
  margin: 0 0 0.25rem 0;
  font-size: 1.2rem;
  font-weight: 800;
  color: #111827;
}

.match-meta {
  margin: 0 0 0.5rem 0;
  font-size: 0.85rem;
  color: #4b5563;
}

.open-recipe-btn {
  background: #1f2937;
  color: #ffffff;
  border: 2px solid #111827;
  border-radius: 8px;
  padding: 0.65rem 1.1rem;
  font-weight: 700;
  font-size: 0.9rem;
  cursor: pointer;
  box-shadow: 0 3px 0 #111827;
}

.open-recipe-btn:hover {
  background: #374151;
}

.no-match-box {
  background: #f9fafb;
  border: 1px dashed #d1d5db;
  border-radius: 10px;
  padding: 1rem;
}

.no-match-text {
  margin: 0 0 0.75rem 0;
  font-size: 0.88rem;
  color: #4b5563;
}

.preset-pills {
  display: flex;
  flex-wrap: wrap;
  gap: 0.45rem;
}

.preset-pill {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  background: #ffffff;
  border: 1px solid #d1d5db;
  border-radius: 999px;
  padding: 0.28rem 0.7rem;
  font-size: 0.8rem;
  font-weight: 600;
  color: #1f2937;
  cursor: pointer;
}

.preset-pill:hover {
  background: #f3f4f6;
  border-color: #6b7280;
}
</style>
