<script setup lang="ts">
import { Clock, MapPin } from 'lucide-vue-next'
import HeroReel from './HeroReel.vue'
import BrandIcon from './icons/BrandIcon.vue'
import { site } from '../data/site'
import { useSectionNav } from '../composables/useSectionNav'

const goTo = useSectionNav()

const heroStack = ['Go', 'Java', '.NET', 'Python', 'React', 'Vue', 'Docker', 'AWS']
</script>

<template>
  <section id="inicio" class="relative">
    <div class="mx-auto grid max-w-6xl items-center gap-12 px-5 pb-20 pt-10 sm:px-6 md:pt-16 lg:grid-cols-12 lg:gap-12 lg:px-8 lg:pb-28 lg:pt-20">
      <div class="lg:col-span-6">
        <h1 class="type-display text-[2.5rem] sm:text-5xl lg:text-[3.5rem]">
          Hola, soy <span class="text-accent">Aldo</span>.
          <span class="mt-1 block text-muted">{{ site.role }}.</span>
        </h1>

        <p class="type-lead mt-6 max-w-[34rem] text-muted">
          <strong class="font-semibold text-ink">{{ site.specialty }}.</strong>
          {{ site.pitch }}
        </p>

        <div id="hero-cta" data-hides-wa class="mt-8 flex flex-wrap items-center gap-3">
          <a :href="site.whatsapp" target="_blank" rel="noopener noreferrer" class="btn btn-wa btn-lg w-full sm:w-auto">
            <BrandIcon name="whatsapp" :size="20" />
            Escríbeme por WhatsApp
            <span class="sr-only">(se abre en otra pestaña)</span>
          </a>
          <a href="/#proyectos" class="btn btn-outline btn-lg w-full sm:w-auto" @click.prevent="goTo('proyectos')">Ver proyectos</a>
        </div>

        <ul class="mt-8 flex flex-wrap gap-2" aria-label="Tecnologías principales">
          <li v-for="t in heroStack" :key="t" class="tag">{{ t }}</li>
        </ul>

        <p class="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-[0.9375rem] text-subtle">
          <span class="inline-flex items-center gap-1.5"><MapPin :size="16" aria-hidden="true" />{{ site.city }}</span>
          <span class="inline-flex items-center gap-1.5"><Clock :size="16" aria-hidden="true" />{{ site.responseTime }}</span>
        </p>
      </div>

      <div class="lg:col-span-6">
        <HeroReel />
      </div>
    </div>
  </section>
</template>
