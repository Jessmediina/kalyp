<template>
  <footer class="relative overflow-hidden bg-night text-paper">
    <div class="pointer-events-none absolute inset-0" aria-hidden="true">
      <div
        class="absolute -top-44 left-1/2 h-[30rem] w-[48rem] -translate-x-1/2 rounded-full bg-gold-500/10 blur-[120px]"
      />
      <div class="grid-lines grid-lines--light absolute inset-0 opacity-[0.12]" />
      <div class="noise opacity-40" />
    </div>

    <div class="shell relative z-10 pt-16 sm:pt-20">
      <div class="grid gap-12 lg:grid-cols-[1.35fr_0.65fr_0.9fr]">
        <div>
          <BrandLogo size="lg" variant="light" />
          <p class="mt-5 max-w-xs text-sm leading-relaxed text-paper/50">
            Tecnología clara, productos que crecen. Diseñamos y desarrollamos soluciones
            digitales para empresas que quieren avanzar.
          </p>
          <SocialLinks class="mt-6" dark />
        </div>

        <nav aria-label="Navegación del pie de página">
          <p class="text-[0.66rem] font-semibold uppercase tracking-[0.24em] text-paper/45">
            Explora
          </p>
          <ul class="mt-4 space-y-2.5">
            <li v-for="item in nav" :key="item.id">
              <a
                :href="`#${item.id}`"
                class="inline-flex items-center gap-2 text-sm text-paper/60 transition hover:text-gold-300"
                @click.prevent="go(item.id)"
              >
                <span class="h-px w-3 bg-gold-500/50" aria-hidden="true" />
                {{ item.label }}
              </a>
            </li>
          </ul>
        </nav>

        <div>
          <p class="text-[0.66rem] font-semibold uppercase tracking-[0.24em] text-paper/45">
            Contacto
          </p>
          <ul class="mt-4 space-y-3 text-sm text-paper/60">
            <li>
              <a
                :href="`mailto:${contact.email}`"
                class="inline-flex items-center gap-2.5 transition hover:text-gold-300"
              >
                <i class="pi pi-envelope text-xs text-gold-400" aria-hidden="true" />
                {{ contact.email }}
              </a>
            </li>
            <li>
              <a
                :href="`tel:${contact.phone.replace(/[^+\d]/g, '')}`"
                class="inline-flex items-center gap-2.5 transition hover:text-gold-300"
              >
                <i class="pi pi-phone text-xs text-gold-400" aria-hidden="true" />
                {{ contact.phone }}
              </a>
            </li>
            <li class="inline-flex items-center gap-2.5">
              <i class="pi pi-map-marker text-xs text-gold-400" aria-hidden="true" />
              {{ contact.location }}
            </li>
          </ul>
          <p class="mt-4 text-[0.66rem] leading-relaxed text-paper/45">{{ contact.note }}</p>
        </div>
      </div>

      <div class="mt-14 select-none overflow-hidden" aria-hidden="true">
        <p class="wordmark">KALYPCODE</p>
      </div>

      <div
        class="flex flex-col gap-4 border-t border-white/10 py-6 sm:flex-row sm:items-center sm:justify-between"
      >
        <p class="text-[0.72rem] text-paper/45">
          © {{ year }} Kalypcode. Todos los derechos reservados.
        </p>
        <div class="flex items-center gap-4">
          <p class="text-[0.72rem] text-paper/45">Diseñado y desarrollado con detalle.</p>
          <button
            type="button"
            class="grid h-9 w-9 place-items-center rounded-full border border-white/[0.12] bg-white/5 text-paper/70 transition hover:-translate-y-0.5 hover:border-gold-400/50 hover:text-gold-300"
            aria-label="Volver al inicio"
            @click="go('inicio')"
          >
            <i class="pi pi-arrow-up text-xs" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  </footer>
</template>

<script setup>
import BrandLogo from '../ui/BrandLogo.vue'
import SocialLinks from '../ui/SocialLinks.vue'
import { contact, nav } from '../../data/site.js'
import { scrollToId } from '../../utils/scroll.js'

const year = new Date().getFullYear()

function go(id) {
  scrollToId(id)
}
</script>

<style scoped>
.wordmark {
  font-family: 'Sora', ui-sans-serif, system-ui, sans-serif;
  font-weight: 800;
  font-size: clamp(3.2rem, 12.2vw, 10.5rem);
  line-height: 0.8;
  letter-spacing: -0.06em;
  white-space: nowrap;
  text-align: center;
  color: transparent;
  -webkit-text-stroke: 1px rgba(251, 250, 247, 0.13);
}
</style>
