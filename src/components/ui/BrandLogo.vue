<template>
  <span
    class="inline-flex select-none items-center leading-none"
    :class="gapClass"
    role="img"
    aria-label="Kalypcode"
  >
    <svg
      :width="markSize"
      :height="markSize"
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      class="shrink-0"
    >
      <defs>
        <linearGradient :id="`${uid}-gold`" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#f7dd8b" />
          <stop offset="0.5" stop-color="#e8b923" />
          <stop offset="1" stop-color="#c9971c" />
        </linearGradient>
      </defs>
      <rect
        width="64"
        height="64"
        rx="17"
        :class="variant === 'light' ? 'logo-mark logo-mark--light' : 'logo-mark'"
        :stroke="variant === 'light' ? 'rgba(255,255,255,0.16)' : 'rgba(11,11,12,0.06)'"
        stroke-width="2"
      />
      <path
        d="M24 17v30"
        fill="none"
        :stroke="`url(#${uid}-gold)`"
        stroke-width="5.6"
        stroke-linecap="round"
      />
      <path
        d="M42.5 17 26.8 32l15.7 15"
        fill="none"
        :stroke="`url(#${uid}-gold)`"
        stroke-width="5.6"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <circle cx="46" cy="46" r="3" fill="#f7dd8b" />
    </svg>
    <span
      class="font-display font-extrabold"
      :class="[wordClass, variant === 'light' ? 'text-paper' : 'text-ink']"
      aria-hidden="true"
    >
      KALYP<span class="text-gold-500">CODE</span>
    </span>
  </span>
</template>

<script setup>
import { computed, useId } from 'vue'

const props = defineProps({
  size: { type: String, default: 'md' },
  variant: { type: String, default: 'dark' },
})

const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')

const markSize = computed(() => ({ sm: 26, md: 32, lg: 44 })[props.size] ?? 32)
const wordClass = computed(
  () => ({ sm: 'text-[0.95rem] tracking-[-0.03em]', md: 'text-[1.05rem] tracking-[-0.04em]', lg: 'text-[1.5rem] tracking-[-0.045em]' })[props.size],
)
const gapClass = computed(() => ({ sm: 'gap-2', md: 'gap-2.5', lg: 'gap-3' })[props.size])
</script>

<style scoped>
.logo-mark {
  fill: #0b0b0c;
}
:global(html.dark .logo-mark) {
  fill: #f2f1ec;
}
:global(html.dark .logo-mark--light) {
  fill: #0b0b0c;
}
</style>
