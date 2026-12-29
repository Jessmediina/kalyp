<template>
  <section id="contacto" class="section">
    <div class="shell">
      <div v-reveal class="relative overflow-hidden rounded-5xl glass shadow-glass">
        <div
          class="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-gold-500/15 blur-3xl"
          aria-hidden="true"
        />

        <div class="relative grid lg:grid-cols-[0.92fr_1.08fr]">
          <div class="relative overflow-hidden bg-night p-7 text-paper sm:p-10 lg:p-12">
            <div class="pointer-events-none absolute inset-0" aria-hidden="true">
              <div
                class="absolute -left-20 -top-24 h-72 w-72 rounded-full bg-gold-500/15 blur-[90px]"
              />
              <div class="grid-lines grid-lines--light absolute inset-0 opacity-[0.14]" />
            </div>

            <div class="relative z-10">
              <p class="eyebrow eyebrow--light">Contacto</p>
              <h2
                class="mt-5 font-display text-[clamp(2rem,3.4vw,2.9rem)] font-semibold leading-[1.05]"
              >
                ¿Construimos algo
                <span class="serif-accent text-light-sheen">juntos</span>?
              </h2>
              <p class="mt-4 max-w-sm text-sm leading-relaxed text-paper/65">
                Cuéntanos qué tienes en mente. Te respondemos con una propuesta clara para
                empezar.
              </p>

              <ul class="mt-8 space-y-2.5">
                <li v-for="item in infoItems" :key="item.label">
                  <component
                    :is="item.href ? 'a' : 'div'"
                    :href="item.href || undefined"
                    class="group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3.5 transition duration-300 hover:border-gold-400/40 hover:bg-white/[0.07]"
                  >
                    <span
                      class="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-white/10 bg-white/5 text-gold-300"
                    >
                      <i :class="`pi ${item.icon}`" class="text-sm" aria-hidden="true" />
                    </span>
                    <span class="min-w-0">
                      <span
                        class="block text-[0.6rem] font-semibold uppercase tracking-[0.2em] text-paper/45"
                      >
                        {{ item.label }}
                      </span>
                      <span class="mt-0.5 block truncate text-sm text-paper/80">
                        {{ item.value }}
                      </span>
                    </span>
                  </component>
                </li>
              </ul>

              <p
                class="mt-7 inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-2 text-[0.68rem] text-paper/60"
              >
                <span class="relative flex h-2 w-2" aria-hidden="true">
                  <span
                    class="absolute inline-flex h-full w-full animate-ping rounded-full bg-gold-400 opacity-60"
                  />
                  <span class="relative inline-flex h-2 w-2 rounded-full bg-gold-400" />
                </span>
                {{ contact.availability }}
              </p>

              <div class="mt-8">
                <p class="text-[0.6rem] font-semibold uppercase tracking-[0.24em] text-paper/45">
                  Síguenos
                </p>
                <SocialLinks class="mt-3" dark />
              </div>

              <p class="mt-8 text-[0.66rem] leading-relaxed text-paper/45">{{ contact.note }}</p>
            </div>
          </div>

          <div class="p-6 sm:p-9 lg:p-12">
            <div v-if="status !== 'sent'">
              <h3 class="font-display text-xl font-semibold text-ink sm:text-2xl">
                Cuéntanos tu proyecto
              </h3>
              <p class="mt-2 text-sm leading-relaxed text-ink/60">
                Completa el formulario y hablemos de tu idea.
              </p>

              <form novalidate class="mt-6 space-y-4" @submit.prevent="submit">
                <div class="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label for="field-nombre" class="field-label">Nombre</label>
                    <input
                      id="field-nombre"
                      v-model="form.nombre"
                      type="text"
                      name="nombre"
                      autocomplete="name"
                      placeholder="Tu nombre"
                      class="field"
                      :aria-invalid="Boolean(errors.nombre)"
                      :aria-describedby="errors.nombre ? 'error-nombre' : undefined"
                      @blur="touch('nombre')"
                      @input="revalidate('nombre')"
                    />
                    <p
                      v-if="errors.nombre"
                      id="error-nombre"
                      class="form-error mt-1.5 flex items-center gap-1.5 text-[0.72rem]"
                      role="alert"
                    >
                      <i class="pi pi-exclamation-circle text-[0.68rem]" aria-hidden="true" />
                      {{ errors.nombre }}
                    </p>
                  </div>

                  <div>
                    <label for="field-email" class="field-label">Correo electrónico</label>
                    <input
                      id="field-email"
                      v-model="form.email"
                      type="email"
                      name="email"
                      autocomplete="email"
                      inputmode="email"
                      placeholder="tu@correo.com"
                      class="field"
                      :aria-invalid="Boolean(errors.email)"
                      :aria-describedby="errors.email ? 'error-email' : undefined"
                      @blur="touch('email')"
                      @input="revalidate('email')"
                    />
                    <p
                      v-if="errors.email"
                      id="error-email"
                      class="form-error mt-1.5 flex items-center gap-1.5 text-[0.72rem]"
                      role="alert"
                    >
                      <i class="pi pi-exclamation-circle text-[0.68rem]" aria-hidden="true" />
                      {{ errors.email }}
                    </p>
                  </div>
                </div>

                <div>
                  <label for="field-asunto" class="field-label">Asunto</label>
                  <input
                    id="field-asunto"
                    v-model="form.asunto"
                    type="text"
                    name="asunto"
                    placeholder="¿En qué podemos ayudarte?"
                    class="field"
                    :aria-invalid="Boolean(errors.asunto)"
                    :aria-describedby="errors.asunto ? 'error-asunto' : undefined"
                    @blur="touch('asunto')"
                    @input="revalidate('asunto')"
                  />
                  <p
                    v-if="errors.asunto"
                    id="error-asunto"
                    class="form-error mt-1.5 flex items-center gap-1.5 text-[0.72rem]"
                    role="alert"
                  >
                    <i class="pi pi-exclamation-circle text-[0.68rem]" aria-hidden="true" />
                    {{ errors.asunto }}
                  </p>
                </div>

                <div>
                  <label for="field-mensaje" class="field-label">Mensaje</label>
                  <textarea
                    id="field-mensaje"
                    v-model="form.mensaje"
                    name="mensaje"
                    rows="4"
                    placeholder="Cuéntanos tu idea, objetivos y plazos aproximados."
                    class="field resize-none"
                    :aria-invalid="Boolean(errors.mensaje)"
                    :aria-describedby="errors.mensaje ? 'error-mensaje' : undefined"
                    @blur="touch('mensaje')"
                    @input="revalidate('mensaje')"
                  />
                  <p
                    v-if="errors.mensaje"
                    id="error-mensaje"
                    class="form-error mt-1.5 flex items-center gap-1.5 text-[0.72rem]"
                    role="alert"
                  >
                    <i class="pi pi-exclamation-circle text-[0.68rem]" aria-hidden="true" />
                    {{ errors.mensaje }}
                  </p>
                </div>

                <div class="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center">
                  <button
                    type="submit"
                    class="btn btn-gold w-full sm:w-auto"
                    :disabled="status === 'sending'"
                    :aria-busy="status === 'sending'"
                  >
                    <span
                      v-if="status === 'sending'"
                      class="h-4 w-4 animate-spin rounded-full border-2 border-night/25 border-t-night"
                      aria-hidden="true"
                    />
                    <template v-else>
                      Enviar mensaje
                      <i class="pi pi-send text-[0.72rem]" aria-hidden="true" />
                    </template>
                  </button>
                  <p class="text-[0.7rem] leading-relaxed text-ink/55">
                    Tus datos se usan únicamente para responder tu mensaje.
                  </p>
                </div>

                <p
                  v-if="status === 'error'"
                  class="form-error-banner rounded-xl border px-4 py-3 text-[0.78rem]"
                  role="alert"
                >
                  No pudimos enviar el mensaje. Intenta de nuevo o escríbenos a
                  <a :href="`mailto:${contact.email}`" class="underline underline-offset-2">
                    {{ contact.email }}
                  </a>.
                </p>

                <p class="sr-only" aria-live="polite">{{ liveMessage }}</p>
              </form>
            </div>

            <div v-else class="flex h-full flex-col items-start justify-center py-8">
              <span
                class="icon-gold grid h-14 w-14 place-items-center rounded-2xl border border-gold-500/25 bg-gold-500/15"
              >
                <i class="pi pi-check text-xl" aria-hidden="true" />
              </span>
              <h3 class="mt-5 font-display text-2xl font-semibold text-ink">
                {{ formEndpoint ? 'Mensaje enviado' : 'Mensaje preparado' }}
              </h3>
              <p class="mt-3 max-w-md text-sm leading-relaxed text-ink/60">
                <template v-if="formEndpoint">
                  Gracias{{ form.nombre ? `, ${form.nombre}` : '' }}. Recibimos tu mensaje y te
                  responderemos pronto.
                </template>
                <template v-else>
                  Gracias{{ form.nombre ? `, ${form.nombre}` : '' }}. Abrimos tu cliente de correo
                  con el mensaje listo para enviar. Si no se abrió, escríbenos a
                  <a
                    :href="`mailto:${contact.email}`"
                    class="font-medium text-ink underline decoration-gold-500/60 underline-offset-4"
                  >
                    {{ contact.email }}
                  </a>.
                </template>
              </p>
              <button type="button" class="btn btn-outline-dark mt-6" @click="resetForm">
                Enviar otro mensaje
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { computed, nextTick, reactive, ref, watch } from 'vue'
import SocialLinks from '../ui/SocialLinks.vue'
import { contact, formEndpoint } from '../../data/site.js'
import { useContactIntent } from '../../composables/useContactIntent.js'

