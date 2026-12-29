<template>
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="1.55"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
    class="h-6 w-6"
  >
    <g v-if="name === 'browser'">
      <rect x="3" y="4" width="18" height="16" rx="3" />
      <path d="M3 9h18" />
      <path d="M6.4 6.6h.01M8.9 6.6h.01" />
      <path d="M7 13h6M7 16.5h9" />
    </g>
    <g v-else-if="name === 'phone'">
      <rect x="7" y="2.5" width="10" height="19" rx="3" />
      <path d="M10.6 5.3h2.8" />
      <path d="M11 18.4h2" />
      <path d="M10 9.5h4M10 12.5h2.5" />
    </g>
    <g v-else-if="name === 'layers'">
      <path d="m12 3 8.5 4.7L12 12.4 3.5 7.7 12 3Z" />
      <path d="m3.5 12 8.5 4.7L20.5 12" />
      <path d="m3.5 16.3 8.5 4.7 8.5-4.7" />
    </g>
    <g v-else-if="name === 'workflow'">
      <rect x="3" y="3.5" width="6" height="5" rx="1.6" />
      <rect x="15" y="3.5" width="6" height="5" rx="1.6" />
      <rect x="9" y="15.5" width="6" height="5" rx="1.6" />
      <path d="M6 8.5v3.2a1.8 1.8 0 0 0 1.8 1.8H12M18 8.5v3.2a1.8 1.8 0 0 1-1.8 1.8H12V15.5" />
    </g>
    <g v-else-if="name === 'building'">
      <path d="M4 20.5V7.2L12 3l8 4.2v13.3" />
      <path d="M4 20.5h16" />
      <path d="M9 20.5v-4h6v4" />
      <path d="M9 9h1.5M13.5 9H15M9 12.5h1.5M13.5 12.5H15" />
    </g>
    <g v-else-if="name === 'search'">
      <circle cx="10.5" cy="10.5" r="6.5" />
      <path d="m15.4 15.4 4.6 4.6" />
      <path d="M8 12.5v-2M10.5 12.5V8.5M13 12.5v-3" />
    </g>
    <g v-else>
      <rect x="3" y="4" width="18" height="16" rx="3" />
      <path d="M3 9h18" />
    </g>
  </svg>
</template>

<script setup>
defineProps({
  name: { type: String, default: 'browser' },
})
</script>
