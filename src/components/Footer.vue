<script setup lang="ts">
import BrandIcon from './icons/BrandIcon.vue'
import { sections, site } from '../data/site'
import { useSectionNav } from '../composables/useSectionNav'
import { theme, toggleTheme } from '../composables/useTheme'

const goTo = useSectionNav()
const year = new Date().getFullYear()
</script>

<template>
  <footer class="border-t border-line text-[0.9375rem]">
    <div class="mx-auto flex max-w-6xl flex-col gap-8 px-5 py-12 sm:px-6 md:flex-row md:items-start md:justify-between lg:px-8">
      <div>
        <p class="footer-mark">Aldo<span class="text-accent">.DEV</span></p>
        <p class="mt-1.5 text-muted">{{ site.role }} · {{ site.city }}</p>
      </div>

      <nav aria-label="Secciones">
        <ul class="flex flex-wrap gap-x-6 gap-y-2">
          <li v-for="s in sections" :key="s.id">
            <a :href="`/#${s.id}`" class="link-quiet text-muted hover:text-ink" @click.prevent="goTo(s.id)">{{ s.label }}</a>
          </li>
        </ul>
      </nav>

      <div class="flex items-center gap-1 md:-mr-2">
        <a :href="site.whatsapp" target="_blank" rel="noopener noreferrer" class="icon-btn" aria-label="WhatsApp (se abre en otra pestaña)">
          <BrandIcon name="whatsapp" :size="19" />
        </a>
        <a :href="site.github" target="_blank" rel="noopener noreferrer" class="icon-btn" aria-label="GitHub (se abre en otra pestaña)">
          <BrandIcon name="github" :size="19" />
        </a>
        <a :href="site.linkedin" target="_blank" rel="noopener noreferrer" class="icon-btn" aria-label="LinkedIn (se abre en otra pestaña)">
          <BrandIcon name="linkedin" :size="19" />
        </a>
      </div>
    </div>

    <div class="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
      <div class="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-t border-line py-6 text-sm text-subtle">
        <p>© {{ year }} {{ site.person }}</p>
        <button type="button" class="link-quiet py-1 hover:text-ink" @click="toggleTheme">
          {{ theme === 'dark' ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro' }}
        </button>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.footer-mark {
  font-size: 1.25rem;
  font-weight: 700;
  letter-spacing: -0.03em;
  line-height: 1.2;
}
</style>
