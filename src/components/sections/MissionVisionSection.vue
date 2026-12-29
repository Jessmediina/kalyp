<template>
  <section class="relative pb-[clamp(4.5rem,9vw,7.5rem)]">
    <div class="shell">
      <div class="grid gap-5 md:grid-cols-2 lg:gap-6">
        <article
          v-for="(card, index) in cards"
          :key="card.title"
          v-reveal="{ delay: index * 100 }"
          class="glass glass-highlight group relative overflow-hidden rounded-4xl p-7 transition duration-500 hover:-translate-y-1 hover:border-gold-500/35 hover:shadow-gold sm:p-9"
        >
          <span
            class="pointer-events-none absolute right-6 top-3 select-none font-display text-[5.5rem] font-bold leading-none text-ink/[0.045]"
            aria-hidden="true"
          >
            {{ card.index }}
          </span>

          <div class="relative z-10">
            <span
              class="icon-gold grid h-12 w-12 place-items-center rounded-2xl border border-gold-500/25 bg-gold-500/10 transition duration-500 group-hover:bg-gold-500"
            >
              <i :class="`pi ${card.icon}`" class="text-lg" aria-hidden="true" />
            </span>
            <h3 class="mt-6 font-display text-2xl font-semibold text-ink">{{ card.title }}</h3>
            <p class="mt-3 max-w-md text-[0.95rem] leading-relaxed text-ink/60">
              {{ card.text }}
            </p>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>

<script setup>
const cards = [
  {
    index: '01',
    title: 'Misión',
    icon: 'pi-bullseye',
    text: 'Desarrollar soluciones tecnológicas funcionales e innovadoras que resuelvan problemas reales y simplifiquen el día a día de las empresas.',
  },
  {
    index: '02',
    title: 'Visión',
    icon: 'pi-compass',
    text: 'Impulsar la transformación digital de nuestros clientes con tecnología y creatividad, construyendo productos que crezcan con ellos.',
  },
]
</script>
