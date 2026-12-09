<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, watchEffect } from 'vue'
import { RouterLink, useRouter } from 'vue-router'
import { AppWindow, ArrowLeft, ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight, Globe } from 'lucide-vue-next'
import BrandIcon from './icons/BrandIcon.vue'
import { displayHost, findProject, projects } from '../data/projects'
import { site, whatsappLink } from '../data/site'
import {
  detailTransitionName,
  markTransitionSource,
  mediaTransitionName,
} from '../composables/projectTransition'

const props = defineProps<{ slug: string }>()
const router = useRouter()

const project = computed(() => findProject(props.slug))
const host = computed(() => (project.value ? displayHost(project.value) : null))
const extraImages = computed(() => project.value?.gallery.slice(1) ?? [])
const projectWhatsapp = computed(() =>
  project.value
    ? whatsappLink(`Hola Aldo, vi tu proyecto ${project.value.title} y quiero consultar sobre algo parecido.`)
    : site.whatsapp,
)
const position = computed(() => projects.findIndex((p) => p.slug === props.slug))
const nextProject = computed(() => (position.value >= 0 ? projects[(position.value + 1) % projects.length] : null))
const prevProject = computed(() =>
  position.value >= 0 ? projects[(position.value - 1 + projects.length) % projects.length] : null,
)

function goToProject(slug: string) {
  markTransitionSource(slug, 'pager')
  router.push({ name: 'project', params: { slug } })
}

// Flechas ← → para recorrer los proyectos, salvo mientras se escribe en un campo
const onKey = (e: KeyboardEvent) => {
  if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return
  const target = e.target as HTMLElement
  if (target.closest('input, textarea, select, [contenteditable]')) return
  if (e.key === 'ArrowLeft' && prevProject.value) goToProject(prevProject.value.slug)
  if (e.key === 'ArrowRight' && nextProject.value) goToProject(nextProject.value.slug)
}

onMounted(() => window.addEventListener('keydown', onKey))
onBeforeUnmount(() => window.removeEventListener('keydown', onKey))

watchEffect(() => {
  document.title = project.value ? `${project.value.title} — ${site.name}` : `Proyecto no encontrado — ${site.name}`
})

/*
  "Proyectos" vuelve a la posición exacta de la lista si se llegó desde la home
  (historial); si se entró directo a esta URL, abre la home en la sección.
*/
function backToProjects(event: MouseEvent, navigate: (e?: MouseEvent) => unknown) {
  const back = router.options.history.state.back
  if (typeof back === 'string' && back.split('#')[0] === '/') {
    event.preventDefault()
    router.back()
    return
  }
  navigate(event)
}
</script>

