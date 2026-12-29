<template>
  <section id="servicios" class="section">
    <div class="pointer-events-none absolute inset-x-0 top-10 bottom-10" aria-hidden="true">
      <div class="services-band mx-auto h-full max-w-6xl rounded-[3rem]" />
    </div>

    <div class="shell relative">
      <div class="flex flex-col gap-7 lg:flex-row lg:items-end lg:justify-between">
        <SectionHeading
          v-reveal
          eyebrow="Servicios"
          description="Soluciones digitales pensadas para atraer clientes, optimizar procesos y hacer crecer tu negocio."
        >
          Todo lo que tu negocio necesita para
          <span class="serif-accent text-gold-sheen">digitalizarse</span>.
        </SectionHeading>
        <button
          v-reveal="{ delay: 80 }"
          type="button"
          class="btn btn-gold shrink-0 self-start lg:self-auto"
          @click="askService()"
        >
          Solicita una cotización
          <i class="pi pi-arrow-up-right" aria-hidden="true" />
        </button>
      </div>

      <div class="mt-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-3 lg:gap-5">
        <article
          v-for="(service, index) in services"
          :key="service.id"
          v-reveal="{ delay: (index % 3) * 70 }"
          class="service-card group relative overflow-hidden rounded-3xl glass p-6 sm:p-7"
        >
          <span class="service-index" aria-hidden="true">{{ String(index + 1).padStart(2, '0') }}</span>
          <div class="service-glow" aria-hidden="true" />

          <div class="relative z-10 flex h-full flex-col">
            <div class="flex items-start justify-between gap-4">
              <span class="service-icon">
                <ServiceIcon :name="service.icon" />
              </span>
            </div>

            <h3 class="mt-6 font-display text-[1.2rem] font-semibold leading-tight text-ink">
              {{ service.title }}
            </h3>
            <p class="mt-3 max-w-[34ch] text-[0.92rem] leading-relaxed text-ink/62">
              {{ service.description }}
            </p>

            <div class="mt-6 flex items-center justify-between gap-4 pt-2">
              <button type="button" class="service-cta" @click="askService(service)">
                <span>Quiero este servicio</span>
                <span class="service-cta-icon">
                  <i class="pi pi-arrow-up-right" aria-hidden="true" />
                </span>
              </button>
            </div>
          </div>
        </article>
      </div>

      <div v-reveal="{ delay: 120 }" class="services-cta mt-10 sm:mt-12">
        <div class="services-cta-inner">
          <div class="max-w-2xl">
            <p class="eyebrow">¿Listo para dar el siguiente paso?</p>
            <h3 class="mt-4 font-display text-2xl font-semibold leading-tight text-ink sm:text-[2rem]">
              Convirtamos tu idea en una solución que <span class="serif-accent text-gold-sheen">sí venda</span>.
            </h3>
            <p class="mt-3 max-w-xl text-sm leading-relaxed text-ink/62 sm:text-[0.95rem]">
              En Kalypcode te ayudamos a construir una presencia digital sólida, funcional y pensada para generar confianza en tus clientes.
            </p>
          </div>
          <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:flex-wrap">
            <button type="button" class="btn btn-gold" @click="askService()">
              Hablemos de tu proyecto
              <i class="pi pi-arrow-right" aria-hidden="true" />
            </button>
            <button type="button" class="btn btn-outline-dark" @click="askService({ subject: 'Quiero digitalizar mi negocio' })">
              Quiero digitalizar mi negocio
            </button>
            <button type="button" class="service-link" @click="askService({ subject: 'Quiero conocer cómo pueden ayudarme' })">
              Conoce cómo podemos ayudarte
              <i class="pi pi-arrow-up-right" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import SectionHeading from '../ui/SectionHeading.vue'
import ServiceIcon from '../ui/ServiceIcon.vue'
import { services } from '../../data/site.js'
import { useContactIntent } from '../../composables/useContactIntent.js'
import { scrollToId } from '../../utils/scroll.js'

const { requestSubject } = useContactIntent()

function askService(service) {
  requestSubject(service ? `Servicio: ${service.subject}` : 'Quiero hablar de un proyecto')
  scrollToId('contacto')
}
</script>

