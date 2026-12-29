<template>
  <section
    id="inicio"
    ref="hero"
    class="hero-dark relative isolate flex min-h-[100svh] items-center overflow-hidden pb-24 pt-32 sm:pt-36"
  >
    <div class="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
      <div class="hero-base" />
      <div class="hero-ambient hero-ambient--a" />
      <div class="hero-ambient hero-ambient--b" />
      <div class="hero-ambient hero-ambient--c" />

      <svg class="hero-hexfield" viewBox="0 0 1600 900" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
        <defs>
          <linearGradient id="hexFaceA" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#2a2b2f" stop-opacity="0.96" />
            <stop offset="100%" stop-color="#121316" stop-opacity="0.96" />
          </linearGradient>
          <linearGradient id="hexFaceB" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#232428" stop-opacity="0.92" />
            <stop offset="100%" stop-color="#0e0f12" stop-opacity="0.94" />
          </linearGradient>
          <linearGradient id="hexFaceC" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#2f3035" stop-opacity="0.62" />
            <stop offset="100%" stop-color="#141518" stop-opacity="0.72" />
          </linearGradient>
          <linearGradient id="hexEdge" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#f0c94a" stop-opacity="0.62" />
            <stop offset="45%" stop-color="#e8b923" stop-opacity="0.2" />
            <stop offset="100%" stop-color="#ffffff" stop-opacity="0.08" />
          </linearGradient>
          <linearGradient id="hexEdgeSoft" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#ffffff" stop-opacity="0.16" />
            <stop offset="100%" stop-color="#e8b923" stop-opacity="0.1" />
          </linearGradient>
          <filter id="hexGlow" x="-20%" y="-20%" width="140%" height="150%">
            <feDropShadow dx="0" dy="18" stdDeviation="14" flood-color="#000000" flood-opacity="0.5" />
          </filter>
          <filter id="hexGlowSoft" x="-20%" y="-20%" width="140%" height="150%">
            <feDropShadow dx="0" dy="10" stdDeviation="10" flood-color="#000000" flood-opacity="0.36" />
          </filter>
        </defs>

        <!-- distant / background hexes -->
        <g opacity="0.52">
          <g class="hex-float hex-float--slow" style="--float-d: 14s; --float-y: -10px;">
            <g transform="translate(1180 90) scale(0.95)">
              <polygon points="90,10 170,55 170,145 90,190 10,145 10,55" fill="url(#hexFaceC)" stroke="url(#hexEdgeSoft)" stroke-width="1" />
              <polygon points="90,10 170,55 90,78 10,55" fill="#ffffff" fill-opacity="0.035" />
            </g>
          </g>
          <g class="hex-float" style="--float-d: 11s; --float-delay: -3s; --float-y: -8px;">
            <g transform="translate(1365 300) scale(1.05)">
              <polygon points="90,10 170,55 170,145 90,190 10,145 10,55" fill="url(#hexFaceB)" stroke="url(#hexEdgeSoft)" stroke-width="1" />
              <polygon points="90,10 170,55 90,78 10,55" fill="#ffffff" fill-opacity="0.03" />
            </g>
          </g>
          <g transform="translate(980 640) scale(0.8)">
            <polygon points="90,10 170,55 170,145 90,190 10,145 10,55" fill="url(#hexFaceC)" stroke="url(#hexEdgeSoft)" stroke-width="1" />
          </g>
          <g transform="translate(170 690) scale(0.72)">
            <polygon points="90,10 170,55 170,145 90,190 10,145 10,55" fill="url(#hexFaceC)" stroke="url(#hexEdgeSoft)" stroke-width="1" />
          </g>
          <g class="hex-float" style="--float-d: 13s; --float-delay: -6s; --float-y: -7px;">
            <g transform="translate(80 120) scale(0.68)">
              <polygon points="90,10 170,55 170,145 90,190 10,145 10,55" fill="url(#hexFaceB)" stroke="url(#hexEdgeSoft)" stroke-width="1" />
            </g>
          </g>
        </g>

        <!-- mid hexes -->
        <g filter="url(#hexGlowSoft)">
          <g class="hex-float" style="--float-d: 10s; --float-delay: -2s; --float-y: -12px;">
            <g transform="translate(1040 170) scale(1.35)">
              <polygon points="90,10 170,55 170,145 90,190 10,145 10,55" fill="url(#hexFaceA)" stroke="url(#hexEdge)" stroke-width="1.1" />
              <polygon points="90,10 170,55 90,82 10,55" fill="#ffffff" fill-opacity="0.065" />
              <polygon points="10,55 90,82 90,190 10,145" fill="#000000" fill-opacity="0.2" />
              <polygon points="170,55 170,145 90,190 90,82" fill="#e8b923" fill-opacity="0.05" />
              <polyline points="90,10 170,55 170,145" fill="none" stroke="#f0c94a" stroke-opacity="0.28" stroke-width="1.2" />
            </g>
          </g>
          <g class="hex-float" style="--float-d: 12s; --float-delay: -7s; --float-y: -9px;">
            <g transform="translate(1265 470) scale(1.15)">
              <polygon points="90,10 170,55 170,145 90,190 10,145 10,55" fill="url(#hexFaceB)" stroke="url(#hexEdge)" stroke-width="1" />
              <polygon points="90,10 170,55 90,82 10,55" fill="#ffffff" fill-opacity="0.05" />
              <polygon points="10,55 90,82 90,190 10,145" fill="#000000" fill-opacity="0.22" />
              <polyline points="90,10 170,55 170,145" fill="none" stroke="#f0c94a" stroke-opacity="0.2" stroke-width="1" />
            </g>
          </g>
          <g class="hex-float hex-float--slow" style="--float-d: 15s; --float-delay: -4s; --float-y: -7px;">
            <g transform="translate(760 560) scale(1)">
              <polygon points="90,10 170,55 170,145 90,190 10,145 10,55" fill="url(#hexFaceB)" stroke="url(#hexEdgeSoft)" stroke-width="1" />
              <polygon points="90,10 170,55 90,82 10,55" fill="#ffffff" fill-opacity="0.04" />
              <polygon points="10,55 90,82 90,190 10,145" fill="#000000" fill-opacity="0.2" />
            </g>
          </g>
          <g transform="translate(260 500) scale(0.92)">
            <polygon points="90,10 170,55 170,145 90,190 10,145 10,55" fill="url(#hexFaceA)" stroke="url(#hexEdgeSoft)" stroke-width="1" />
            <polygon points="90,10 170,55 90,82 10,55" fill="#ffffff" fill-opacity="0.035" />
          </g>
        </g>

        <!-- foreground / accent hexes -->
        <g filter="url(#hexGlow)">
          <g class="hex-float" style="--float-d: 13s; --float-delay: -5s; --float-y: -8px;">
            <g transform="translate(1425 610) scale(1.45)">
              <polygon points="90,10 170,55 170,145 90,190 10,145 10,55" fill="url(#hexFaceA)" stroke="url(#hexEdge)" stroke-width="1.1" />
              <polygon points="90,10 170,55 90,82 10,55" fill="#ffffff" fill-opacity="0.075" />
              <polygon points="10,55 90,82 90,190 10,145" fill="#000000" fill-opacity="0.24" />
              <polygon points="170,55 170,145 90,190 90,82" fill="#e8b923" fill-opacity="0.055" />
              <polyline points="90,10 170,55 170,145" fill="none" stroke="#f0c94a" stroke-opacity="0.32" stroke-width="1.2" />
            </g>
          </g>
          <g class="hex-float hex-float--slow" style="--float-d: 16s; --float-delay: -1s; --float-y: -6px;">
            <g transform="translate(1160 -40) scale(1.55)">
              <polygon points="90,10 170,55 170,145 90,190 10,145 10,55" fill="url(#hexFaceB)" stroke="url(#hexEdge)" stroke-width="1" />
              <polygon points="90,10 170,55 90,82 10,55" fill="#ffffff" fill-opacity="0.06" />
              <polygon points="10,55 90,82 90,190 10,145" fill="#000000" fill-opacity="0.24" />
              <polyline points="90,10 170,55 170,145" fill="none" stroke="#f0c94a" stroke-opacity="0.18" stroke-width="1" />
            </g>
          </g>
          <g transform="translate(585 700) scale(1.25)">
            <polygon points="90,10 170,55 170,145 90,190 10,145 10,55" fill="url(#hexFaceB)" stroke="url(#hexEdgeSoft)" stroke-width="1" />
            <polygon points="90,10 170,55 90,82 10,55" fill="#ffffff" fill-opacity="0.04" />
            <polygon points="10,55 90,82 90,190 10,145" fill="#000000" fill-opacity="0.24" />
          </g>
          <g transform="translate(-40 520) scale(1.15)">
            <polygon points="90,10 170,55 170,145 90,190 10,145 10,55" fill="url(#hexFaceA)" stroke="url(#hexEdgeSoft)" stroke-width="1" />
            <polygon points="90,10 170,55 90,82 10,55" fill="#ffffff" fill-opacity="0.04" />
            <polygon points="170,55 170,145 90,190 90,82" fill="#e8b923" fill-opacity="0.03" />
          </g>
        </g>

        <!-- subtle connecting lines / tech detail -->
        <g stroke="#ffffff" stroke-opacity="0.08" stroke-width="1">
          <line x1="1210" y1="365" x2="1365" y2="365" />
          <line x1="1365" y1="365" x2="1415" y2="430" />
          <line x1="930" y1="640" x2="1040" y2="700" />
          <line x1="430" y1="620" x2="585" y2="760" />
          <circle cx="1365" cy="365" r="2" fill="#e8b923" fill-opacity="0.55" stroke="none" />
          <circle cx="1210" cy="365" r="2" fill="#ffffff" fill-opacity="0.28" stroke="none" />
          <circle cx="930" cy="640" r="2" fill="#e8b923" fill-opacity="0.35" stroke="none" />
        </g>
      </svg>

      <div class="hero-scrim" />
      <div class="hero-scrim-left" />
      <div class="hero-vignette" />
      <div class="hero-bottom-fade" />
      <div class="noise hero-noise" />
    </div>

    <div class="shell relative z-10">
      <div class="max-w-3xl">
        <h1
          class="animate-rise font-display text-[clamp(2.6rem,4.8vw,4.1rem)] font-semibold leading-[1.01]"
          style="animation-delay: 0.1s"
        >
          Desarrollo digital<br />
          que <span class="serif-accent text-gold-sheen">impulsa</span><br />
          tu negocio.
        </h1>

        <p
          class="hero-copy mt-6 max-w-2xl animate-rise text-[0.98rem] leading-relaxed sm:text-lg"
          style="animation-delay: 0.2s"
        >
          En Kalypcode diseñamos páginas web, aplicaciones y sistemas a medida para
          digitalizar procesos y hacer crecer tu empresa con tecnología clara y bien hecha.
        </p>

        <div
          class="mt-8 flex animate-rise flex-col gap-3 sm:flex-row sm:items-center"
          style="animation-delay: 0.3s"
        >
          <button type="button" class="btn btn-gold" @click="go('contacto')">
            Hablemos de tu proyecto
            <i class="pi pi-arrow-up-right" aria-hidden="true" />
          </button>
          <button type="button" class="btn btn-glass" @click="go('servicios')">
            Conoce nuestros servicios
            <i class="pi pi-arrow-right" aria-hidden="true" />
          </button>
        </div>

        <ul
          class="mt-9 flex animate-rise flex-wrap items-center gap-2"
          style="animation-delay: 0.4s"
        >
          <li v-for="item in highlights" :key="item" class="chip">
            <span class="dot" />
            {{ item }}
          </li>
        </ul>
      </div>
    </div>

    <div
      class="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 sm:flex"
      aria-hidden="true"
    >
      <span class="text-[0.58rem] font-semibold uppercase tracking-[0.34em] text-white/35">
        Desliza
      </span>
      <span class="relative block h-10 w-px overflow-hidden bg-white/10">
        <span class="absolute inset-x-0 top-0 h-4 animate-cue bg-gold-400" />
      </span>
    </div>
  </section>
