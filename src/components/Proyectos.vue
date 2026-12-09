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

/*
  Rejilla sin huecos: en escritorio las filas son de 3 tarjetas, y cuando el
  total no es múltiplo de 3, las primeras filas llevan 2 tarjetas más anchas
  (7 = 2 + 2 + 3). En tableta, con un total impar, la primera ocupa todo el ancho.
*/
const layout = computed(() => {
  const n = visible.value.length
  const wideCount = n === 1 ? 1 : n % 3 === 2 ? 2 : n % 3 === 1 ? 4 : 0
  return visible.value.map((p, i) => {
    const wide = i < wideCount
    const lg = n === 1 ? 'lg:col-span-6' : wide ? 'lg:col-span-3' : 'lg:col-span-2'
    const md = n % 2 === 1 && i === 0 ? 'md:col-span-6' : 'md:col-span-3'
    return { project: p, wide: wide || (n % 2 === 1 && i === 0), cls: `${md} ${lg}` }
  })
})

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
  <section id="proyectos" class="border-y border-line bg-surface py-20 md:py-28">
    <div class="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
      <div class="flex flex-wrap items-end justify-between gap-x-10 gap-y-6">
        <div class="max-w-xl">
          <h2 class="section-title type-heading">Proyectos</h2>
          <p class="type-lead mt-3 text-muted">
            Sitios web y aplicaciones que construí. En cada uno verás mi rol y el stack que usé.
          </p>
        </div>

        <div class="segmented" role="group" aria-label="Filtrar proyectos">
          <button
            v-for="f in filters"
            :key="f.key"
            type="button"
            class="seg-btn"
            :aria-pressed="filter === f.key"
            @click="setFilter(f.key)"
          >
            {{ f.label }}
            <span class="num seg-count">{{ matches(f.key).length }}</span>
          </button>
        </div>
      </div>

      <ul class="mt-12 grid gap-6 md:grid-cols-6 lg:gap-7" :class="{ 'is-filtering': filtering }">
        <li
          v-for="item in layout"
          :key="item.project.slug"
          :class="item.cls"
          data-vt-card
          :style="{ '--vt-card': `card-${item.project.slug}` }"
        >
          <ProjectCard :project="item.project" :wide="item.wide" />
        </li>
      </ul>
    </div>
  </section>
</template>

<style scoped>
.segmented {
  display: inline-flex;
  gap: 0.25rem;
  padding: 0.25rem;
  border: 1px solid var(--line);
  border-radius: 12px;
  background: var(--card);
}

.seg-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.375rem;
  min-height: 2.25rem;
  padding: 0 0.875rem;
  border-radius: 8px;
  font-size: 0.9375rem;
  font-weight: 500;
  color: var(--muted);
  transition: background-color 160ms ease, color 160ms ease;
}

.seg-btn:hover {
  color: var(--ink);
  background: var(--tag);
}

.seg-btn[aria-pressed="true"] {
  background: var(--ink);
  color: var(--bg);
}

.seg-count {
  font-size: 0.8125rem;
  opacity: 0.7;
}
</style>
