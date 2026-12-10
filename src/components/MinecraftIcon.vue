<template>
  <svg
    :viewBox="'0 0 16 16'"
    class="mc-icon"
    shape-rendering="crispEdges"
    aria-hidden="true"
  >
    <!-- Gâteau Minecraft -->
    <template v-if="resolved === 'minecraft-cake'">
      <rect x="2" y="7" width="12" height="7" fill="#d97706" />
      <rect x="2" y="10" width="12" height="2" fill="#92400e" />
      <rect x="2" y="6" width="12" height="3" fill="#f8fafc" />
      <rect x="4" y="9" width="2" height="1" fill="#f8fafc" />
      <rect x="9" y="9" width="2" height="1" fill="#f8fafc" />
      <rect x="4" y="6" width="2" height="1" fill="#ef4444" />
      <rect x="8" y="7" width="2" height="1" fill="#ef4444" />
      <rect x="11" y="6" width="1" height="1" fill="#ef4444" />
      <rect x="7" y="3" width="2" height="3" fill="#fde047" />
      <rect x="7" y="1" width="2" height="2" fill="#f97316" />
    </template>

    <!-- Ragoût / Soupe (suspicious-stew, rabbit-stew, beetroot-soup, bowl) -->
    <template v-else-if="resolved === 'suspicious-stew' || resolved === 'rabbit-stew' || resolved === 'beetroot-soup' || resolved === 'bowl'">
      <rect x="2" y="8" width="12" height="4" fill="#92400e" />
      <rect x="4" y="12" width="8" height="2" fill="#78350f" />
      <rect x="3" y="7" width="10" height="2" fill="#b45309" />
      <template v-if="resolved === 'suspicious-stew'">
        <rect x="4" y="7" width="8" height="2" fill="#a855f7" />
        <rect x="5" y="6" width="2" height="1" fill="#ef4444" />
        <rect x="9" y="6" width="2" height="1" fill="#fde047" />
      </template>
      <template v-else-if="resolved === 'rabbit-stew'">
        <rect x="4" y="7" width="8" height="2" fill="#ea580c" />
        <rect x="5" y="6" width="2" height="1" fill="#f97316" />
        <rect x="9" y="6" width="2" height="1" fill="#78350f" />
      </template>
      <template v-else-if="resolved === 'beetroot-soup'">
        <rect x="4" y="7" width="8" height="2" fill="#be123c" />
        <rect x="6" y="6" width="3" height="1" fill="#fb7185" />
      </template>
    </template>

    <!-- Tarte à la citrouille -->
    <template v-else-if="resolved === 'pumpkin-pie'">
      <rect x="2" y="9" width="12" height="4" fill="#d97706" />
      <rect x="3" y="7" width="10" height="3" fill="#f97316" />
      <rect x="5" y="6" width="6" height="2" fill="#fb923c" />
      <rect x="7" y="5" width="2" height="2" fill="#f8fafc" />
    </template>

    <!-- Pomme dorée / Pomme -->
    <template v-else-if="resolved === 'golden-apple' || resolved === 'apple'">
      <rect x="7" y="2" width="2" height="2" fill="#78350f" />
      <rect x="9" y="2" width="2" height="2" fill="#22c55e" />
      <rect x="4" y="4" width="8" height="9" :fill="resolved === 'golden-apple' ? '#facc15' : '#ef4444'" />
      <rect x="3" y="5" width="10" height="6" :fill="resolved === 'golden-apple' ? '#eab308' : '#dc2626'" />
      <rect x="5" y="5" width="2" height="3" :fill="resolved === 'golden-apple' ? '#fef08a' : '#fca5a5'" />
    </template>

    <!-- Cookie au chocolat -->
    <template v-else-if="resolved === 'chocolate-cookie'">
      <rect x="3" y="3" width="10" height="10" fill="#d97706" />
      <rect x="2" y="5" width="12" height="6" fill="#d97706" />
      <rect x="5" y="2" width="6" height="12" fill="#d97706" />
      <rect x="5" y="5" width="2" height="2" fill="#451a03" />
      <rect x="9" y="6" width="2" height="2" fill="#451a03" />
      <rect x="6" y="9" width="2" height="2" fill="#451a03" />
      <rect x="10" y="10" width="1" height="1" fill="#451a03" />
    </template>

    <!-- Pain de villageois -->
    <template v-else-if="resolved === 'villager-bread'">
      <rect x="2" y="6" width="12" height="6" fill="#b45309" />
      <rect x="3" y="5" width="10" height="5" fill="#d97706" />
      <rect x="5" y="5" width="2" height="2" fill="#fef3c7" />
      <rect x="9" y="5" width="2" height="2" fill="#fef3c7" />
    </template>

    <!-- Carotte / Carotte dorée -->
    <template v-else-if="resolved === 'golden-carrot' || resolved === 'carrot'">
      <rect x="10" y="2" width="4" height="3" fill="#22c55e" />
      <rect x="8" y="4" width="4" height="4" :fill="resolved === 'golden-carrot' ? '#facc15' : '#f97316'" />
      <rect x="6" y="6" width="4" height="4" :fill="resolved === 'golden-carrot' ? '#eab308' : '#ea580c'" />
      <rect x="4" y="8" width="4" height="4" :fill="resolved === 'golden-carrot' ? '#facc15' : '#f97316'" />
      <rect x="2" y="11" width="3" height="3" :fill="resolved === 'golden-carrot' ? '#ca8a04' : '#c2410c'" />
    </template>

    <!-- Pastèque / Pastèque scintillante -->
    <template v-else-if="resolved === 'glistering-melon' || resolved === 'melon_slice'">
      <rect x="2" y="9" width="12" height="3" fill="#16a34a" />
      <rect x="3" y="7" width="10" height="3" fill="#f43f5e" />
      <rect x="5" y="5" width="6" height="2" fill="#fb7185" />
      <rect x="6" y="7" width="1" height="1" fill="#111827" />
      <rect x="9" y="8" width="1" height="1" fill="#111827" />
      <rect v-if="resolved === 'glistering-melon'" x="11" y="3" width="2" height="2" fill="#fef08a" />
    </template>

    <!-- Seau de lait -->
    <template v-else-if="resolved === 'milk_bucket'">
      <rect x="4" y="3" width="8" height="2" fill="#f8fafc" />
      <rect x="3" y="5" width="10" height="8" fill="#94a3b8" />
      <rect x="4" y="5" width="8" height="3" fill="#ffffff" />
      <rect x="5" y="13" width="6" height="1" fill="#64748b" />
    </template>

    <!-- Sucre -->
    <template v-else-if="resolved === 'sugar'">
      <rect x="4" y="5" width="8" height="7" fill="#e2e8f0" />
      <rect x="5" y="4" width="6" height="6" fill="#ffffff" />
      <rect x="6" y="7" width="4" height="3" fill="#f1f5f9" />
    </template>

    <!-- Œuf -->
    <template v-else-if="resolved === 'egg'">
      <rect x="5" y="3" width="6" height="10" fill="#fef3c7" />
      <rect x="4" y="5" width="8" height="7" fill="#fde68a" />
      <rect x="6" y="4" width="2" height="3" fill="#ffffff" />
    </template>

    <!-- Blé -->
    <template v-else-if="resolved === 'wheat'">
      <rect x="7" y="9" width="2" height="5" fill="#ca8a04" />
      <rect x="5" y="3" width="2" height="6" fill="#eab308" />
      <rect x="9" y="3" width="2" height="6" fill="#eab308" />
      <rect x="7" y="2" width="2" height="7" fill="#facc15" />
    </template>

    <!-- Champignon rouge / brun -->
    <template v-else-if="resolved === 'red_mushroom' || resolved === 'brown_mushroom'">
      <rect x="6" y="8" width="4" height="6" fill="#fef3c7" />
      <rect x="3" y="4" width="10" height="5" :fill="resolved === 'red_mushroom' ? '#dc2626' : '#92400e'" />
      <rect x="5" y="3" width="6" height="2" :fill="resolved === 'red_mushroom' ? '#ef4444' : '#b45309'" />
      <template v-if="resolved === 'red_mushroom'">
        <rect x="4" y="5" width="2" height="2" fill="#ffffff" />
        <rect x="9" y="4" width="2" height="2" fill="#ffffff" />
      </template>
    </template>

    <!-- Bleuet (cornflower) -->
    <template v-else-if="resolved === 'cornflower'">
      <rect x="7" y="8" width="2" height="6" fill="#16a34a" />
      <rect x="4" y="3" width="8" height="5" fill="#2563eb" />
      <rect x="6" y="2" width="4" height="7" fill="#3b82f6" />
      <rect x="7" y="4" width="2" height="2" fill="#1e3a8a" />
    </template>

    <!-- Lingot / Pépite d'or -->
    <template v-else-if="resolved === 'gold_ingot' || resolved === 'gold_nugget'">
      <rect x="3" y="6" width="10" height="5" fill="#ca8a04" />
      <rect x="4" y="5" width="8" height="4" fill="#facc15" />
      <rect x="5" y="6" width="4" height="1" fill="#fef08a" />
    </template>

    <!-- Citrouille -->
    <template v-else-if="resolved === 'pumpkin'">
      <rect x="7" y="2" width="2" height="2" fill="#16a34a" />
      <rect x="3" y="4" width="10" height="9" fill="#ea580c" />
      <rect x="5" y="4" width="2" height="9" fill="#f97316" />
      <rect x="9" y="4" width="2" height="9" fill="#f97316" />
    </template>

    <!-- Fèves de cacao -->
    <template v-else-if="resolved === 'cocoa_beans'">
      <rect x="4" y="4" width="8" height="8" fill="#78350f" />
      <rect x="5" y="5" width="4" height="5" fill="#92400e" />
      <rect x="7" y="6" width="2" height="4" fill="#451a03" />
    </template>

    <!-- Lapin cuit -->
    <template v-else-if="resolved === 'cooked_rabbit'">
      <rect x="4" y="5" width="8" height="6" fill="#b45309" />
      <rect x="5" y="6" width="5" height="4" fill="#d97706" />
      <rect x="11" y="9" width="3" height="2" fill="#f8fafc" />
    </template>

    <!-- Pomme de terre cuite -->
    <template v-else-if="resolved === 'baked_potato'">
      <rect x="3" y="5" width="10" height="6" fill="#ca8a04" />
      <rect x="4" y="4" width="8" height="6" fill="#eab308" />
      <rect x="6" y="6" width="2" height="1" fill="#a16207" />
    </template>

    <!-- Betterave -->
    <template v-else-if="resolved === 'beetroot'">
      <rect x="6" y="2" width="4" height="3" fill="#16a34a" />
      <rect x="4" y="5" width="8" height="6" fill="#be123c" />
      <rect x="6" y="11" width="4" height="3" fill="#9f1239" />
    </template>

    <!-- Fallback bloc / coffre -->
    <template v-else>
      <rect x="2" y="2" width="12" height="12" fill="#b45309" />
      <rect x="3" y="3" width="10" height="10" fill="#d97706" />
      <rect x="2" y="7" width="12" height="2" fill="#78350f" />
      <rect x="7" y="6" width="2" height="3" fill="#e2e8f0" />
    </template>
  </svg>