<style scoped>
.services-band {
  background: linear-gradient(180deg, rgb(var(--canvas-deep-rgb) / 0.34), rgb(var(--canvas-deep-rgb) / 0.12) 45%, transparent 100%);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.35);
}
:global(html.dark) .services-band {
  background: linear-gradient(180deg, rgb(var(--canvas-deep-rgb) / 0.8), rgb(var(--canvas-deep-rgb) / 0.35), transparent);
  box-shadow: none;
}
.service-card {
  min-height: 100%;
  transition:
    transform 0.45s cubic-bezier(0.2, 0.7, 0.2, 1),
    box-shadow 0.45s ease,
    border-color 0.45s ease,
    background-color 0.45s ease;
}
.service-card:hover {
  transform: translateY(-8px);
  border-color: rgba(201, 151, 28, 0.28);
  box-shadow:
    0 30px 70px -42px rgba(34, 28, 16, 0.22),
    0 0 0 1px rgba(232, 185, 35, 0.1),
    0 18px 40px -30px rgba(232, 185, 35, 0.28);
}
.service-glow {
  position: absolute;
  inset: 0;
  pointer-events: none;
  background:
    radial-gradient(85% 65% at 18% 0%, rgba(232, 185, 35, 0.18), transparent 62%),
    linear-gradient(180deg, rgba(255, 255, 255, 0.18), transparent 35%);
  opacity: 0;
  transition: opacity 0.45s ease;
}
.service-card:hover .service-glow {
  opacity: 1;
}
.service-index {
  position: absolute;
  top: 1.2rem;
  right: 1.25rem;
  font-size: 0.62rem;
  font-weight: 700;
  letter-spacing: 0.2em;
  color: rgb(var(--ink-rgb) / 0.22);
}
.service-icon {
  display: grid;
  place-items: center;
  width: 3.25rem;
  height: 3.25rem;
  border-radius: 1rem;
  border: 1px solid rgba(232, 185, 35, 0.25);
  background: linear-gradient(180deg, rgba(232, 185, 35, 0.16), rgba(232, 185, 35, 0.06));
  color: #9a7310;
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.45);
  transition: transform 0.4s ease, background-color 0.4s ease, color 0.4s ease, box-shadow 0.4s ease;
}
.service-card:hover .service-icon {
  transform: translateY(-2px) scale(1.03);
  background: linear-gradient(135deg, #f7dd8b, #e8b923);
  color: #14120d;
  box-shadow: 0 14px 30px -16px rgba(232, 185, 35, 0.85);
}
.service-tag {
  margin-top: 0.25rem;
  padding: 0.35rem 0.65rem;
  border-radius: 999px;
  border: 1px solid rgb(var(--ink-rgb) / 0.08);
  background: rgb(var(--surface-rgb) / 0.35);
  font-size: 0.6rem;
  font-weight: 600;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: rgb(var(--ink-rgb) / 0.42);
}
.service-cta {
  display: inline-flex;
  align-items: center;
  gap: 0.75rem;
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: rgb(var(--ink-rgb) / 0.72);
  transition: color 0.3s ease;
}
.service-cta:hover {
  color: rgb(var(--ink-rgb));
}
.service-cta-icon {
  display: grid;
  place-items: center;
  width: 2rem;
  height: 2rem;
  border-radius: 999px;
  border: 1px solid rgb(var(--ink-rgb) / 0.12);
  background: transparent;
  transition: transform 0.35s ease, background-color 0.35s ease, border-color 0.35s ease, color 0.35s ease;
}
.service-card:hover .service-cta-icon,
.service-cta:hover .service-cta-icon {
  transform: translate(2px, -2px);
  border-color: rgba(232, 185, 35, 0.8);
  background: #e8b923;
  color: #14120d;
}
.services-cta {
  position: relative;
  overflow: hidden;
  border-radius: 2rem;
  border: 1px solid rgba(201, 151, 28, 0.14);
  background: linear-gradient(135deg, rgba(255, 253, 249, 0.9), rgba(246, 242, 233, 0.82));
  box-shadow: 0 24px 70px -44px rgba(34, 28, 16, 0.2), inset 0 1px 0 rgba(255, 255, 255, 0.9);
}
.services-cta::before {
  content: '';
  position: absolute;
  top: -6rem;
  right: -4rem;
  width: 16rem;
  height: 16rem;
  border-radius: 999px;
  background: radial-gradient(circle, rgba(232, 185, 35, 0.22), transparent 68%);
  pointer-events: none;
}
.services-cta-inner {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 1.75rem;
  padding: 1.5rem;
}
.service-link {
  display: inline-flex;
  align-items: center;
  gap: 0.55rem;
  padding: 0.85rem 0.25rem;
  font-size: 0.8rem;
  font-weight: 600;
  color: rgb(var(--ink-rgb) / 0.68);
  text-decoration: underline;
  text-decoration-color: rgba(232, 185, 35, 0.45);
  text-underline-offset: 4px;
  transition: color 0.3s ease, text-decoration-color 0.3s ease;
}
.service-link:hover {
  color: rgb(var(--ink-rgb));
  text-decoration-color: rgba(232, 185, 35, 0.9);
}
@media (min-width: 640px) {
  .services-cta-inner {
    padding: 2rem;
  }
}
@media (min-width: 1024px) {
  .services-cta-inner {
    flex-direction: row;
    align-items: flex-end;
    justify-content: space-between;
    padding: 2.25rem 2.5rem;
  }
}
:global(html.dark) .service-card:hover {
  box-shadow:
    0 30px 70px -38px rgba(0, 0, 0, 0.65),
    0 0 0 1px rgba(232, 185, 35, 0.12),
    0 18px 40px -28px rgba(232, 185, 35, 0.18);
}
:global(html.dark) .service-icon {
  color: #f0c94a;
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.06);
}
:global(html.dark) .services-cta {
  border-color: rgba(255, 255, 255, 0.1);
  background: linear-gradient(135deg, rgba(40, 41, 48, 0.82), rgba(20, 21, 25, 0.88));
  box-shadow: 0 24px 70px -40px rgba(0, 0, 0, 0.55);
}
@media (max-width: 639px) {
  .service-card:hover {
    transform: translateY(-4px);
  }
}
</style>
