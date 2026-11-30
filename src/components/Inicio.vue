<script setup lang="ts">
import HeroReel from './HeroReel.vue'
import { site } from '../data/site'
import { useSectionNav } from '../composables/useSectionNav'

const goTo = useSectionNav()
</script>

<template>
  <section id="inicio" class="pt-16">
    <div class="mx-auto max-w-6xl px-4 pb-6 pt-12 sm:px-6 md:pt-20 lg:px-8">
      <div class="grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-12">
        <h1 class="type-display text-[2.625rem] sm:text-6xl lg:col-span-8 lg:text-[4.5rem]">
          Sitios y aplicaciones web hechos a medida.
        </h1>

        <div class="lg:col-span-4 lg:pb-2">
          <p class="type-lead max-w-sm text-muted">
            Estudio de desarrollo en Arequipa. Del diseño al despliegue, con un solo equipo.
          </p>
          <div class="mt-7 flex flex-wrap items-center gap-x-6 gap-y-4">
            <a :href="site.whatsapp" target="_blank" rel="noopener noreferrer" class="btn btn-primary">
              Escríbenos por WhatsApp
            </a>
            <a href="/#proyectos" class="link-quiet type-ui py-2" @click.prevent="goTo('proyectos')">
              Ver proyectos
            </a>
          </div>
        </div>
      </div>

      <div class="mt-12 md:mt-16">
        <HeroReel />
      </div>
    </div>
  </section>
</template>
