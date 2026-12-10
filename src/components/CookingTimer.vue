<!-- src/components/CookingTimer.vue -->
<template>
  <div ref="timerCardRef" class="timer-card">
    <div class="timer-left">
      <!-- Cible du tween GSAP gérée par template ref -->
      <div
        ref="furnaceRef"
        class="furnace-badge"
        :class="{ 'is-running': isRunning }"
      >
        <span class="furnace-icon" aria-hidden="true">
          <UiIcon :name="isRunning ? 'flame' : 'furnace'" />
        </span>
      </div>

      <div class="timer-info">
        <h4 class="timer-title">
          Fourneau de cuisson
          <span v-if="isRunning" class="status-pill">Actif</span>
        </h4>
        <p class="timer-display" aria-live="polite">{{ formattedTime }}</p>
      </div>
    </div>

    <div class="timer-actions">
      <button
        type="button"
        class="timer-btn primary"
        @click="toggleTimer"
      >
        <UiIcon :name="isRunning ? 'pause' : 'play'" />
        {{ isRunning ? 'Pause' : 'Démarrer' }}
      </button>

      <button
        type="button"
        class="timer-btn secondary"
        :disabled="remainingSeconds === totalSeconds && !isRunning"
        @click="resetTimer"
      >
        ↺ Reset
      </button>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch, onMounted, onUnmounted } from 'vue';
import gsap from 'gsap';
import UiIcon from './UiIcon.vue';

const props = defineProps({
  minutes: {
    type: Number,
    default: 30
  }
});

// Template refs pour cibler les éléments DOM dans Vue 3
const timerCardRef = ref(null);
const furnaceRef = ref(null);

const totalSeconds = computed(() => props.minutes * 60);
const remainingSeconds = ref(totalSeconds.value);
const isRunning = ref(false);

let intervalId = null;
let ctx = null;
let pulseTween = null;

// Format MM:SS
const formattedTime = computed(() => {
  const mins = Math.floor(remainingSeconds.value / 60);
  const secs = remainingSeconds.value % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
});

// Initialiser le contexte GSAP une fois le DOM monté
onMounted(() => {
  ctx = gsap.context(() => {}, timerCardRef.value);
});

// Nettoyage obligatoire au démontage du composant (Issue #4)
onUnmounted(() => {
  if (intervalId) clearInterval(intervalId);
  if (ctx) ctx.revert(); // Tue tous les tweens et remet les styles propres
});

// Réinitialiser si on change de recette
watch(() => props.minutes, (newVal) => {
  stopTimer();
  remainingSeconds.value = newVal * 60;
});

function toggleTimer() {
  if (isRunning.value) {
    stopTimer();
  } else {
    startTimer();
  }
}

function startTimer() {
  if (remainingSeconds.value <= 0) {
    remainingSeconds.value = totalSeconds.value;
  }

  isRunning.value = true;

  // Décompte du chrono
  intervalId = setInterval(() => {
    if (remainingSeconds.value > 0) {
      remainingSeconds.value--;
    } else {
      stopTimer();
    }
  }, 1000);

  // =========================================================================
  // TWEEN GSAP (Semaine 4)
  // Justification UX : Informe le cuisinier par une pulsation lumineuse de
  // braise que le minuteur est actif, sans l'obliger à lire les secondes de près.
  // =========================================================================
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!prefersReduced && furnaceRef.value && ctx) {
    ctx.add(() => {
      // Éviter les doublons en cas de clics rapides
      if (pulseTween) pulseTween.kill();

      pulseTween = gsap.to(furnaceRef.value, {
        scale: 1.12,
        boxShadow: '0 0 18px rgba(249, 115, 22, 0.75)',
        duration: 0.65,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut'
      });
    });
  }
}

function stopTimer() {
  isRunning.value = false;
  if (intervalId) {
    clearInterval(intervalId);
    intervalId = null;
  }

  if (pulseTween) {
    pulseTween.kill();
    pulseTween = null;
  }

  // Retour doux à l'état normal via un tween de remise à zéro
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!prefersReduced && furnaceRef.value && ctx) {
    ctx.add(() => {
      gsap.to(furnaceRef.value, {
        scale: 1,
        boxShadow: '0 0 0 rgba(249, 115, 22, 0)',
        duration: 0.25,
        ease: 'power2.out'
      });
    });
  }
}

function resetTimer() {
  stopTimer();
  remainingSeconds.value = totalSeconds.value;
}
</script>

<style scoped>
.timer-card {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 1rem;
  background: #f9fafb;
  border: 2px solid #374151;
  border-radius: 10px;
  padding: 1rem 1.25rem;
  margin-bottom: 1.5rem;
}

.timer-left {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.furnace-badge {
  width: 48px;
  height: 48px;
  border-radius: 10px;
  background: #e5e7eb;
  border: 2px solid #374151;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.5rem;
  transition: background-color 0.2s ease, border-color 0.2s ease;
}

.furnace-badge.is-running {
  background: #ffedd5;
  border-color: #ea580c;
}

.timer-title {
  margin: 0 0 0.2rem 0;
  font-size: 0.9rem;
  color: #374151;
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.status-pill {
  background: #ea580c;
  color: #ffffff;
  font-size: 0.7rem;
  padding: 0.1rem 0.45rem;
  border-radius: 999px;
  text-transform: uppercase;
}

.timer-display {
  margin: 0;
  font-size: 1.4rem;
  font-weight: 800;
  font-variant-numeric: tabular-nums;
  color: #111827;
}

.timer-actions {
  display: flex;
  gap: 0.5rem;
}

.timer-btn {
  border: 2px solid #374151;
  border-radius: 6px;
  padding: 0.45rem 0.85rem;
  font-size: 0.85rem;
  font-weight: 700;
  cursor: pointer;
  box-shadow: 0 2px 0 #374151;
}

.timer-btn.primary {
  background: #1f2937;
  color: #ffffff;
}

.timer-btn.secondary {
  background: #ffffff;
  color: #374151;
}

.timer-btn:disabled {
  opacity: 0.45;
  cursor: not-allowed;
}

.timer-btn:focus-visible {
  outline: 3px solid #2563eb;
  outline-offset: 2px;
}
</style>