</template>

<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { scrollToId } from '../../utils/scroll.js'

const hero = ref(null)
const highlights = ['Desarrollo a medida', 'Diseño de producto', 'Automatización']

let frame = 0
let reduce = false

function go(id) {
  scrollToId(id)
}

function onPointerMove(event) {
  const x = event.clientX / window.innerWidth - 0.5
  const y = event.clientY / window.innerHeight - 0.5
  if (frame) return
  frame = window.requestAnimationFrame(() => {
    hero.value?.style.setProperty('--px', x.toFixed(3))
    hero.value?.style.setProperty('--py', y.toFixed(3))
    frame = 0
  })
}

onMounted(() => {
  reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (reduce || !window.matchMedia('(pointer: fine)').matches) return
  window.addEventListener('pointermove', onPointerMove, { passive: true })
})

onBeforeUnmount(() => {
  window.removeEventListener('pointermove', onPointerMove)
  if (frame) window.cancelAnimationFrame(frame)
})
</script>

<style scoped>
.hero-dark {
  --ink-rgb: 244 246 248;
  --ink-soft-rgb: 228 232 238;
  --ink-mute-rgb: 180 190 202;
  --surface-rgb: 28 28 30;
  --btn-glass-bg: rgba(255, 255, 255, 0.07);
  --btn-glass-border: rgba(255, 255, 255, 0.18);
  --btn-glass-shadow: rgba(0, 0, 0, 0.45);
  --btn-glass-inset: rgba(255, 255, 255, 0.12);
  --btn-glass-hover-bg: rgba(255, 255, 255, 0.13);
  --chip-bg: rgba(255, 255, 255, 0.06);
  --chip-border: rgba(255, 255, 255, 0.14);
  background-color: #0b0b0c;
  color: rgb(var(--ink-rgb));
}

