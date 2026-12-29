<template>
  <section id="proyectos" class="section">
    <div class="shell">
      <div class="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <SectionHeading
          v-reveal
          eyebrow="Proyectos"
          description="Una selección de conceptos y proyectos de muestra que reflejan nuestra forma de trabajar."
        >
          Ideas que se convierten en
          <span class="serif-accent text-gold-sheen">productos</span>.
        </SectionHeading>

        <span v-reveal="{ delay: 80 }" class="chip self-start lg:self-auto">
          <span class="dot" />
          Selección de muestra
        </span>
      </div>

      <div
        v-reveal="{ delay: 120 }"
        class="mt-10"
        @mouseenter="pause"
        @mouseleave="resume"
        @focusin="pause"
        @focusout="onFocusOut"
      >
        <div class="carousel-stage">
          <button type="button" class="carousel-nav carousel-nav--prev" aria-label="Proyecto anterior" @click="prev">
            <i class="pi pi-arrow-left" aria-hidden="true" />
          </button>

          <div class="carousel-viewport">
            <div class="carousel-track" aria-live="off">
              <article
                v-for="(project, index) in projects"
                :key="project.id + '-' + index"
                class="carousel-slide group cursor-pointer overflow-hidden rounded-4xl glass p-2"
                :class="{ 'is-active': offset(index) === 0, 'is-side': Math.abs(offset(index)) === 1, 'is-hidden-slide': Math.abs(offset(index)) > 1 }"
                :style="slideStyle(index)"
                :aria-hidden="Math.abs(offset(index)) > 1 ? 'true' : undefined"
                @click="handleSlideClick(index, project)"
              >
                <div class="relative aspect-[4/3] overflow-hidden rounded-[1.45rem] sm:aspect-[16/10]">
                  <ProjectCover
                    :variant="project.cover"
                    :alt="`Ilustración del proyecto ${project.title}`"
                    class="h-full w-full transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                  <span class="tag tag-overlay absolute left-3 top-3">Proyecto de muestra</span>
                  <span
                    class="absolute right-3 top-3 grid h-9 w-9 translate-y-1 place-items-center rounded-full glass text-ink opacity-0 transition duration-500 group-hover:translate-y-0 group-hover:opacity-100"
                  >
                    <i class="pi pi-arrow-up-right text-[0.65rem]" aria-hidden="true" />
                  </span>
                  <div
                    class="pointer-events-none absolute inset-0 bg-gradient-to-t from-night/30 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                  />
                </div>

                <div class="px-3 pb-3 pt-4 sm:px-4 sm:pb-4">
                  <div class="flex flex-wrap gap-1.5">
                    <span v-for="tag in project.tags" :key="tag" class="tag">{{ tag }}</span>
                  </div>
                  <h3 class="mt-3 font-display text-lg font-semibold text-ink sm:text-xl">
                    {{ project.title }}
                  </h3>
                  <p class="mt-1.5 text-sm leading-relaxed text-ink/60">
                    {{ project.tagline }}
                  </p>
                  <span
                    class="mt-4 inline-flex items-center gap-2 text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-ink/60 transition group-hover:text-ink"
                  >
                    Ver detalle
                    <i class="pi pi-arrow-right text-[0.65rem]" aria-hidden="true" />
                  </span>
                </div>
              </article>
            </div>
          </div>

          <button type="button" class="carousel-nav carousel-nav--next" aria-label="Proyecto siguiente" @click="next">
            <i class="pi pi-arrow-right" aria-hidden="true" />
          </button>
        </div>

        <div class="mt-6 flex items-center justify-center gap-2.5" aria-label="Navegación de proyectos">
          <button
            v-for="(project, index) in projects"
            :key="'dot-' + index"
            type="button"
            class="carousel-dot"
            :class="index === current ? 'is-active' : ''"
            :aria-label="`Ir al proyecto ${index + 1}`"
            :aria-current="index === current ? 'true' : undefined"
            @click="goTo(index)"
          />
        </div>
      </div>
    </div>

    <Transition name="modal">
      <ProjectModal v-if="selected" :project="selected" @close="selected = null" />
    </Transition>
  </section>
</template>

<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue'
import SectionHeading from '../ui/SectionHeading.vue'
import ProjectCover from '../ui/ProjectCover.vue'
import ProjectModal from '../ui/ProjectModal.vue'
import { projects } from '../../data/site.js'

const selected = ref(null)
const current = ref(0)
const hovering = ref(false)
let timer = null
const prevOffsets = {}

function normalizeOffset(index) {
  const total = projects.length
  let diff = index - current.value
  if (diff > total / 2) diff -= total
  if (diff < -total / 2) diff += total
  return diff
}

function offset(index) {
  return normalizeOffset(index)
}

function slideStyle(index) {
  const off = normalizeOffset(index)
  const abs = Math.abs(off)
  const prev = prevOffsets[index]
  const wrapped = prev !== undefined && Math.abs(off - prev) > 1.5
  prevOffsets[index] = off

  const isMobile = typeof window !== 'undefined' && window.innerWidth < 768
  let translateX = off * 62
  let scale = off === 0 ? 1 : 0.82
  let opacity = off === 0 ? 1 : 0.52
  let zIndex = off === 0 ? 30 : 20 - abs
  let blur = off === 0 ? 'none' : 'blur(0.2px)'

  if (isMobile) {
    translateX = off * 100
    scale = off === 0 ? 1 : 0.92
    opacity = off === 0 ? 1 : 0
    zIndex = off === 0 ? 30 : 10
    blur = 'none'
  }

  if (abs > 1) {
    opacity = 0
    scale = 0.74
    translateX = off > 0 ? 120 : -120
    zIndex = 0
  }

  return {
    transform: `translate(-50%, -50%) translateX(${translateX}%) scale(${scale})`,
    opacity: String(opacity),
    zIndex: String(zIndex),
    filter: blur,
    transition: wrapped
      ? 'none'
      : 'transform 0.72s cubic-bezier(0.22, 0.76, 0.2, 1), opacity 0.55s ease, filter 0.55s ease',
  }
}

