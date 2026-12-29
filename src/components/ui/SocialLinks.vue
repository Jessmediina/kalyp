<template>
  <ul class="flex items-center gap-2">
    <li v-for="social in socials" :key="social.label">
      <a
        :href="social.href"
        target="_blank"
        rel="noopener noreferrer"
        class="grid h-10 w-10 place-items-center rounded-full border transition duration-300 hover:-translate-y-0.5"
        :class="
          dark
            ? 'border-white/[0.12] bg-white/5 text-paper/65 hover:border-gold-400/50 hover:text-gold-300'
            : 'border-ink/10 bg-surface/55 text-ink/60 hover:border-gold-500/50 hover:text-ink'
        "
        :aria-label="social.label"
      >
        <i :class="`pi pi-${social.icon}`" class="text-[0.95rem]" aria-hidden="true" />
      </a>
    </li>
  </ul>
</template>

<script setup>
import { socials } from '../../data/site.js'

defineProps({
  dark: { type: Boolean, default: false },
})
</script>
