<template>
  <div
    class="fixed inset-0 z-[80] flex items-end justify-center sm:items-center sm:p-6"
    role="dialog"
    aria-modal="true"
    :aria-labelledby="titleId"
  >
    <div class="absolute inset-0 bg-night/60 backdrop-blur-md" @click="$emit('close')" />

    <div
      ref="panel"
      class="modal-panel relative max-h-[94dvh] w-full max-w-3xl overflow-y-auto rounded-t-4xl glass-dark text-paper shadow-2xl sm:rounded-4xl"
    >
      <button
        ref="closeBtn"
        type="button"
        class="absolute right-4 top-4 z-10 grid h-10 w-10 place-items-center rounded-full border border-white/15 bg-night/50 text-paper backdrop-blur-md transition hover:border-gold-400/60 hover:text-gold-300"
        aria-label="Cerrar detalles del proyecto"
        @click="$emit('close')"
      >
        <i class="pi pi-times text-sm" aria-hidden="true" />
      </button>

      <div class="relative aspect-[16/9] overflow-hidden">
        <ProjectCover :variant="project.cover" :alt="`Ilustración del proyecto ${project.title}`" />
        <div class="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0b0b0c] via-transparent to-transparent" />
        <span class="absolute left-5 top-5 tag tag-dark">Contenido provisional</span>
      </div>

      <div class="relative -mt-10 px-6 pb-8 sm:px-9 sm:pb-10">
        <h3 :id="titleId" class="font-display text-2xl font-semibold sm:text-3xl">
          {{ project.title }}
        </h3>
        <p class="mt-2 text-sm text-paper/60">{{ project.tagline }}</p>

        <div class="mt-4 flex flex-wrap gap-2">
          <span v-for="tag in project.tags" :key="tag" class="tag tag-dark">{{ tag }}</span>
        </div>

        <p class="mt-6 text-sm leading-relaxed text-paper/70">{{ project.description }}</p>

        <div class="mt-7 rounded-2xl border border-white/10 bg-white/[0.035] p-5">
          <p class="text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-gold-300/80">
            Alcance del proyecto
          </p>
          <ul class="mt-3 space-y-2.5">
            <li
              v-for="item in project.scope"
              :key="item"
              class="flex items-start gap-3 text-sm text-paper/65"
            >
              <i class="pi pi-check mt-0.5 text-[0.65rem] text-gold-400" aria-hidden="true" />
              <span>{{ item }}</span>
            </li>
          </ul>
        </div>

        <p class="mt-5 text-[0.7rem] leading-relaxed text-paper/45">
          {{ projectDisclaimer }}
        </p>

        <div class="mt-7 flex flex-col gap-3 sm:flex-row">
          <button type="button" class="btn btn-gold w-full sm:w-auto" @click="requestSimilar">
            Quiero algo similar
            <i class="pi pi-arrow-up-right" aria-hidden="true" />
          </button>
          <button type="button" class="btn btn-glass w-full sm:w-auto" @click="$emit('close')">
            Seguir explorando
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue'
import ProjectCover from './ProjectCover.vue'
import { projectDisclaimer } from '../../data/site.js'
import { useContactIntent } from '../../composables/useContactIntent.js'
import { scrollToId } from '../../utils/scroll.js'

const props = defineProps({
  project: { type: Object, required: true },
})
const emit = defineEmits(['close'])

const { requestSubject } = useContactIntent()
const panel = ref(null)
const closeBtn = ref(null)
const titleId = `project-title-${props.project.id}`
let previousFocus = null

function requestSimilar() {
  requestSubject(`Proyecto similar a: ${props.project.title}`)
  emit('close')
  window.setTimeout(() => scrollToId('contacto'), 80)
}

function onKeydown(event) {
  if (event.key === 'Escape') {
    event.stopPropagation()
    emit('close')
    return
  }
  if (event.key !== 'Tab' || !panel.value) return

  const focusables = panel.value.querySelectorAll(
    'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])',
  )
  if (!focusables.length) return

  const first = focusables[0]
  const last = focusables[focusables.length - 1]

  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault()
    last.focus()
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault()
    first.focus()
  }
}

onMounted(() => {
  previousFocus = document.activeElement
  document.body.style.overflow = 'hidden'
  window.addEventListener('keydown', onKeydown)
  closeBtn.value?.focus()
})

onBeforeUnmount(() => {
  document.body.style.overflow = ''
  window.removeEventListener('keydown', onKeydown)
  if (previousFocus instanceof HTMLElement) previousFocus.focus()
})
</script>
