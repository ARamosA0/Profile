<script setup lang="ts">
import { RouterLink } from 'vue-router'
import { sections, site } from '../data/site'
import { projects } from '../data/projects'
import { markTransitionSource } from '../composables/projectTransition'
import { useSectionNav } from '../composables/useSectionNav'
import { theme, toggleTheme } from '../composables/useTheme'

const goTo = useSectionNav()
const year = new Date().getFullYear()
</script>

<template>
  <footer class="border-t border-line bg-paper text-[0.9375rem]">
    <div class="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:grid-cols-2 sm:px-6 lg:grid-cols-12 lg:px-8">
      <div class="lg:col-span-4">
        <p class="footer-mark">TIKA Digital</p>
        <p class="mt-2 text-muted">Estudio de desarrollo web en {{ site.city }}.</p>
      </div>

      <nav aria-label="Secciones" class="lg:col-span-2">
        <p class="text-muted">Secciones</p>
        <ul class="mt-3 space-y-1.5">
          <li v-for="s in sections" :key="s.id">
            <a :href="`/#${s.id}`" class="link-quiet" @click.prevent="goTo(s.id)">{{ s.label }}</a>
          </li>
        </ul>
      </nav>

      <nav aria-label="Proyectos" class="lg:col-span-3">
        <p class="text-muted">Proyectos</p>
        <ul class="mt-3 grid grid-cols-2 gap-x-4 gap-y-1.5">
          <li v-for="p in projects" :key="p.slug">
            <RouterLink
              :to="{ name: 'project', params: { slug: p.slug } }"
              class="link-quiet"
              @click="markTransitionSource(p.slug, 'link')"
            >{{ p.title }}</RouterLink>
          </li>
        </ul>
      </nav>

      <div class="lg:col-span-3">
        <p class="text-muted">Contacto</p>
        <ul class="mt-3 space-y-1.5">
          <li><a :href="site.whatsapp" target="_blank" rel="noopener noreferrer" class="link-quiet">WhatsApp</a></li>
          <li><a :href="`mailto:${site.email}`" class="link-quiet">{{ site.email }}</a></li>
          <li><a :href="`tel:${site.phone.replace(/\s/g, '')}`" class="link-quiet num">{{ site.phone }}</a></li>
        </ul>
      </div>
    </div>

    <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
      <div class="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-t border-line py-6 text-sm text-muted">
        <p>© {{ year }} {{ site.name }}</p>
        <button type="button" class="link-quiet py-1" @click="toggleTheme">
          {{ theme === 'dark' ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro' }}
        </button>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.footer-mark {
  font-size: 1.5rem;
  font-weight: 680;
  font-variation-settings: "SHRP" 100;
  letter-spacing: -0.02em;
  line-height: 1.2;
}
</style>
