<template>
  <svg
    viewBox="0 0 24 24"
    class="ui-icon"
    fill="none"
    stroke="currentColor"
    stroke-width="2"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
  >
    <polygon
      v-if="name === 'star'"
      points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"
      fill="currentColor"
    />
    <template v-else-if="name === 'search'">
      <circle cx="11" cy="11" r="7" />
      <line x1="20" y1="20" x2="16.65" y2="16.65" />
    </template>
    <path
      v-else-if="name === 'flame'"
      d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"
      fill="currentColor"
    />
    <template v-else-if="name === 'furnace'">
      <rect x="3" y="4" width="18" height="16" rx="2" />
      <path d="M7 16h10" />
      <path d="M8 10h8" />
    </template>
    <template v-else-if="name === 'clock'">
      <circle cx="12" cy="12" r="9" />
      <polyline points="12 7 12 12 15.5 14" />
    </template>
    <template v-else-if="name === 'hammer'">
      <path d="M15 12l-8.5 8.5c-.83.83-2.17.83-3 0 0 0 0 0 0 0a2.12 2.12 0 0 1 0-3L12 9" />
      <path d="M17.64 15L22 10.64" />
      <path d="M20.91 11.7l-1.25-1.25c-.6-.6-.93-1.4-.93-2.25v-.86L16.01 4.6a5.56 5.56 0 0 0-3.94-1.64H9l.92.82A6.18 6.18 0 0 1 12 8.4v1.56l2 2h2.47l2.26 1.91" />
    </template>
    <polygon
      v-else-if="name === 'play'"
      points="6 4 20 12 6 20 6 4"
      fill="currentColor"
    />
    <template v-else-if="name === 'pause'">
      <rect x="6" y="4" width="4" height="16" fill="currentColor" />
      <rect x="14" y="4" width="4" height="16" fill="currentColor" />
    </template>
    <polygon
      v-else-if="name === 'reverse'"
      points="19 4 5 12 19 20 19 4"
      fill="currentColor"
    />
    <rect
      v-else-if="name === 'stop'"
      x="5"
      y="5"
      width="14"
      height="14"
      rx="1"
      fill="currentColor"
    />
    <template v-else-if="name === 'arrow-right'">
      <line x1="5" y1="12" x2="19" y2="12" />
      <polyline points="13 6 19 12 13 18" />
    </template>
    <polyline
      v-else-if="name === 'chevron-down'"
      points="6 9 12 15 18 9"
    />
    <polyline
      v-else-if="name === 'check'"
      points="20 6 9 17 4 12"
    />
  </svg>
</template>

<script setup>
defineProps({
  name: { type: String, required: true }
});
</script>

<style scoped>
.ui-icon {
  width: 1em;
  height: 1em;
  display: inline-block;
  vertical-align: -0.15em;
  flex-shrink: 0;
}
</style>