.hero-base {
  position: absolute;
  inset: 0;
  background:
    radial-gradient(115% 90% at 74% 40%, #2a2a2d 0%, #1a1a1d 34%, #111113 62%, #070708 100%);
}

.hero-hexfield {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  opacity: 0.92;
}

.hero-ambient {
  position: absolute;
  border-radius: 999px;
  filter: blur(10px);
  pointer-events: none;
}
.hero-ambient--a {
  top: 8%;
  right: 10%;
  width: 34rem;
  height: 24rem;
  background: radial-gradient(closest-side, rgba(255, 255, 255, 0.07), rgba(255, 255, 255, 0));
  filter: blur(40px);
}

.hero-ambient--b {
  bottom: 8%;
  right: 28%;
  width: 20rem;
  height: 20rem;
  background: radial-gradient(closest-side, rgba(232, 185, 35, 0.14), rgba(232, 185, 35, 0));
  filter: blur(50px);
}

.hero-ambient--c {
  top: 18%;
  left: 6%;
  width: 26rem;
  height: 18rem;
  background: radial-gradient(closest-side, rgba(255, 255, 255, 0.045), rgba(255, 255, 255, 0));
  filter: blur(46px);
}

.hero-scrim {
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, rgba(0, 0, 0, 0.34) 0%, rgba(0, 0, 0, 0.12) 28%, rgba(0, 0, 0, 0.42) 100%);
}

