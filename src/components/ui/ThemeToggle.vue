<template>
  <button
    type="button"
    class="nav-icon-btn grid h-10 w-10 place-items-center rounded-full text-ink transition"
    :aria-label="label"
    :title="label"
    :aria-pressed="theme === 'dark'"
    @click="toggleTheme"
  >
    <Transition name="theme-icon" mode="out-in">
      <i
        :key="theme"
        :class="theme === 'dark' ? 'pi pi-sun' : 'pi pi-moon'"
        class="text-sm"
        aria-hidden="true"
      />
    </Transition>
  </button>
</template>

<script setup>
import { computed } from 'vue'
import { useTheme } from '../../composables/useTheme.js'

const { theme, toggleTheme } = useTheme()

const label = computed(() =>
  theme.value === 'dark' ? 'Activar modo claro' : 'Activar modo oscuro',
)
</script>

<style scoped>
.theme-icon-enter-active,
.theme-icon-leave-active {
  transition: opacity 0.2s ease, transform 0.25s ease;
}
.theme-icon-enter-from {
  opacity: 0;
  transform: rotate(-40deg) scale(0.7);
}
.theme-icon-leave-to {
  opacity: 0;
  transform: rotate(40deg) scale(0.7);
}

@media (prefers-reduced-motion: reduce) {
  .theme-icon-enter-active,
  .theme-icon-leave-active {
    transition: none;
  }
}
</style>