<template>
  <article v-if="project">
    <div class="mx-auto max-w-6xl px-5 pt-6 sm:px-6 md:pt-10 lg:px-8">
      <nav aria-label="Proyectos" class="flex items-center justify-between gap-4">
        <RouterLink v-slot="{ href, navigate }" :to="{ name: 'home', hash: '#proyectos' }" custom>
          <a
            :href="href"
            class="-ml-2 inline-flex items-center gap-2 rounded-lg px-2 py-2 text-[0.9375rem] font-medium text-muted transition-colors hover:bg-tag hover:text-ink"
            @click="backToProjects($event, navigate)"
          >
            <ArrowLeft :size="18" aria-hidden="true" />
            Todos los proyectos
          </a>
        </RouterLink>

        <div v-if="prevProject && nextProject" class="flex items-center gap-1.5">
          <span class="num mr-2 text-sm text-subtle">{{ position + 1 }} de {{ projects.length }}</span>
          <RouterLink
            :to="{ name: 'project', params: { slug: prevProject.slug } }"
            class="pager-btn"
            :aria-label="`Proyecto anterior: ${prevProject.title}`"
            :title="`${prevProject.title} (tecla ←)`"
            aria-keyshortcuts="ArrowLeft"
            @click="markTransitionSource(prevProject.slug, 'pager')"
          >
            <ChevronLeft :size="20" aria-hidden="true" />
          </RouterLink>
          <RouterLink
            :to="{ name: 'project', params: { slug: nextProject.slug } }"
            class="pager-btn"
            :aria-label="`Proyecto siguiente: ${nextProject.title}`"
            :title="`${nextProject.title} (tecla →)`"
            aria-keyshortcuts="ArrowRight"
            @click="markTransitionSource(nextProject.slug, 'pager')"
          >
            <ChevronRight :size="20" aria-hidden="true" />
          </RouterLink>
        </div>
      </nav>

      <header class="mt-8 grid gap-6 md:mt-10 lg:grid-cols-12 lg:items-end lg:gap-12">
        <div class="lg:col-span-8">
          <h1 class="type-display text-[2.5rem] md:text-6xl">{{ project.title }}</h1>
          <p class="type-lead mt-4 max-w-2xl text-muted md:text-xl">{{ project.shortDescription }}</p>
        </div>
        <div v-if="project.external && host" class="lg:col-span-4 lg:justify-self-end">
          <a :href="project.external" target="_blank" rel="noopener noreferrer" class="btn btn-outline">
            Visitar {{ host }}
            <ArrowUpRight :size="17" aria-hidden="true" />
            <span class="sr-only">(se abre en otra pestaña)</span>
          </a>
        </div>
      </header>

      <div class="shot mt-10 md:mt-12" :style="{ aspectRatio: project.heroRatio ?? '16 / 9' }">
        <img
          :key="project.slug"
          :src="project.hero"
          :srcset="`${project.thumb} 960w, ${project.hero} 1920w`"
          sizes="(min-width: 1152px) 1088px, 100vw"
          :alt="`Captura de ${project.title}`"
          width="1920"
          height="1080"
          fetchpriority="high"
          class="h-full w-full object-cover object-top"
          :style="{ viewTransitionName: detailTransitionName(project.slug) }"
        />
      </div>

      <div class="mt-14 grid gap-10 md:mt-20 lg:grid-cols-12 lg:gap-14">
        <div class="lg:col-span-7">
          <h2 class="type-heading text-2xl md:text-[1.75rem]">Sobre el proyecto</h2>
          <p class="mt-5 max-w-[65ch] text-lg leading-relaxed text-muted">{{ project.longDescription }}</p>
        </div>

        <dl class="info-card lg:col-span-5">
          <div class="info-row">
            <dt class="info-label">Tipo</dt>
            <dd class="mt-1.5">
              <span class="kind">
                <AppWindow v-if="project.tipo === 'Aplicación web'" :size="14" aria-hidden="true" />
                <Globe v-else :size="14" aria-hidden="true" />
                {{ project.tipo }}
              </span>
            </dd>
          </div>
          <div class="info-row">
            <dt class="info-label">Mi rol</dt>
            <dd class="mt-1 font-medium">{{ project.role }}</dd>
          </div>
          <div class="info-row">
            <dt class="info-label">Tecnologías</dt>
            <dd class="mt-2.5">
              <ul class="flex flex-wrap gap-1.5">
                <li v-for="t in project.technologies" :key="t" class="tag">{{ t }}</li>
              </ul>
            </dd>
          </div>
          <div v-if="project.external && host" class="info-row">
            <dt class="info-label">Sitio</dt>
            <dd class="mt-1">
              <a :href="project.external" target="_blank" rel="noopener noreferrer" class="link inline-flex items-center gap-1">
                {{ host }}
                <ArrowUpRight :size="16" aria-hidden="true" />
                <span class="sr-only">(se abre en otra pestaña)</span>
              </a>
            </dd>
          </div>
        </dl>
      </div>

      <div v-if="extraImages.length" class="mt-16 grid gap-6 md:mt-20 md:grid-cols-2">
        <div
          v-for="(img, i) in extraImages"
          :key="img"
          class="shot aspect-video"
          :class="{ 'md:col-span-2': extraImages.length % 2 === 1 && i === 0 }"
        >
          <img
            :src="img"
            :alt="`${project.title}, captura ${i + 2}`"
            width="1920"
            height="1080"
            loading="lazy"
            decoding="async"
            class="h-full w-full object-cover object-top"
          />
        </div>
      </div>

      <aside class="on-panel cta-panel mt-16 md:mt-24" aria-labelledby="cta-title">
        <div class="max-w-xl">
          <h2 id="cta-title" class="type-heading text-[1.75rem] text-panel-ink md:text-4xl">¿Necesitas algo parecido?</h2>
          <p class="mt-3 text-panel-muted md:text-lg">Cuéntame tu idea. {{ site.responseTime }}.</p>
        </div>
        <a :href="projectWhatsapp" target="_blank" rel="noopener noreferrer" data-hides-wa class="btn btn-wa btn-lg shrink-0">
          <BrandIcon name="whatsapp" :size="20" />
          Escríbeme por WhatsApp
          <span class="sr-only">(se abre en otra pestaña)</span>
        </a>
      </aside>

      <nav v-if="nextProject" aria-label="Siguiente proyecto" class="py-14 md:py-20">
        <RouterLink v-slot="{ href, navigate }" :to="{ name: 'project', params: { slug: nextProject.slug } }" custom>
          <a
            :href="href"
            class="next-link group grid items-center gap-6 md:grid-cols-12 md:gap-12"
            @click="markTransitionSource(nextProject.slug, 'next'); navigate($event)"
          >
            <div class="md:col-span-7">
              <p class="next-title type-display text-4xl md:text-5xl">{{ nextProject.title }}</p>
              <p class="mt-3 text-muted">{{ nextProject.shortDescription }}</p>
              <span class="next-cta mt-5">
                Siguiente proyecto
                <ArrowRight :size="17" aria-hidden="true" class="next-arrow" />
              </span>
            </div>
            <div class="shot aspect-video md:col-span-5">
              <img
                :src="nextProject.thumb"
                :alt="`Captura de ${nextProject.title}`"
                width="960"
                height="602"
                loading="lazy"
                decoding="async"
                class="h-full w-full object-cover object-top"
                :style="{ viewTransitionName: mediaTransitionName(nextProject.slug, 'next') }"
              />
            </div>
          </a>
        </RouterLink>
      </nav>
    </div>
  </article>

  <div v-else class="mx-auto max-w-6xl px-5 pb-24 pt-20 sm:px-6 lg:px-8">
    <h1 class="type-display text-5xl">No encontré este proyecto.</h1>
    <p class="type-lead mt-4 text-muted">Puede que el enlace esté mal escrito. Estos son todos mis proyectos:</p>
    <RouterLink :to="{ name: 'home', hash: '#proyectos' }" class="btn btn-primary mt-8">Ver todos los proyectos</RouterLink>
  </div>
