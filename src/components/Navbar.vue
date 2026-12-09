<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { Menu, Moon, Sun, X } from 'lucide-vue-next'
import BrandIcon from './icons/BrandIcon.vue'
import { sections, site, type SectionId } from '../data/site'
import { activeSection } from '../composables/useScrollSpy'
import { useSectionNav } from '../composables/useSectionNav'
import { theme, toggleTheme } from '../composables/useTheme'

const route = useRoute()
const goTo = useSectionNav()

const open = ref(false)
const scrolled = ref(false)
const toggleBtn = ref<HTMLButtonElement | null>(null)
const menuPanel = ref<HTMLElement | null>(null)

const current = computed(() => (route.name === 'project' ? 'proyectos' : activeSection.value))
const isDark = computed(() => theme.value === 'dark')

function navigate(id: SectionId) {
  open.value = false
  goTo(id)
}

let frame = 0
const onScroll = () => {
  if (frame) return
  frame = requestAnimationFrame(() => {
    frame = 0
    scrolled.value = window.scrollY > 8
  })
}

const onKey = (e: KeyboardEvent) => {
  if (e.key === 'Escape' && open.value) {
    open.value = false
    toggleBtn.value?.focus()
  }
}

watch(open, async (isOpen) => {
  document.documentElement.style.overflow = isOpen ? 'hidden' : ''
  document.documentElement.toggleAttribute('data-menu-open', isOpen)
  if (isOpen) {
    await nextTick()
    menuPanel.value?.querySelector<HTMLElement>('a')?.focus()
  }
})

watch(
  () => route.fullPath,
  () => (open.value = false),
)

onMounted(() => {
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('keydown', onKey)
})

onBeforeUnmount(() => {
  cancelAnimationFrame(frame)
  window.removeEventListener('scroll', onScroll)
  window.removeEventListener('keydown', onKey)
  document.documentElement.style.overflow = ''
  document.documentElement.removeAttribute('data-menu-open')
})
</script>

