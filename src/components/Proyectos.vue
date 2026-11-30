<script setup lang="ts">
import { computed, nextTick, ref } from 'vue'
import ProjectCard from './reutilizable/ProjectCard.vue'
import { projects, type ProjectType } from '../data/projects'
import { canViewTransition } from '../composables/motion'

type Filter = 'todos' | ProjectType

const filters: { key: Filter; label: string }[] = [
  { key: 'todos', label: 'Todos' },
  { key: 'Sitio web', label: 'Sitios web' },
  { key: 'Aplicación web', label: 'Aplicaciones' },
]

const filter = ref<Filter>('todos')
const filtering = ref(false)

const matches = (key: Filter) => (key === 'todos' ? projects : projects.filter((p) => p.tipo === key))
const visible = computed(() => matches(filter.value))

// Las tarjetas se reacomodan con View Transitions; sin soporte, el cambio es inmediato.
async function setFilter(key: Filter) {
  if (key === filter.value) return
  if (!canViewTransition()) {
    filter.value = key
    return
  }

  filtering.value = true
  await nextTick()
  const transition = document.startViewTransition(async () => {
    filter.value = key
    await nextTick()
  })
  transition.finished.finally(() => (filtering.value = false))
}
</script>

<template>
  <section id="proyectos" class="py-20 md:py-28">
    <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
      <div class="flex flex-wrap items-end justify-between gap-x-8 gap-y-6">
        <h2 class="type-heading text-4xl md:text-5xl">Proyectos</h2>

        <div class="flex flex-wrap gap-1" role="group" aria-label="Filtrar proyectos">
          <button
            v-for="f in filters"
            :key="f.key"
            type="button"
            class="filter-btn"
            :aria-pressed="filter === f.key"
            @click="setFilter(f.key)"
          >
            {{ f.label }}
            <span class="num ml-1 text-muted">{{ matches(f.key).length }}</span>
          </button>
        </div>
      </div>

      <ul class="mt-12 grid gap-x-8 gap-y-14 md:grid-cols-2" :class="{ 'is-filtering': filtering }">
        <li
          v-for="p in visible"
          :key="p.slug"
          data-vt-card
          :style="{ '--vt-card': `card-${p.slug}` }"
        >
          <ProjectCard :project="p" />
        </li>
      </ul>
    </div>
  </section>
</template>

<style scoped>
.filter-btn {
  min-height: 2.5rem;
  padding: 0 0.875rem;
  border-radius: 999px;
  font-size: 0.9375rem;
  font-stretch: 104%;
  font-weight: 520;
  color: var(--color-muted);
  transition: background-color 160ms ease, color 160ms ease;
}

.filter-btn:hover {
  color: var(--color-ink);
}

.filter-btn[aria-pressed="true"] {
  background: var(--color-ink);
  color: var(--color-paper);
}

.filter-btn[aria-pressed="true"] .text-muted {
  color: var(--color-basalt-muted);
}
</style>
