
<template>
  <header class="fixed inset-x-0 top-3 z-50 sm:top-4">
    <nav class="shell" aria-label="Navegación principal">
      <div
        class="flex items-center justify-between gap-2 rounded-full py-2 pl-3 pr-2 transition-all duration-500 sm:pl-4"
        :class="scrolled ? 'glass shadow-glass' : 'glass-soft'"
      >
        <a
          href="#inicio"
          class="rounded-full focus-visible:outline-offset-4"
          aria-label="Kalypcode, ir al inicio"
          @click.prevent="go('inicio')"
        >
          <BrandLogo />
        </a>

        <ul class="hidden items-center gap-1 lg:flex">
          <li v-for="item in nav" :key="item.id">
            <a
              :href="`#${item.id}`"
              class="block rounded-full px-3.5 py-2 text-[0.8rem] font-medium transition-colors duration-300"
              :class="
                active === item.id
                  ? 'nav-active text-ink'
                  : 'text-ink/60 hover:bg-surface/40 hover:text-ink'
              "
              :aria-current="active === item.id ? 'page' : undefined"
              @click.prevent="go(item.id)"
            >
              {{ item.label }}
            </a>
          </li>
        </ul>

        <div class="flex items-center gap-1.5">
          <button
            type="button"
            class="btn btn-gold hidden !px-4 !py-2.5 !text-[0.78rem] sm:inline-flex"
            @click="go('contacto')"
          >
            Hablemos
            <i class="pi pi-arrow-up-right" aria-hidden="true" />
          </button>
          <button
            type="button"
            class="nav-icon-btn grid h-10 w-10 place-items-center rounded-full text-ink transition lg:hidden"
            :aria-expanded="open"
            aria-controls="mobile-menu"
            :aria-label="open ? 'Cerrar menú' : 'Abrir menú'"
            @click="open = !open"
          >
            <span class="hamburger" :class="open && 'is-open'" aria-hidden="true">
              <span />
              <span />
            </span>
          </button>
        </div>
      </div>

      <Transition name="menu">
        <div
          v-if="open"
          id="mobile-menu"
          class="mt-2 overflow-hidden rounded-4xl glass p-2.5 shadow-glass lg:hidden"
        >
          <ul class="flex flex-col">
            <li v-for="item in nav" :key="item.id">
              <a
                :href="`#${item.id}`"
                class="flex items-center justify-between rounded-2xl px-4 py-3 text-sm font-medium transition-colors duration-300"
                :class="
                  active === item.id
                    ? 'bg-surface/70 text-ink'
                    : 'text-ink/60 hover:bg-surface/50 hover:text-ink'
                "
                :aria-current="active === item.id ? 'page' : undefined"
                @click.prevent="go(item.id)"
              >
                {{ item.label }}
                <i
                  v-if="active === item.id"
                  class="pi pi-circle-fill text-[5px] text-gold-600 dark:text-gold-400"
                  aria-hidden="true"
                />
              </a>
            </li>
          </ul>
          <button type="button" class="btn btn-gold mt-2 w-full" @click="go('contacto')">
            Hablemos de tu proyecto
            <i class="pi pi-arrow-up-right" aria-hidden="true" />
          </button>
        </div>
      </Transition>
    </nav>
  </header>
</template>

<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue'
import BrandLogo from '../ui/BrandLogo.vue'
import { nav } from '../../data/site.js'
import { useActiveSection } from '../../composables/useActiveSection.js'
import { scrollToId } from '../../utils/scroll.js'

const { active } = useActiveSection(nav.map((item) => item.id))
const scrolled = ref(false)
const open = ref(false)

function go(id) {
  open.value = false
  scrollToId(id)
}

function onScroll() {
  scrolled.value = window.scrollY > 12
}

function onKeydown(event) {
  if (event.key === 'Escape') open.value = false
}

function onResize() {
  if (window.innerWidth >= 1024) open.value = false
}

onMounted(() => {
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('keydown', onKeydown)
  window.addEventListener('resize', onResize)
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScroll)
  window.removeEventListener('keydown', onKeydown)
  window.removeEventListener('resize', onResize)
})
</script>

<style scoped>
.hamburger {
  position: relative;
  width: 18px;
  height: 12px;
}

.hamburger span {
  position: absolute;
  left: 0;
  width: 100%;
  height: 1.6px;
  border-radius: 2px;
  background: currentColor;
  transition: top 0.3s ease, transform 0.3s ease;
}

.hamburger span:first-child {
  top: 2px;
}

.hamburger span:last-child {
  top: 9px;
}

.hamburger.is-open span:first-child {
  top: 6px;
  transform: rotate(45deg);
}

.hamburger.is-open span:last-child {
  top: 6px;
  transform: rotate(-45deg);
}
</style>
