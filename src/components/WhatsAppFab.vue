<script setup lang="ts">
import { nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import BrandIcon from './icons/BrandIcon.vue'
import { site, whatsappLink } from '../data/site'
import { findProject } from '../data/projects'

/*
  Botón flotante de WhatsApp. Siempre a mano, salvo cuando ya hay otro botón
  de WhatsApp a la vista (los que llevan data-hides-wa) o con el menú móvil abierto.
  En la página de un proyecto, el mensaje ya menciona ese proyecto.
*/
const route = useRoute()
const router = useRouter()
const blockers = ref(new Set<Element>())
const visible = ref(false)
const menuOpen = ref(false)
const href = ref(site.whatsapp)

let observer: IntersectionObserver | null = null
let menuObserver: MutationObserver | null = null

function update() {
  visible.value = blockers.value.size === 0 && !menuOpen.value
}

async function observe() {
  observer?.disconnect()
  blockers.value = new Set()
  visible.value = false
  await nextTick()
  observer = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (e.isIntersecting) blockers.value.add(e.target)
        else blockers.value.delete(e.target)
      }
      update()
    },
    { threshold: 0 },
  )
  const targets = document.querySelectorAll('[data-hides-wa]')
  // El observador avisa del estado inicial de cada botón; sin botones, se muestra ya
  if (targets.length) targets.forEach((el) => observer!.observe(el))
  else update()
}

// Solo al cambiar de página: los saltos entre secciones no deben reiniciarlo
watch(
  () => route.path,
  () => {
    const project = route.name === 'project' ? findProject(String(route.params.slug)) : undefined
    href.value = project
      ? whatsappLink(`Hola Aldo, vi tu proyecto ${project.title} y quiero consultar sobre algo parecido.`)
      : site.whatsapp
    // Espera a que la vista nueva esté en el DOM
    nextTick(() => requestAnimationFrame(observe))
  },
)

onMounted(() => {
  // En la primera carga la vista aparece cuando el router termina de resolver
  router.isReady().then(() => nextTick(() => requestAnimationFrame(observe)))
  menuObserver = new MutationObserver(() => {
    menuOpen.value = document.documentElement.hasAttribute('data-menu-open')
    update()
  })
  menuObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['data-menu-open'] })
})

onBeforeUnmount(() => {
  observer?.disconnect()
  menuObserver?.disconnect()
})
</script>

<template>
  <a
    :href="href"
    target="_blank"
    rel="noopener noreferrer"
    class="wa-fab"
    :class="{ 'is-visible': visible }"
    :aria-hidden="!visible"
    :tabindex="visible ? undefined : -1"
  >
    <BrandIcon name="whatsapp" :size="26" />
    <span class="wa-fab-label">Escríbeme</span>
    <span class="sr-only">por WhatsApp (se abre en otra pestaña)</span>
  </a>
</template>

<style scoped>
.wa-fab {
  view-transition-name: wa-fab;
  position: fixed;
  right: max(1rem, env(safe-area-inset-right));
  bottom: max(1rem, env(safe-area-inset-bottom));
  z-index: 45;
  display: inline-flex;
  align-items: center;
  gap: 0.625rem;
  height: 3.5rem;
  padding: 0 0.9375rem;
  border-radius: 999px;
  background: var(--wa);
  color: var(--on-wa);
  font-weight: 650;
  box-shadow: 0 2px 6px rgb(5 46 22 / 0.18), 0 14px 32px -10px rgb(5 46 22 / 0.45);
  opacity: 0;
  pointer-events: none;
  transform: translateY(12px) scale(0.96);
  transition: opacity 200ms ease, transform 320ms var(--ease-out-quint), background-color 160ms ease;
}

.wa-fab.is-visible {
  opacity: 1;
  pointer-events: auto;
  transform: none;
}

.wa-fab:hover {
  background: var(--wa-hover);
}

.wa-fab-label {
  display: none;
  padding-right: 0.25rem;
}

@media (min-width: 640px) {
  .wa-fab {
    right: 1.5rem;
    bottom: 1.5rem;
    padding: 0 1.25rem 0 1rem;
  }

  .wa-fab-label {
    display: inline;
  }
}
</style>