function openProject(project) {
  selected.value = project
}

function handleSlideClick(index, project) {
  const off = normalizeOffset(index)
  if (off === 0) {
    openProject(project)
    return
  }
  goTo(index)
}

function stop() {
  if (timer) {
    window.clearInterval(timer)
    timer = null
  }
}

function start() {
  stop()
  if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  timer = window.setInterval(() => {
    if (!hovering.value && !selected.value) {
      current.value = (current.value + 1) % projects.length
    }
  }, 5000)
}

function restart() {
  start()
}

function goTo(index) {
  if (index === current.value) return
  current.value = (index + projects.length) % projects.length
  restart()
}

function next() {
  current.value = (current.value + 1) % projects.length
  restart()
}

function prev() {
  current.value = (current.value - 1 + projects.length) % projects.length
  restart()
}

function pause() {
  hovering.value = true
}

function resume() {
  hovering.value = false
}

function onFocusOut(event) {
  const nextTarget = event.relatedTarget
  if (nextTarget && event.currentTarget.contains(nextTarget)) return
  hovering.value = false
}

function onResize() {
  current.value = Number(current.value)
}

onMounted(() => {
  start()
  window.addEventListener('resize', onResize, { passive: true })
})

onBeforeUnmount(() => {
  stop()
  window.removeEventListener('resize', onResize)
})
</script>

<style scoped>
.carousel-stage {
  position: relative;
  display: grid;
  grid-template-columns: auto minmax(0, 1fr) auto;
  align-items: center;
  gap: 0.75rem;
}

.carousel-viewport {
  position: relative;
  overflow: hidden;
  padding: 0.5rem 0;
}

.carousel-track {
  position: relative;
  height: clamp(28rem, 48vw, 36rem);
}

.carousel-slide {
  position: absolute;
  top: 50%;
  left: 50%;
  width: min(58%, 42rem);
  will-change: transform, opacity;
  box-shadow: 0 18px 45px -30px rgba(11, 11, 12, 0.35);
}

.carousel-slide.is-active {
  box-shadow: 0 28px 70px -34px rgba(11, 11, 12, 0.42);
}

.carousel-slide.is-side:hover {
  filter: none;
}

.carousel-slide.is-hidden-slide {
  pointer-events: none;
}

.carousel-nav {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 2.9rem;
  height: 2.9rem;
  border-radius: 999px;
  border: 1px solid rgba(11, 11, 12, 0.12);
  background: rgba(255, 255, 255, 0.62);
  color: rgb(var(--ink-rgb));
  transition: transform 0.3s ease, border-color 0.3s ease, color 0.3s ease, background-color 0.3s ease;
  -webkit-backdrop-filter: blur(10px);
  backdrop-filter: blur(10px);
  z-index: 40;
}

.carousel-nav:hover {
  transform: translateY(-1px);
  border-color: rgba(232, 185, 35, 0.65);
  color: #94700e;
}

.carousel-nav:focus-visible,
.carousel-dot:focus-visible {
  outline: 2px solid rgba(201, 151, 28, 0.85);
  outline-offset: 3px;
}

.carousel-dot {
  width: 0.55rem;
  height: 0.55rem;
  border-radius: 999px;
  background: rgba(11, 11, 12, 0.2);
  border: 0;
  padding: 0;
  transition: width 0.35s ease, background-color 0.35s ease, transform 0.35s ease;
}

.carousel-dot:hover {
  background: rgba(11, 11, 12, 0.38);
  transform: scale(1.08);
}

.carousel-dot.is-active {
  width: 1.8rem;
  background: linear-gradient(90deg, #c9971c, #e8b923);
}

:global(html.dark) .carousel-nav {
  border-color: rgba(255, 255, 255, 0.14);
  background: rgba(255, 255, 255, 0.06);
}

:global(html.dark) .carousel-nav:hover {
  border-color: rgba(232, 185, 35, 0.55);
  color: #f0c94a;
}

:global(html.dark) .carousel-dot {
  background: rgba(255, 255, 255, 0.2);
}

:global(html.dark) .carousel-dot:hover {
  background: rgba(255, 255, 255, 0.38);
}

@media (max-width: 1023px) {
  .carousel-slide { width: min(68%, 38rem); }
  .carousel-track { height: clamp(28rem, 62vw, 35rem); }
}

@media (max-width: 767px) {
  .carousel-stage { grid-template-columns: minmax(0, 1fr); gap: 0; }
  .carousel-nav { position: absolute; top: 38%; width: 2.6rem; height: 2.6rem; }
  .carousel-nav--prev { left: 0.35rem; }
  .carousel-nav--next { right: 0.35rem; }
  .carousel-slide { width: min(86%, 28rem); }
  .carousel-track { height: 31rem; }
  .carousel-viewport { padding-inline: 0.25rem; }
}

@media (max-width: 479px) {
  .carousel-slide { width: 92%; }
  .carousel-track { height: 30rem; }
}

@media (prefers-reduced-motion: reduce) {
  .carousel-slide { transition: opacity 0.2s ease !important; }
}
</style>
