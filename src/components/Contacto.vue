<script setup lang="ts">
import { computed, reactive, ref } from 'vue'
import { ChevronDown, Mail, Phone, Send } from 'lucide-vue-next'
import BrandIcon from './icons/BrandIcon.vue'
import { site, whatsappLink } from '../data/site'

/*
  El formulario no envía nada a un servidor: arma el mensaje y abre WhatsApp
  con el texto listo, para que la conversación empiece donde Aldo responde.
*/
const needs = ['Un sitio web', 'Una aplicación web o sistema', 'Una API o backend', 'Otra cosa'] as const

const form = reactive({ name: '', need: needs[0] as string, message: '' })
const submitted = ref(false)

const errors = computed(() => ({
  name: form.name.trim() ? '' : 'Escribe tu nombre para saber cómo llamarte.',
  message: form.message.trim().length >= 10 ? '' : 'Cuéntame un poco más: al menos una frase sobre tu proyecto.',
}))

const composed = computed(() =>
  [`Hola Aldo, soy ${form.name.trim()}.`, `Necesito: ${form.need.toLowerCase()}.`, form.message.trim()].join('\n'),
)

function onSubmit() {
  submitted.value = true
  if (errors.value.name || errors.value.message) {
    const first = errors.value.name ? 'c-name' : 'c-message'
    document.getElementById(first)?.focus()
    return
  }
  window.open(whatsappLink(composed.value), '_blank', 'noopener,noreferrer')
}
</script>

<template>
  <section id="contacto" class="py-20 md:py-28">
    <div class="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
      <div class="on-panel panel grid gap-10 p-7 sm:p-10 lg:grid-cols-12 lg:gap-14 lg:p-14">
        <div class="lg:col-span-6">
          <h2 class="section-title type-heading text-panel-ink">¿Tienes un proyecto en mente?</h2>
          <p class="type-lead mt-4 max-w-md text-panel-muted">
            Cuéntame tu idea. {{ site.responseTime }}.
          </p>

          <a
            :href="site.whatsapp"
            target="_blank"
            rel="noopener noreferrer"
            data-hides-wa
            class="btn btn-wa btn-lg mt-8"
          >
            <BrandIcon name="whatsapp" :size="20" />
            Escríbeme por WhatsApp
            <span class="sr-only">(se abre en otra pestaña)</span>
          </a>

          <ul class="mt-10 space-y-3 text-panel-muted">
            <li>
              <a :href="`mailto:${site.email}`" class="contact-link">
                <Mail :size="18" aria-hidden="true" />{{ site.email }}
              </a>
            </li>
            <li>
              <a :href="`tel:${site.phone.replace(/\s/g, '')}`" class="contact-link num">
                <Phone :size="18" aria-hidden="true" />{{ site.phone }}
              </a>
            </li>
            <li class="flex gap-6 pt-1">
              <a :href="site.github" target="_blank" rel="noopener noreferrer" class="contact-link">
                <BrandIcon name="github" :size="18" />GitHub<span class="sr-only"> (se abre en otra pestaña)</span>
              </a>
              <a :href="site.linkedin" target="_blank" rel="noopener noreferrer" class="contact-link">
                <BrandIcon name="linkedin" :size="18" />LinkedIn<span class="sr-only"> (se abre en otra pestaña)</span>
              </a>
            </li>
          </ul>
        </div>

        <form class="form-zone lg:col-span-6" novalidate @submit.prevent="onSubmit">
          <h3 class="type-title text-xl text-panel-ink">Arma tu mensaje</h3>
          <p class="mt-1 text-[0.9375rem] text-panel-muted">Se abrirá WhatsApp con el texto listo para enviar.</p>

          <div class="mt-6 space-y-5">
            <div>
              <label for="c-name" class="field-label">Tu nombre</label>
              <input
                id="c-name"
                v-model="form.name"
                type="text"
                autocomplete="name"
                class="field"
                :aria-invalid="submitted && !!errors.name"
                :aria-describedby="submitted && errors.name ? 'c-name-error' : undefined"
              />
              <p v-if="submitted && errors.name" id="c-name-error" class="field-error">{{ errors.name }}</p>
            </div>

            <div>
              <label for="c-need" class="field-label">¿Qué necesitas?</label>
              <div class="relative">
                <select id="c-need" v-model="form.need" class="field field-select">
                  <option v-for="n in needs" :key="n" :value="n">{{ n }}</option>
                </select>
                <ChevronDown :size="18" aria-hidden="true" class="select-chevron" />
              </div>
            </div>

            <div>
              <label for="c-message" class="field-label">Tu proyecto</label>
              <textarea
                id="c-message"
                v-model="form.message"
                rows="4"
                class="field field-area"
                placeholder="Por ejemplo: necesito un sistema de reservas para mi negocio."
                :aria-invalid="submitted && !!errors.message"
                :aria-describedby="submitted && errors.message ? 'c-message-error' : undefined"
              ></textarea>
              <p v-if="submitted && errors.message" id="c-message-error" class="field-error">{{ errors.message }}</p>
            </div>
          </div>

          <button type="submit" class="btn btn-panel btn-lg mt-6 w-full">
            <Send :size="18" aria-hidden="true" />
            Enviar por WhatsApp
          </button>
        </form>
      </div>
    </div>
  </section>
