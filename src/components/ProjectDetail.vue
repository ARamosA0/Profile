<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, watchEffect } from 'vue'
import { RouterLink, useRouter } from 'vue-router'
import { ArrowLeft, ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-vue-next'
import { displayHost, findProject, projects } from '../data/projects'
import { site } from '../data/site'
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
  <article v-if="project" class="pt-16">
    <div class="mx-auto max-w-6xl px-4 pt-8 sm:px-6 md:pt-12 lg:px-8">
      <nav aria-label="Proyectos" class="flex items-center justify-between gap-4">
        <RouterLink v-slot="{ href, navigate }" :to="{ name: 'home', hash: '#proyectos' }" custom>
          <a
            :href="href"
            class="-ml-1 inline-flex items-center gap-2 rounded-md px-1 py-2 text-muted transition-colors hover:text-ink"
            @click="backToProjects($event, navigate)"
          >
            <ArrowLeft :size="18" aria-hidden="true" />
            Todos los proyectos
          </a>
        </RouterLink>

        <div v-if="prevProject && nextProject" class="flex items-center gap-1">
          <span class="num mr-2 text-sm text-muted">{{ position + 1 }} de {{ projects.length }}</span>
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

      <header class="mt-6 flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2">
        <h1 class="type-display text-5xl md:text-7xl">{{ project.title }}</h1>
        <p class="type-lead text-muted">{{ project.tipo }}</p>
      </header>

      <div class="mt-8 aspect-video overflow-hidden rounded-lg border border-line bg-stone md:mt-12">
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

      <div class="mt-12 grid gap-10 md:mt-16 lg:grid-cols-12 lg:gap-12">
        <div class="lg:col-span-7">
          <p class="type-heading text-2xl md:text-3xl">{{ project.shortDescription }}</p>
          <p class="mt-6 max-w-[62ch] text-lg leading-relaxed text-muted">{{ project.longDescription }}</p>
        </div>

        <dl class="divide-y divide-line border-y border-line lg:col-span-4 lg:col-start-9">
          <div class="py-4">
            <dt class="text-sm text-muted">Rol</dt>
            <dd class="mt-1">{{ project.role }}</dd>
          </div>
          <div class="py-4">
            <dt class="text-sm text-muted">Tecnologías</dt>
            <dd class="mt-1">{{ project.technologies.join(', ') }}</dd>
          </div>
          <div v-if="project.external && host" class="py-4">
            <dt class="text-sm text-muted">Sitio</dt>
            <dd class="mt-1">
              <a
                :href="project.external"
                target="_blank"
                rel="noopener noreferrer"
                class="link-quiet inline-flex items-center gap-1 font-medium text-accent"
              >
                {{ host }}
                <ArrowUpRight :size="16" aria-hidden="true" />
                <span class="sr-only">(se abre en otra pestaña)</span>
              </a>
            </dd>
          </div>
        </dl>
      </div>

      <div v-if="extraImages.length" class="mt-16 grid gap-6 md:mt-24 md:grid-cols-2">
        <div
          v-for="(img, i) in extraImages"
          :key="img"
          class="aspect-video overflow-hidden rounded-lg border border-line bg-stone"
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

      <nav v-if="nextProject" aria-label="Siguiente proyecto" class="mt-20 border-t border-line py-12 md:mt-28 md:py-16">
        <RouterLink v-slot="{ href, navigate }" :to="{ name: 'project', params: { slug: nextProject.slug } }" custom>
          <a
            :href="href"
            class="next-link group grid items-center gap-6 md:grid-cols-12 md:gap-12"
            @click="markTransitionSource(nextProject.slug, 'next'); navigate($event)"
          >
            <div class="md:col-span-7">
              <p class="text-muted">Siguiente proyecto</p>
              <p class="next-title type-display mt-2 text-4xl md:text-6xl">{{ nextProject.title }}</p>
            </div>
            <div class="aspect-video overflow-hidden rounded-[10px] border border-line bg-stone md:col-span-5">
              <img
                :src="nextProject.thumb"
                :alt="`Captura de ${nextProject.title}`"
                width="960"
                height="540"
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

  <div v-else class="mx-auto max-w-6xl px-4 pb-24 pt-32 sm:px-6 lg:px-8">
    <h1 class="type-display text-5xl">No encontramos este proyecto.</h1>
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
  border: 1px solid var(--line);
  border-radius: 6px;
  color: var(--ink);
  transition: background-color 160ms ease, border-color 160ms ease;
}

.pager-btn:hover {
  background: var(--stone);
  border-color: var(--line-strong);
}

.next-title {
  transition: color 200ms ease;
}

.next-link:hover .next-title {
  color: var(--accent);
}
</style>