</template>

<script setup>
import { computed } from 'vue';

const props = defineProps({
  name: { type: String, required: true }
});

const KNOWN = new Set([
  'minecraft-cake',
  'suspicious-stew',
  'pumpkin-pie',
  'golden-apple',
  'chocolate-cookie',
  'villager-bread',
  'rabbit-stew',
  'beetroot-soup',
  'golden-carrot',
  'glistering-melon',
  'milk_bucket',
  'sugar',
  'egg',
  'wheat',
  'bowl',
  'red_mushroom',
  'brown_mushroom',
  'cornflower',
  'apple',
  'gold_ingot',
  'gold_nugget',
  'pumpkin',
  'cocoa_beans',
  'cooked_rabbit',
  'carrot',
  'baked_potato',
  'beetroot',
  'melon_slice'
]);

const resolved = computed(() => {
  const key = (props.name || '').trim().toLowerCase().replace(/\s+/g, '_');
  if (KNOWN.has(key)) return key;
  if (key.includes('cake')) return 'minecraft-cake';
  if (key.includes('stew')) return 'suspicious-stew';
  if (key.includes('pie')) return 'pumpkin-pie';
  if (key.includes('apple')) return 'golden-apple';
  if (key.includes('bread')) return 'villager-bread';
  return 'crate';
});
</script>

<style scoped>
.mc-icon {
  width: 1em;
  height: 1em;
  display: inline-block;
  vertical-align: -0.15em;
  flex-shrink: 0;
}
</style>