const { subject, intentId } = useContactIntent()

const form = reactive({ nombre: '', email: '', asunto: '', mensaje: '' })
const errors = reactive({ nombre: '', email: '', asunto: '', mensaje: '' })
const touched = reactive({ nombre: false, email: false, asunto: false, mensaje: false })
const status = ref('idle')
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

const infoItems = [
  {
    label: 'Correo',
    value: contact.email,
    href: `mailto:${contact.email}`,
    icon: 'pi-envelope',
  },
  {
    label: 'Teléfono',
    value: contact.phone,
    href: `tel:${contact.phone.replace(/[^+\d]/g, '')}`,
    icon: 'pi-phone',
  },
  {
    label: 'Ubicación',
    value: contact.location,
    href: '',
    icon: 'pi-map-marker',
  },
]

const liveMessage = computed(() => {
  if (status.value === 'sending') return 'Enviando mensaje.'
  if (status.value === 'error') return 'Ocurrió un error al enviar el mensaje.'
  return ''
})

function validateField(name) {
  const value = form[name].trim()
  if (name === 'nombre') {
    errors.nombre = value.length >= 2 ? '' : 'Escribe tu nombre.'
  }
  if (name === 'email') {
    errors.email = !value
      ? 'Escribe tu correo electrónico.'
      : emailPattern.test(value)
        ? ''
        : 'Revisa el formato del correo.'
  }
  if (name === 'asunto') {
    errors.asunto = value.length >= 3 ? '' : 'Indica un asunto.'
  }
  if (name === 'mensaje') {
    errors.mensaje = value.length >= 10 ? '' : 'Cuéntanos un poco más (mínimo 10 caracteres).'
  }
}

