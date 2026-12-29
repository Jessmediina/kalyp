<template>
  <div class="aurora-line" aria-hidden="true">
    <svg viewBox="0 0 240 1000" preserveAspectRatio="none">
      <defs>
        <linearGradient id="aurora-grad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#e8b923" stop-opacity="0" />
          <stop offset="16%" stop-color="#e8b923" stop-opacity="0.85" />
          <stop offset="45%" stop-color="#f7e6b0" stop-opacity="0.75" />
          <stop offset="72%" stop-color="#e8b923" stop-opacity="0.6" />
          <stop offset="100%" stop-color="#e8b923" stop-opacity="0" />
        </linearGradient>
        <filter id="aurora-blur" x="-60%" y="-60%" width="220%" height="220%">
          <feGaussianBlur stdDeviation="7" />
        </filter>
      </defs>

      <path
        :d="pathD"
        fill="none"
        stroke="url(#aurora-grad)"
        stroke-width="1.2"
        stroke-linecap="round"
        stroke-dasharray="1 15"
        vector-effect="non-scaling-stroke"
        class="aurora-base animate-aurora-flow"
        opacity="0.4"
      />
      <path
        :d="pathD"
        fill="none"
        stroke="url(#aurora-grad)"
        stroke-width="7"
        stroke-linecap="round"
        filter="url(#aurora-blur)"
        vector-effect="non-scaling-stroke"
        opacity="0.28"
      />
      <path
        ref="progressEl"
        :d="pathD"
        fill="none"
        stroke="url(#aurora-grad)"
        stroke-width="2.2"
        stroke-linecap="round"
        vector-effect="non-scaling-stroke"
        class="aurora-progress"
      />
      <circle
        ref="cometEl"
        r="3"
        fill="#f9edbd"
        filter="url(#aurora-blur)"
        opacity="0"
        class="aurora-comet"
      />
      <circle ref="coreEl" r="1.6" fill="#fff8de" opacity="0" class="aurora-comet" />
    </svg>
  </div>
</template>

<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue'

const pathD =
  'M150 -20 C210 120 90 210 120 330 C150 450 215 470 185 600 C160 710 60 760 95 880 C120 950 165 985 155 1030'

const progressEl = ref(null)
const cometEl = ref(null)
const coreEl = ref(null)

let pathLength = 0
let ticking = false
let reduce = false

function update() {
  if (!pathLength) return
  const doc = document.documentElement
  const max = doc.scrollHeight - window.innerHeight
  const progress = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0

  const drawn = Math.max(0.015, progress)
  progressEl.value.style.strokeDasharray = `${pathLength}`
  progressEl.value.style.strokeDashoffset = `${pathLength * (1 - drawn)}`

  const point = progressEl.value.getPointAtLength(pathLength * progress)
  ;[cometEl.value, coreEl.value].forEach((node) => {
    if (!node) return
    node.setAttribute('cx', point.x)
    node.setAttribute('cy', point.y)
    node.setAttribute('opacity', progress > 0.01 ? '1' : '0')
  })
}

function onScroll() {
  if (ticking) return
  ticking = true
  window.requestAnimationFrame(() => {
    update()
    ticking = false
  })
}

onMounted(() => {
  reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  pathLength = progressEl.value?.getTotalLength?.() ?? 0

  if (reduce) {
    if (progressEl.value) {
      progressEl.value.style.strokeDasharray = `${pathLength}`
      progressEl.value.style.strokeDashoffset = '0'
    }
    return
  }

  update()
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('resize', onScroll)
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScroll)
  window.removeEventListener('resize', onScroll)
})
</script>

<style scoped>
.aurora-line {
  position: fixed;
  top: 0;
  right: clamp(-3rem, -2vw, -0.5rem);
  z-index: 1;
  width: clamp(190px, 21vw, 310px);
  height: 100svh;
  pointer-events: none;
  opacity: 0.8;
}

:global(html:not(.dark)) .aurora-line {
  opacity: 0.62;
}

.aurora-line svg {
  width: 100%;
  height: 100%;
  overflow: visible;
}

.aurora-progress {
  transition: none;
}

@media (max-width: 1023px) {
  .aurora-line {
    display: none;
  }
}

@media (prefers-reduced-motion: reduce) {
  .aurora-progress {
    stroke-dashoffset: 0;
  }
}
</style>
