<template>
  <div :class="[align === 'center' ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl']">
    <p v-if="eyebrow" class="eyebrow" :class="light && 'eyebrow--light'">
      {{ eyebrow }}
    </p>
    <h2
      class="mt-5 font-display font-semibold leading-[1.05] text-[clamp(2rem,4.4vw,3.35rem)]"
      :class="light ? 'text-paper' : 'text-ink'"
    >
      <slot />
    </h2>
    <p
      v-if="description || $slots.description"
      class="mt-5 text-[0.98rem] leading-relaxed sm:text-base"
      :class="light ? 'text-paper/65' : 'text-ink/60'"
    >
      <slot name="description">{{ description }}</slot>
    </p>
  </div>
</template>

<script setup>
defineProps({
  eyebrow: { type: String, default: '' },
  description: { type: String, default: '' },
  align: { type: String, default: 'left' },
  light: { type: Boolean, default: false },
})
</script>