<template>
  <header
    class="site-nav sticky top-0 z-50 h-16 border-b transition-[background-color,border-color] duration-200"
    :class="scrolled || open ? 'border-line bg-bg/85 backdrop-blur-md' : 'border-transparent bg-bg'"
  >
    <nav class="mx-auto flex h-full max-w-6xl items-center justify-between gap-6 px-5 sm:px-6 lg:px-8" aria-label="Principal">
      <a href="/" class="wordmark" @click.prevent="navigate('inicio')">
        Aldo<span class="text-accent">.DEV</span>
        <span class="sr-only">, inicio</span>
      </a>

      <ul class="hidden items-center gap-1 md:flex">
        <li v-for="s in sections" :key="s.id">
          <a
            :href="`/#${s.id}`"
            class="nav-link"
            :aria-current="current === s.id ? (route.name === 'project' ? 'page' : 'location') : undefined"
            @click.prevent="navigate(s.id)"
          >
            {{ s.label }}
          </a>
        </li>
      </ul>

      <div class="flex shrink-0 items-center gap-1.5">
        <button
          type="button"
          class="icon-btn"
          :aria-label="isDark ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'"
          :title="isDark ? 'Modo claro' : 'Modo oscuro'"
          @click="toggleTheme"
        >
          <Sun v-if="isDark" :size="18" aria-hidden="true" />
          <Moon v-else :size="18" aria-hidden="true" />
        </button>

        <a :href="site.whatsapp" target="_blank" rel="noopener noreferrer" class="btn btn-wa btn-sm ml-1 hidden sm:inline-flex">
          <BrandIcon name="whatsapp" :size="16" />
          WhatsApp
          <span class="sr-only">(se abre en otra pestaña)</span>
        </a>

        <a
          :href="site.whatsapp"
          target="_blank"
          rel="noopener noreferrer"
          class="wa-icon sm:hidden"
          aria-label="Escríbeme por WhatsApp (se abre en otra pestaña)"
        >
          <BrandIcon name="whatsapp" :size="20" />
        </a>

        <button
          ref="toggleBtn"
          type="button"
          class="icon-btn -mr-2 md:hidden"
          :aria-expanded="open"
          aria-controls="menu-movil"
          :aria-label="open ? 'Cerrar menú' : 'Abrir menú'"
          @click="open = !open"
        >
          <X v-if="open" :size="22" aria-hidden="true" />
          <Menu v-else :size="22" aria-hidden="true" />
        </button>
      </div>
    </nav>
  </header>

  <Transition name="menu">
    <div
      v-if="open"
      id="menu-movil"
      ref="menuPanel"
      class="fixed inset-x-0 bottom-0 top-16 z-40 flex flex-col overflow-y-auto bg-bg px-5 pb-8 sm:px-6 md:hidden"
    >
      <ul class="mt-2">
        <li v-for="s in sections" :key="s.id" class="border-b border-line">
          <a
            :href="`/#${s.id}`"
            class="mobile-link type-heading flex items-center justify-between py-5 text-[1.75rem]"
            :aria-current="current === s.id ? 'location' : undefined"
            @click.prevent="navigate(s.id)"
          >
            {{ s.label }}
            <span v-if="current === s.id" class="h-2 w-2 rounded-full bg-accent" aria-hidden="true"></span>
          </a>
        </li>
      </ul>

      <div class="mt-auto pt-10">
        <a :href="site.whatsapp" target="_blank" rel="noopener noreferrer" class="btn btn-wa btn-lg w-full">
          <BrandIcon name="whatsapp" :size="20" />
          Escríbeme por WhatsApp
        </a>
        <div class="mt-5 flex items-center justify-center gap-2">
          <a :href="site.github" target="_blank" rel="noopener noreferrer" class="icon-btn" aria-label="GitHub (se abre en otra pestaña)">
            <BrandIcon name="github" :size="20" />
          </a>
          <a :href="site.linkedin" target="_blank" rel="noopener noreferrer" class="icon-btn" aria-label="LinkedIn (se abre en otra pestaña)">
            <BrandIcon name="linkedin" :size="20" />
          </a>
          <a :href="`mailto:${site.email}`" class="ml-2 text-muted link-quiet">{{ site.email }}</a>
        </div>
      </div>
    </div>
  </Transition>
</template>

<style scoped>
.site-nav {
  view-transition-name: site-nav;
}

.wordmark {
  font-size: 1.25rem;
  font-weight: 700;
  letter-spacing: -0.03em;
  color: var(--ink);
}

.nav-link {
  position: relative;
  display: inline-flex;
  align-items: center;
  padding: 0.5rem 0.875rem;
  border-radius: 8px;
  font-size: 0.9375rem;
  font-weight: 500;
  color: var(--muted);
  transition: color 160ms ease, background-color 160ms ease;
}

.nav-link:hover {
  color: var(--ink);
  background: var(--tag);
}

/* Sección actual: tinta plena y una línea de acento debajo */
.nav-link[aria-current]::after {
  content: "";
  position: absolute;
  left: 0.875rem;
  right: 0.875rem;
  bottom: 0.125rem;
  height: 2px;
  border-radius: 2px;
  background: var(--accent);
}

.nav-link[aria-current] {
  color: var(--ink);
}

.mobile-link {
  color: var(--ink);
}

.wa-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 2.5rem;
  height: 2.5rem;
  border-radius: 10px;
  background: var(--wa);
  color: var(--on-wa);
  transition: background-color 160ms ease;
}

.wa-icon:hover {
  background: var(--wa-hover);
}

@media (min-width: 640px) {
  .wa-icon {
    display: none;
  }
}

.menu-enter-active,
.menu-leave-active {
  transition: opacity 180ms ease, transform 220ms var(--ease-out-quint);
}

.menu-enter-from,
.menu-leave-to {
  opacity: 0;
  transform: translateY(-6px);
}
</style>
