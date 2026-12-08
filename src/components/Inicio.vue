<script setup lang="ts">
import HeroReel from './HeroReel.vue'
import { site } from '../data/site'
import { useSectionNav } from '../composables/useSectionNav'

const goTo = useSectionNav()
</script>

<template>
  <section id="inicio">
    <!-- La pared carbón: el inicio abre sobre la banda oscura -->
    <div class="on-wall bg-wall pt-16 text-wall-ink">
      <div class="mx-auto max-w-6xl px-4 pb-12 pt-12 sm:px-6 md:pb-16 md:pt-20 lg:px-8">
        <div class="grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-12">
          <h1 class="type-display text-[2.625rem] sm:text-6xl lg:col-span-8 lg:text-[4.5rem]">
            Sitios web y sistemas a medida, hechos en Arequipa.
          </h1>

          <div class="lg:col-span-4 lg:pb-2">
            <p class="type-lead max-w-sm text-wall-muted">
              Diseñamos, programamos y publicamos tu proyecto con un solo equipo.
            </p>
            <div class="mt-7 flex flex-wrap items-center gap-x-6 gap-y-4">
              <a :href="site.whatsapp" target="_blank" rel="noopener noreferrer" class="btn btn-wall">
                Escríbenos por WhatsApp
              </a>
              <a href="/#proyectos" class="link-quiet type-ui py-2" @click.prevent="goTo('proyectos')">
                Ver proyectos
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- El carrusel cuelga del borde de la pared, mitad sobre la banda y mitad sobre la página -->
    <div class="mx-auto max-w-6xl px-4 pb-6 sm:px-6 lg:px-8">
      <div class="hang">
        <HeroReel />
      </div>
    </div>
  </section>
</template>

<style scoped>
.hang {
  position: relative;
  isolation: isolate;
}

.hang::before {
  content: "";
  position: absolute;
  top: -1px;
  left: 50%;
  z-index: -1;
  width: 100vw;
  height: 40%;
  translate: -50% 0;
  background: var(--wall);
}
</style>
