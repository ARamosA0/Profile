<script setup lang="ts">
import { RouterLink } from 'vue-router'
import { findProject, type Project } from '../data/projects'
import { markTransitionSource } from '../composables/projectTransition'

// Cada servicio enlaza a los proyectos donde se puede ver hecho
const servicios = [
  {
    title: 'Sitios web',
    text: 'Landings y sitios corporativos rápidos, con un panel para que actualices tu contenido.',
    ejemplos: ['ghg-landing', 'territorial-landing'],
  },
  {
    title: 'Sistemas a medida',
    text: 'Ventas, caja, reportes y accesos por rol, construidos alrededor de cómo trabaja tu empresa.',
    ejemplos: ['transport-erp', 'dga-app'],
  },
  {
    title: 'Diseño de interfaces',
    text: 'Prototipos que revisas y apruebas antes de que empecemos a programar.',
    ejemplos: ['gemma-landing', 'tradevault'],
  },
  {
    title: 'SEO y rendimiento',
    text: 'Optimización técnica para que tu sitio aparezca en Google y cargue rápido en el celular.',
    ejemplos: [],
  },
].map((s) => ({ ...s, proyectos: s.ejemplos.map(findProject).filter((p): p is Project => !!p) }))
</script>

<template>
  <section id="servicios" class="py-20 md:py-28">
    <div class="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
      <h2 class="type-heading text-[2.25rem] md:text-5xl lg:col-span-4">Servicios</h2>

      <dl class="grid gap-x-10 sm:grid-cols-2 lg:col-span-8">
        <div v-for="s in servicios" :key="s.title" class="border-t border-line py-6">
          <dt class="type-title text-[1.3125rem]">{{ s.title }}</dt>
          <dd class="mt-2 max-w-[40ch] text-muted">{{ s.text }}</dd>
          <dd v-if="s.proyectos.length" class="mt-4 text-[0.9375rem]">
            <span class="text-muted">Ejemplos:</span>
            <template v-for="(p, i) in s.proyectos" :key="p.slug">
              <RouterLink
                :to="{ name: 'project', params: { slug: p.slug } }"
                class="example-link ml-1.5"
                @click="markTransitionSource(p.slug, 'link')"
              >{{ p.title }}</RouterLink><span v-if="i < s.proyectos.length - 1">,</span>
            </template>
          </dd>
        </div>
      </dl>
    </div>
  </section>
</template>

<style scoped>
.example-link {
  font-weight: 520;
  color: var(--accent);
  text-decoration-line: underline;
  text-decoration-thickness: 1.5px;
  text-underline-offset: 0.25em;
  text-decoration-color: color-mix(in oklab, var(--accent) 35%, transparent);
  transition: text-decoration-color 160ms ease;
}

.example-link:hover {
  text-decoration-color: currentColor;
}
</style>
