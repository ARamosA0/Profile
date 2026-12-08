<script setup lang="ts">
import { RouterLink } from 'vue-router'
import type { Project } from '../../data/projects'
import { markTransitionSource, mediaTransitionName } from '../../composables/projectTransition'

defineProps<{ project: Project }>()
</script>

<template>
  <RouterLink v-slot="{ href, navigate }" :to="{ name: 'project', params: { slug: project.slug } }" custom>
    <a
      :href="href"
      class="card group block"
      @click="markTransitionSource(project.slug, 'grid'); navigate($event)"
    >
      <div class="card-media aspect-video overflow-hidden rounded-[10px] border border-line bg-stone">
        <img
          :src="project.thumb"
          :srcset="`${project.thumb} 960w, ${project.hero} 1920w`"
          sizes="(min-width: 1152px) 544px, (min-width: 768px) 50vw, 100vw"
          :alt="`Captura de ${project.title}`"
          width="1920"
          height="1080"
          loading="lazy"
          decoding="async"
          class="h-full w-full object-cover object-top"
          :style="{ viewTransitionName: mediaTransitionName(project.slug, 'grid') }"
        />
      </div>
      <div class="mt-4 flex items-baseline justify-between gap-4">
        <h3 class="card-title type-title text-xl">{{ project.title }}</h3>
        <span class="shrink-0 text-sm text-muted">{{ project.tipo }}</span>
      </div>
    </a>
  </RouterLink>
</template>

<style scoped>
.card-media {
  transition: border-color 200ms ease;
}

.card-title {
  text-decoration-line: underline;
  text-decoration-color: transparent;
  text-decoration-thickness: 2px;
  text-underline-offset: 0.25em;
  transition: text-decoration-color 200ms ease;
}

.card:hover .card-media {
  border-color: var(--line-strong);
}

.card:hover .card-title,
.card:focus-visible .card-title {
  text-decoration-color: var(--accent);
}
</style>