.hero-scrim-left {
  position: absolute;
  inset: 0;
  background:
    linear-gradient(90deg, rgba(8, 8, 9, 0.9) 0%, rgba(10, 10, 11, 0.76) 30%, rgba(10, 10, 11, 0.36) 52%, rgba(10, 10, 11, 0.08) 70%, rgba(10, 10, 11, 0) 100%);
}

.hero-vignette {
  position: absolute;
  inset: 0;
  background:
    radial-gradient(120% 95% at 50% 45%, rgba(0, 0, 0, 0) 35%, rgba(0, 0, 0, 0.34) 100%);
}

.hero-bottom-fade {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  height: 11rem;
  background: linear-gradient(to bottom, rgba(11, 11, 12, 0), rgba(11, 11, 12, 0.72) 55%, rgb(var(--canvas-rgb)) 100%);
}

.hero-noise {
  opacity: 0.18;
  mix-blend-mode: soft-light;
}

.hero-copy {
  color: rgba(245, 244, 240, 0.72);
}

:global(html:not(.dark)) .hero-base {
  background:
    radial-gradient(120% 95% at 72% 38%, #34353c 0%, #1f2026 46%, #101114 100%);
}
:global(html:not(.dark)) .hero-hexfield {
  opacity: 0.9;
  filter: saturate(0.92) brightness(1.02);
}
:global(html:not(.dark)) .hero-scrim {
  background: linear-gradient(180deg, rgba(0, 0, 0, 0.3) 0%, rgba(0, 0, 0, 0.1) 28%, rgba(0, 0, 0, 0.34) 100%);
}
:global(html:not(.dark)) .hero-scrim-left {
  background:
    linear-gradient(90deg, rgba(8, 8, 9, 0.88) 0%, rgba(10, 10, 11, 0.72) 30%, rgba(10, 10, 11, 0.34) 52%, rgba(10, 10, 11, 0.08) 70%, rgba(10, 10, 11, 0) 100%);
}
:global(html:not(.dark)) .hero-bottom-fade {
  height: 7.5rem;
  background: linear-gradient(to bottom, rgba(11, 11, 12, 0) 0%, rgba(16, 16, 18, 0.08) 45%, rgb(var(--canvas-rgb)) 100%);
}
:global(html:not(.dark)) .hero-noise {
  opacity: 0.08;
}

.hex-float {
  transform-box: fill-box;
  transform-origin: center;
  animation: hexFloat var(--float-d, 12s) ease-in-out infinite;
  animation-delay: var(--float-delay, 0s);
  will-change: transform;
}

.hex-float--slow {
  opacity: 0.96;
}

@keyframes hexFloat {
  0%,
  100% {
    transform: translateY(0px);
  }
  50% {
    transform: translateY(var(--float-y, -10px));
  }
}

@media (max-width: 1023px) {
  .hero-scrim-left {
    background: linear-gradient(180deg, rgba(8, 8, 9, 0.8) 0%, rgba(10, 10, 11, 0.68) 45%, rgba(10, 10, 11, 0.4) 100%);
  }
  .hero-hexfield {
    opacity: 0.68;
  }
  .hero-ambient--a {
    width: 20rem;
    height: 16rem;
    right: -2rem;
  }
}

@media (max-width: 639px) {
  .hero-hexfield {
    opacity: 0.52;
    transform: scale(1.15) translateX(8%);
    transform-origin: center right;
  }
  .hero-bottom-fade {
    height: 8rem;
  }
}

@media (prefers-reduced-motion: reduce) {
  .hex-float {
    animation: none !important;
  }
}
</style>
