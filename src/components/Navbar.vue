<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { Menu, X } from 'lucide-vue-next'
import { sections, site, type SectionId } from '../data/site'
import { activeSection } from '../composables/useScrollSpy'
import { useSectionNav } from '../composables/useSectionNav'

const route = useRoute()
const goTo = useSectionNav()

const open = ref(false)
const scrolled = ref(false)
const toggleBtn = ref<HTMLButtonElement | null>(null)
const menuPanel = ref<HTMLElement | null>(null)

const current = computed(() => (route.name === 'project' ? 'proyectos' : activeSection.value))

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
  if (isOpen) {
    await nextTick()
    menuPanel.value?.querySelector<HTMLElement>('a')?.focus()
  }
})

watch(() => route.path, () => (open.value = false))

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
})
</script>

<template>
  <header
    class="site-nav fixed inset-x-0 top-0 z-50 h-16 border-b transition-[background-color,border-color] duration-200"
    :class="scrolled || open ? 'border-line bg-paper/90 backdrop-blur-md' : 'border-transparent bg-paper'"
  >
    <nav class="mx-auto flex h-full max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8" aria-label="Principal">
      <a href="/" class="wordmark" @click.prevent="navigate('inicio')">
        TIKA<span class="wordmark-sub">Digital</span>
      </a>

      <ul class="hidden items-center gap-1 md:flex">
        <li v-for="s in sections" :key="s.id">
          <a
            :href="`/#${s.id}`"
            class="nav-link"
            :aria-current="current === s.id ? 'location' : undefined"
            @click.prevent="navigate(s.id)"
          >
            {{ s.label }}
          </a>
        </li>
      </ul>

      <div class="flex items-center gap-2">
        <a
          :href="site.whatsapp"
          target="_blank"
          rel="noopener noreferrer"
          class="btn btn-primary hidden !min-h-10 !px-4 text-sm md:inline-flex"
        >
          Escríbenos
        </a>

        <button
          ref="toggleBtn"
          type="button"
          class="-mr-2 inline-flex h-11 w-11 items-center justify-center rounded-md text-ink md:hidden"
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
      class="fixed inset-x-0 bottom-0 top-16 z-40 flex flex-col overflow-y-auto bg-paper px-4 pb-8 sm:px-6 md:hidden"
    >
      <ul class="mt-2">
        <li v-for="s in sections" :key="s.id" class="border-b border-line">
          <a
            :href="`/#${s.id}`"
            class="type-heading block py-5 text-3xl"
            :class="current === s.id ? 'text-accent' : 'text-ink'"
            :aria-current="current === s.id ? 'location' : undefined"
            @click.prevent="navigate(s.id)"
          >
            {{ s.label }}
          </a>
        </li>
      </ul>

      <div class="mt-auto pt-10">
        <a :href="site.whatsapp" target="_blank" rel="noopener noreferrer" class="btn btn-primary w-full">
          Escríbenos por WhatsApp
        </a>
        <a :href="`mailto:${site.email}`" class="mt-4 block text-center text-muted">{{ site.email }}</a>
      </div>
    </div>
  </Transition>
</template>

<style scoped>
.site-nav {
  view-transition-name: site-nav;
}

.wordmark {
  display: inline-flex;
  align-items: baseline;
  gap: 0.4rem;
  font-stretch: 125%;
  font-weight: 760;
  font-size: 1.25rem;
  letter-spacing: 0.01em;
  color: var(--color-ink);
}

.wordmark-sub {
  font-stretch: 100%;
  font-weight: 400;
  font-size: 0.9375rem;
  letter-spacing: 0;
  color: var(--color-muted);
}

.nav-link {
  position: relative;
  display: block;
  padding: 0.5rem 0.875rem;
  font-size: 0.9375rem;
  font-stretch: 104%;
  font-weight: 520;
  color: var(--color-muted);
  transition: color 160ms ease;
}

.nav-link:hover {
  color: var(--color-ink);
}

.nav-link::after {
  content: "";
  position: absolute;
  left: 0.875rem;
  right: 0.875rem;
  bottom: 0.125rem;
  height: 2px;
  border-radius: 2px;
  background: var(--color-accent);
  transform: scaleX(0);
  transition: transform 240ms var(--ease-out-quint);
}

.nav-link[aria-current="location"] {
  color: var(--color-ink);
}

.nav-link[aria-current="location"]::after {
  transform: scaleX(1);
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