</template>

<style scoped>
.panel {
  border: 1px solid var(--card-border);
  border-radius: 24px;
  background: var(--panel);
  color: var(--panel-ink);
}

.contact-link {
  display: inline-flex;
  align-items: center;
  gap: 0.625rem;
  padding: 0.125rem 0;
  transition: color 160ms ease;
}

.contact-link:hover {
  color: var(--panel-ink);
}

/* El formulario vive sobre el mismo panel, separado por un filete, sin otra tarjeta */
.form-zone {
  align-self: start;
}

@media (min-width: 1024px) {
  .form-zone {
    padding-left: 3.5rem;
    border-left: 1px solid rgb(255 255 255 / 0.12);
  }
}

.field-label {
  display: block;
  margin-bottom: 0.375rem;
  font-size: 0.875rem;
  font-weight: 600;
  color: var(--panel-ink);
}

.field {
  display: block;
  width: 100%;
  min-height: 2.75rem;
  padding: 0.625rem 0.875rem;
  border: 1px solid rgb(255 255 255 / 0.16);
  border-radius: 10px;
  background: rgb(255 255 255 / 0.06);
  color: var(--panel-ink);
  font: inherit;
  line-height: 1.5;
  transition: border-color 160ms ease, box-shadow 160ms ease, background-color 160ms ease;
}

.field::placeholder {
  color: color-mix(in oklab, var(--panel-muted) 80%, transparent);
}

.field:hover {
  border-color: rgb(255 255 255 / 0.3);
}

.field:focus {
  outline: none;
  border-color: var(--panel-ink);
  background: rgb(255 255 255 / 0.09);
  box-shadow: 0 0 0 3px rgb(255 255 255 / 0.14);
}

.field-select {
  appearance: none;
  padding-right: 2.75rem;
  cursor: pointer;
}

.field-select option {
  background: var(--panel);
  color: var(--panel-ink);
}

.select-chevron {
  position: absolute;
  top: 50%;
  right: 0.875rem;
  translate: 0 -50%;
  color: var(--panel-muted);
  pointer-events: none;
}

.field-area {
  resize: none;
}

.field[aria-invalid="true"] {
  border-color: #f87171;
}

.field-error {
  margin-top: 0.375rem;
  font-size: 0.875rem;
  color: #fca5a5;
}

/* Botón claro sobre el panel oscuro, en ambos modos */
.btn-panel {
  background: var(--panel-ink);
  color: var(--panel);
}

.btn-panel:hover {
  background: color-mix(in oklab, var(--panel-ink) 86%, var(--panel));
}
</style>
