<template>
  <section id="nosotros" class="section">
    <div class="shell grid items-center gap-12 lg:grid-cols-[1.02fr_0.98fr] lg:gap-16">
      <div>
        <SectionHeading
          v-reveal
          eyebrow="Nosotros"
          description="Kalypcode diseña y desarrolla soluciones digitales para empresas que quieren avanzar más rápido. Unimos estrategia, diseño de interfaz y desarrollo para construir tecnología clara, útil y sostenible."
        >
          Un estudio de software con
          <span class="serif-accent text-gold-sheen">mirada de producto</span>.
        </SectionHeading>

        <p v-reveal="{ delay: 80 }" class="mt-5 max-w-xl text-[0.95rem] leading-relaxed text-ink/60">
          Trabajamos cerca del negocio, con procesos transparentes y entregas medibles.
          Menos ruido, más resultados.
        </p>

        <ul class="mt-9 grid gap-3 sm:grid-cols-3">
          <li
            v-for="(value, index) in values"
            :key="value.title"
            v-reveal="{ delay: 120 + index * 80 }"
            class="glass-soft rounded-2xl p-4 transition duration-300 hover:-translate-y-1 hover:bg-surface/70"
          >
            <span class="block h-1.5 w-6 rounded-full bg-gold-500" />
            <p class="mt-3 font-display text-sm font-semibold text-ink">{{ value.title }}</p>
            <p class="mt-1 text-xs leading-relaxed text-ink/50">{{ value.text }}</p>
          </li>
        </ul>
      </div>

      <div v-reveal="{ delay: 100 }" class="relative">
        <div
          class="absolute -inset-5 rounded-[3rem] bg-gold-500/12 blur-2xl"
          aria-hidden="true"
        />
        <figure class="relative overflow-hidden rounded-4xl glass p-2 shadow-glass">
          <div class="relative aspect-[16/11] overflow-hidden rounded-[1.6rem] bg-night">
            <video
              ref="videoEl"
              :src="showreelSrc"
              poster="/media/showreel-poster.svg"
              muted
              loop
              playsinline
              preload="none"
              class="h-full w-full object-cover"
              @play="playing = true"
              @pause="playing = false"
              @click="toggle"
            />

            <div
              class="pointer-events-none absolute inset-0 bg-gradient-to-t from-night/80 via-night/10 to-transparent transition-opacity duration-500"
              :class="playing ? 'opacity-0' : 'opacity-100'"
            />

            <div
              class="absolute inset-0 flex flex-col items-center justify-center gap-3 transition-opacity duration-500"
              :class="playing ? 'pointer-events-none opacity-0' : 'opacity-100'"
            >
              <button
                type="button"
                class="grid h-16 w-16 place-items-center rounded-full border border-white/40 bg-white/15 text-paper shadow-gold backdrop-blur-md transition hover:scale-105 hover:border-gold-300/70 hover:text-gold-200"
                :aria-label="playing ? 'Pausar showreel' : 'Reproducir showreel'"
                @click="toggle"
              >
                <i class="pi pi-play translate-x-[1px] text-lg" aria-hidden="true" />
              </button>
              <p class="text-[0.62rem] font-semibold uppercase tracking-[0.3em] text-paper/70">
                Ver showreel
              </p>
            </div>

            <button
              v-if="playing"
              type="button"
              class="absolute bottom-3 right-3 grid h-9 w-9 place-items-center rounded-full border border-white/20 bg-night/50 text-paper backdrop-blur-md transition hover:border-gold-300/60 hover:text-gold-200"
              aria-label="Pausar showreel"
              @click="toggle"
            >
              <i class="pi pi-pause text-xs" aria-hidden="true" />
            </button>
          </div>

          <figcaption
            class="flex items-center justify-between gap-3 px-3 py-3 text-[0.68rem] text-ink/50"
          >
            <span>Showreel de marca · material provisional</span>
            <span class="inline-flex items-center gap-1.5">
              <i class="pi pi-volume-off text-[0.7rem]" aria-hidden="true" />
              Sin sonido
            </span>
          </figcaption>
        </figure>
      </div>
    </div>
  </section>
</template>

<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue'
import SectionHeading from '../ui/SectionHeading.vue'
import { values } from '../../data/site.js'

const showreelSrc = new URL('../../video/KALYPCODE.mp4', import.meta.url).href
const videoEl = ref(null)
const playing = ref(false)
let observer = null

function toggle() {
  if (!videoEl.value) return
  if (videoEl.value.paused) {
    videoEl.value.play().catch(() => {})
  } else {
    videoEl.value.pause()
  }
}

onMounted(() => {
  if (!videoEl.value) return
  observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting && videoEl.value && !videoEl.value.paused) {
          videoEl.value.pause()
        }
      })
    },
    { threshold: 0.2 },
  )
  observer.observe(videoEl.value)
})

onBeforeUnmount(() => observer?.disconnect())
</script>
