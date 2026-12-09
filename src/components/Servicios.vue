<script setup lang="ts">
import type { Component } from 'vue'
import { RouterLink } from 'vue-router'
import { Gauge, Globe, LayoutTemplate, ServerCog } from 'lucide-vue-next'
import { findProject, type Project } from '../data/projects'
import { markTransitionSource } from '../composables/projectTransition'

// Cada servicio enlaza a los proyectos donde se puede ver hecho
const servicios: { title: string; text: string; icon: Component; ejemplos: string[] }[] = [
  {
    title: 'Sitios web',
    text: 'Landings y sitios corporativos rápidos, con un panel para que actualices tu contenido.',
    icon: Globe,
    ejemplos: ['ghg-landing', 'territorial-landing'],
  },
  {
    title: 'Sistemas a medida',
    text: 'Ventas, caja, reportes y accesos por rol, construidos alrededor de cómo trabaja tu empresa.',
    icon: ServerCog,
    ejemplos: ['transport-erp', 'dga-app'],
  },
  {
    title: 'Diseño de interfaces',
    text: 'Prototipos que revisas y apruebas antes de que empiece a programar.',
    icon: LayoutTemplate,
    ejemplos: ['gemma-landing', 'tradevault'],
  },
  {
    title: 'SEO y rendimiento',
    text: 'Optimización técnica para que tu sitio aparezca en Google y cargue rápido en el celular.',
    icon: Gauge,
    ejemplos: [],
  },
]

const items = servicios.map((s) => ({
  ...s,
  proyectos: s.ejemplos.map(findProject).filter((p): p is Project => !!p),
}))
</script>

<template>
  <section id="servicios" class="py-20 md:py-28">
    <div class="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
      <div class="max-w-xl">
        <h2 class="section-title type-heading">Servicios</h2>
        <p class="type-lead mt-3 text-muted">En qué te puedo ayudar, con ejemplos de proyectos reales.</p>
      </div>

      <ul class="mt-12 grid gap-x-12 sm:grid-cols-2">
        <li v-for="s in items" :key="s.title" class="service">
          <div>
            <h3 class="type-title flex items-center gap-2.5 text-xl">
              <component :is="s.icon" :size="20" class="shrink-0 text-accent" aria-hidden="true" />
              {{ s.title }}
            </h3>
            <p class="mt-2 max-w-[42ch] text-muted">{{ s.text }}</p>
            <p v-if="s.proyectos.length" class="mt-3 text-[0.9375rem] text-subtle">
              Ejemplos:
              <template v-for="(p, i) in s.proyectos" :key="p.slug">
                <RouterLink
                  :to="{ name: 'project', params: { slug: p.slug } }"
                  class="link ml-1"
                  @click="markTransitionSource(p.slug, 'link')"
                >{{ p.title }}</RouterLink><span v-if="i < s.proyectos.length - 1">,</span>
              </template>
            </p>
          </div>
        </li>
      </ul>
    </div>
  </section>
</template>

<style scoped>
.service {
  padding: 1.75rem 0;
  border-top: 1px solid var(--line);
}
</style>
