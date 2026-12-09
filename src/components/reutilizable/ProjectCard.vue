<script setup lang="ts">
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import { AppWindow, ArrowRight, ArrowUpRight, Globe } from 'lucide-vue-next'
import { displayHost, type Project } from '../../data/projects'
import { markTransitionSource, mediaTransitionName } from '../../composables/projectTransition'

const props = withDefaults(defineProps<{ project: Project; wide?: boolean }>(), { wide: false })

const host = computed(() => displayHost(props.project))
const sizes = computed(() =>
  props.wide
    ? '(min-width: 1152px) 544px, (min-width: 768px) 50vw, 100vw'
    : '(min-width: 1152px) 360px, (min-width: 768px) 50vw, 100vw',
)
</script>

<template>
  <article class="card group relative flex h-full flex-col">
    <div class="card-media aspect-[16/10] overflow-hidden">
      <img
        :src="project.thumb"
        :srcset="`${project.thumb} 960w, ${project.hero} 1920w`"
        :sizes="sizes"
        :alt="`Captura de ${project.title}`"
        width="960"
        height="602"
        loading="lazy"
        decoding="async"
        class="card-img h-full w-full object-cover object-top"
        :style="{ viewTransitionName: mediaTransitionName(project.slug, 'grid') }"
      />
    </div>

    <div class="flex flex-1 flex-col p-5 sm:p-6">
      <div class="flex items-start justify-between gap-3">
        <h3 class="type-title text-xl">
          <RouterLink
            :to="{ name: 'project', params: { slug: project.slug } }"
            class="stretched"
            @click="markTransitionSource(project.slug, 'grid')"
          >{{ project.title }}</RouterLink>
        </h3>
        <span class="kind">
          <AppWindow v-if="project.tipo === 'Aplicación web'" :size="14" aria-hidden="true" />
          <Globe v-else :size="14" aria-hidden="true" />
          {{ project.tipo }}
        </span>
      </div>
      <p class="mt-2 text-[0.9375rem] leading-relaxed text-muted">{{ project.shortDescription }}</p>

      <p class="mt-4 text-sm text-muted">
        <span class="font-medium text-ink">Rol:</span> {{ project.role }}
      </p>

      <ul class="mt-4 flex flex-wrap gap-1.5" :aria-label="`Tecnologías de ${project.title}`">
        <li v-for="t in project.technologies" :key="t" class="tag">{{ t }}</li>
      </ul>

      <div class="mt-auto flex items-center justify-between gap-3 pt-5">
        <span class="more" aria-hidden="true">
          Ver proyecto
          <ArrowRight :size="16" class="more-arrow" />
        </span>
        <a
          v-if="project.external && host"
          :href="project.external"
          target="_blank"
          rel="noopener noreferrer"
          class="host-link"
        >
          {{ host }}
          <ArrowUpRight :size="14" aria-hidden="true" />
          <span class="sr-only">(se abre en otra pestaña)</span>
        </a>
      </div>
    </div>
  </article>
</template>

<style scoped>
.card {
  overflow: hidden;
  border: 1px solid var(--card-border);
  border-radius: 14px;
  background: var(--card);
  box-shadow: var(--shadow);
  transition: box-shadow 220ms ease, transform 220ms var(--ease-out-quint);
}

.card:hover {
  transform: translateY(-3px);
  box-shadow: var(--shadow-lg);
}

.card:has(.stretched:focus-visible) {
  outline: 2px solid var(--accent);
  outline-offset: 3px;
}

.card-media {
  border-bottom: 1px solid var(--line);
  background: var(--surface);
}

.card-img {
  transition: transform 420ms var(--ease-out-quint);
}

.card:hover .card-img {
  transform: scale(1.025);
}

.kind {
  display: inline-flex;
  flex-shrink: 0;
  margin-top: 0.125rem;
  align-items: center;
  gap: 0.375rem;
  min-height: 1.625rem;
  padding: 0 0.625rem;
  border-radius: 999px;
  background: var(--accent-soft);
  color: var(--accent);
  font-size: 0.8125rem;
  font-weight: 600;
}

/* Todo el título es el enlace; su ::after cubre la tarjeta para que sea clicable */
.stretched {
  color: var(--ink);
}

.stretched::after {
  content: "";
  position: absolute;
  inset: 0;
  z-index: 1;
}

.stretched:focus-visible {
  outline: none;
}

/* El enlace al sitio en vivo queda por encima del enlace de la tarjeta */
.host-link {
  position: relative;
  z-index: 2;
  display: inline-flex;
  align-items: center;
  gap: 0.25rem;
  padding: 0.25rem 0;
  font-size: 0.8125rem;
  font-weight: 500;
  color: var(--subtle);
  transition: color 160ms ease;
}

.host-link:hover {
  color: var(--accent);
}

.more {
  display: inline-flex;
  align-items: center;
  gap: 0.375rem;
  font-size: 0.9375rem;
  font-weight: 600;
  color: var(--accent);
}

.more-arrow {
  transition: transform 200ms var(--ease-out-quint);
}

.card:hover .more-arrow {
  transform: translateX(3px);
}
</style>
