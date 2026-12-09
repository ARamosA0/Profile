<script setup lang="ts">
import type { Component } from 'vue'
import { Cloud, Layers, MonitorSmartphone, ServerCog } from 'lucide-vue-next'
import BrandIcon from './icons/BrandIcon.vue'
import { experience, site } from '../data/site'
import { projects } from '../data/projects'

const groupIcon: Record<string, Component> = {
  Backend: ServerCog,
  Frontend: MonitorSmartphone,
  'DevOps y nube': Cloud,
}

// Lo que aparece en los proyectos y no está ya en los grupos principales
const listed = new Set(experience.stack.flatMap((g) => g.items.map((i) => i.toLowerCase())))
const alsoUsed = [...new Set(projects.flatMap((p) => p.technologies))].filter((t) => !listed.has(t.toLowerCase()))
</script>

<template>
  <section id="trayectoria" class="border-y border-line bg-surface py-20 md:py-28">
    <div class="mx-auto grid max-w-6xl gap-12 px-5 sm:px-6 lg:grid-cols-12 lg:gap-14 lg:px-8">
      <div class="lg:col-span-5">
        <h2 class="section-title type-heading">Trayectoria</h2>
        <p class="type-lead mt-3 text-muted">
          <strong class="font-semibold text-ink">{{ experience.years }} años de experiencia</strong>
          trabajando como desarrollador Full Stack, Backend y DevOps.
        </p>

        <ul class="roles mt-8" aria-label="Roles en los que he trabajado">
          <li v-for="r in experience.roles" :key="r.title" class="py-4">
            <h3 class="type-title text-[1.0625rem]">{{ r.title }}</h3>
            <p class="mt-1 text-[0.9375rem] text-muted">{{ r.text }}</p>
          </li>
        </ul>

        <div class="mt-9 flex flex-wrap gap-3">
          <a :href="site.github" target="_blank" rel="noopener noreferrer" class="btn btn-outline">
            <BrandIcon name="github" :size="17" />
            GitHub
            <span class="sr-only">(se abre en otra pestaña)</span>
          </a>
          <a :href="site.linkedin" target="_blank" rel="noopener noreferrer" class="btn btn-outline">
            <BrandIcon name="linkedin" :size="17" />
            LinkedIn
            <span class="sr-only">(se abre en otra pestaña)</span>
          </a>
        </div>
      </div>

      <div class="stack-card lg:col-span-7">
        <div v-for="g in experience.stack" :key="g.group" class="stack-row">
          <h3 class="flex items-center gap-2.5 text-[0.9375rem] font-semibold">
            <component :is="groupIcon[g.group]" :size="18" class="text-accent" aria-hidden="true" />
            {{ g.group }}
          </h3>
          <ul class="mt-3 flex flex-wrap gap-2">
            <li v-for="t in g.items" :key="t" class="tag tag-strong">{{ t }}</li>
          </ul>
        </div>

        <div class="stack-row">
          <h3 class="flex items-center gap-2.5 text-[0.9375rem] font-semibold">
            <Layers :size="18" class="text-accent" aria-hidden="true" />
            También en mis proyectos
          </h3>
          <ul class="mt-3 flex flex-wrap gap-2">
            <li v-for="t in alsoUsed" :key="t" class="tag">{{ t }}</li>
          </ul>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.roles {
  border-top: 1px solid var(--line-strong);
}

.roles > li {
  border-bottom: 1px solid var(--line);
}

.stack-card {
  align-self: start;
  overflow: hidden;
  border: 1px solid var(--card-border);
  border-radius: 14px;
  background: var(--card);
  box-shadow: var(--shadow);
}

.stack-row {
  padding: 1.5rem;
}

.stack-row + .stack-row {
  border-top: 1px solid var(--line);
}

@media (min-width: 640px) {
  .stack-row {
    padding: 1.625rem 1.875rem;
  }
}

.tag-strong {
  min-height: 2rem;
  padding: 0 0.75rem;
  font-size: 0.875rem;
  font-weight: 600;
  color: var(--ink);
}
</style>