function touch(name) {
  touched[name] = true
  validateField(name)
}

function revalidate(name) {
  if (touched[name]) validateField(name)
}

function validateAll() {
  const fields = ['nombre', 'email', 'asunto', 'mensaje']
  fields.forEach((name) => {
    touched[name] = true
    validateField(name)
  })
  return fields.every((name) => !errors[name])
}

function buildMailto() {
  const body = [
    `Nombre: ${form.nombre}`,
    `Correo: ${form.email}`,
    '',
    form.mensaje,
  ].join('\n')
  return `mailto:${contact.email}?subject=${encodeURIComponent(form.asunto)}&body=${encodeURIComponent(body)}`
}

async function submit() {
  if (!validateAll()) {
    const first = ['nombre', 'email', 'asunto', 'mensaje'].find((name) => errors[name])
    if (first) {
      await nextTick()
      document.getElementById(`field-${first}`)?.focus()
    }
    return
  }

  status.value = 'sending'

  if (formEndpoint) {
    try {
      const response = await fetch(formEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form }),
      })
      if (!response.ok) throw new Error('Request failed')
      status.value = 'sent'
    } catch {
      status.value = 'error'
    }
    return
  }

  await new Promise((resolve) => window.setTimeout(resolve, 550))
  window.location.href = buildMailto()
  status.value = 'sent'
}

function resetForm() {
  form.nombre = ''
  form.email = ''
  form.asunto = ''
  form.mensaje = ''
  Object.keys(errors).forEach((key) => {
    errors[key] = ''
  })
  Object.keys(touched).forEach((key) => {
    touched[key] = false
  })
  status.value = 'idle'
}

watch(intentId, () => {
  if (!subject.value) return
  form.asunto = subject.value
  errors.asunto = ''
  touched.asunto = false
  if (status.value === 'sent') status.value = 'idle'
})
</script>