</template>

<style scoped>
.pager-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 2.75rem;
  height: 2.75rem;
  border: 1px solid var(--line-strong);
  border-radius: 10px;
  background: var(--card);
  color: var(--ink);
  transition: background-color 160ms ease, border-color 160ms ease;
}

.pager-btn:hover {
  background: var(--surface);
  border-color: var(--subtle);
}

.kind {
  display: inline-flex;
  align-items: center;
  gap: 0.375rem;
  min-height: 1.75rem;
  padding: 0 0.75rem;
  border-radius: 999px;
  background: var(--accent-soft);
  color: var(--accent);
  font-size: 0.875rem;
  font-weight: 600;
}

.shot {
  overflow: hidden;
  border: 1px solid var(--card-border);
  border-radius: 14px;
  background: var(--surface);
  box-shadow: var(--shadow-lg);
}

.info-card {
  align-self: start;
  border: 1px solid var(--card-border);
  border-radius: 14px;
  background: var(--card);
  box-shadow: var(--shadow);
}

.info-row {
  padding: 1.25rem 1.5rem;
}

.info-row + .info-row {
  border-top: 1px solid var(--line);
}

.info-label {
  font-size: 0.875rem;
  color: var(--subtle);
}

.cta-panel {
  display: flex;
  flex-direction: column;
  gap: 1.75rem;
  padding: 2rem;
  border: 1px solid var(--card-border);
  border-radius: 24px;
  background: var(--panel);
  color: var(--panel-ink);
}

@media (min-width: 768px) {
  .cta-panel {
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
    padding: 3rem;
  }
}

.next-title {
  transition: color 200ms ease;
}

.next-link:hover .next-title {
  color: var(--accent);
}

.next-cta {
  display: inline-flex;
  align-items: center;
  gap: 0.375rem;
  font-weight: 600;
  color: var(--accent);
}

.next-arrow {
  transition: transform 200ms var(--ease-out-quint);
}

.next-link:hover .next-arrow {
  transform: translateX(3px);
}
</style>
