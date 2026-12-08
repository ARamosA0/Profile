<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import { ChevronDown, Menu, Moon, Sun, X } from 'lucide-vue-next'
import { sections, site, type SectionId } from '../data/site'
import { projects, projectTypes } from '../data/projects'
import { activeSection } from '../composables/useScrollSpy'
import { useSectionNav } from '../composables/useSectionNav'
import { markTransitionSource } from '../composables/projectTransition'
import { theme, toggleTheme } from '../composables/useTheme'

const route = useRoute()
const goTo = useSectionNav()

const open = ref(false)
const scrolled = ref(false)
const toggleBtn = ref<HTMLButtonElement | null>(null)
const menuPanel = ref<HTMLElement | null>(null)

// Panel "Proyectos": acceso directo a cada proyecto desde cualquier página
const projOpen = ref(false)
const projWrap = ref<HTMLElement | null>(null)
const projBtn = ref<HTMLButtonElement | null>(null)

const groupLabel = { 'Sitio web': 'Sitios web', 'Aplicación web': 'Aplicaciones' } as const
const projectGroups = projectTypes.map((tipo) => ({
  tipo,
  label: groupLabel[tipo],
  items: projects.filter((p) => p.tipo === tipo),
}))

const current = computed(() => (route.name === 'project' ? 'proyectos' : activeSection.value))
const currentLabel = computed(() => sections.find((s) => s.id === current.value)?.label ?? '')
const currentSlug = computed(() => (route.name === 'project' ? String(route.params.slug) : ''))

// Arriba de la home el menú se apoya sobre la pared carbón del inicio
const onWall = computed(() => route.name === 'home' && !scrolled.value && !open.value && !projOpen.value)
const isDark = computed(() => theme.value === 'dark')

function navigate(id: SectionId) {
  open.value = false
  projOpen.value = false
  goTo(id)
}

function openProject(slug: string) {
  markTransitionSource(slug, 'link')
  open.value = false
  projOpen.value = false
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
  if (e.key !== 'Escape') return
  if (projOpen.value) {
    projOpen.value = false
    projBtn.value?.focus()
  } else if (open.value) {
    open.value = false
    toggleBtn.value?.focus()
  }
}

const onPointerDown = (e: PointerEvent) => {
  if (projOpen.value && !projWrap.value?.contains(e.target as Node)) projOpen.value = false
}

// Al salir del panel con Tab, se cierra
const onProjFocusOut = (e: FocusEvent) => {
  if (!projWrap.value?.contains(e.relatedTarget as Node | null)) projOpen.value = false
}

watch(open, async (isOpen) => {
  document.documentElement.style.overflow = isOpen ? 'hidden' : ''
  if (isOpen) {
    projOpen.value = false
    await nextTick()
    menuPanel.value?.querySelector<HTMLElement>('a')?.focus()
  }
})

watch(
  () => route.fullPath,
  () => {
    open.value = false
    projOpen.value = false
  },
)

onMounted(() => {
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('keydown', onKey)
  document.addEventListener('pointerdown', onPointerDown)
})

onBeforeUnmount(() => {
  cancelAnimationFrame(frame)
  window.removeEventListener('scroll', onScroll)
  window.removeEventListener('keydown', onKey)
  document.removeEventListener('pointerdown', onPointerDown)
  document.documentElement.style.overflow = ''
})
</script>

<template>
  <header
    class="site-nav fixed inset-x-0 top-0 z-50 h-16 border-b transition-[background-color,border-color,color] duration-200"
    :class="
      onWall
        ? 'is-wall on-wall border-transparent bg-transparent'
        : scrolled || open || projOpen
          ? 'border-line bg-paper/90 backdrop-blur-md'
          : 'border-transparent bg-paper'
    "
  >
    <nav class="mx-auto flex h-full max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8" aria-label="Principal">
      <div class="flex min-w-0 items-center">
        <a href="/" class="wordmark" @click.prevent="navigate('inicio')">
          TIKA<span class="wordmark-sub">Digital</span>
        </a>

        <!-- En móvil, la sección actual queda a la vista sin abrir el menú -->
        <Transition name="fade" mode="out-in">
          <span v-if="currentLabel && !onWall && !open" :key="currentLabel" class="crumb md:hidden" aria-hidden="true">
            {{ currentLabel }}
          </span>
        </Transition>
      </div>

      <ul class="hidden items-center gap-1 md:flex">
        <li v-for="s in sections" :key="s.id" class="relative">
          <div v-if="s.id === 'proyectos'" :ref="(el) => (projWrap = el as HTMLElement | null)" @focusout="onProjFocusOut">
            <button
              :ref="(el) => (projBtn = el as HTMLButtonElement | null)"
              type="button"
              class="nav-link"
              :data-current="current === s.id || undefined"
              :aria-expanded="projOpen"
              aria-controls="panel-proyectos"
              @click="projOpen = !projOpen"
            >
              {{ s.label }}
              <ChevronDown :size="15" aria-hidden="true" class="chevron" :class="{ 'is-open': projOpen }" />
            </button>

            <Transition name="drop">
              <div v-if="projOpen" id="panel-proyectos" class="proj-panel">
                <div class="grid grid-cols-2 gap-6 p-5">
                  <div v-for="g in projectGroups" :key="g.tipo">
                    <p class="px-2 text-sm text-muted">{{ g.label }}</p>
                    <ul class="mt-2 space-y-0.5">
                      <li v-for="p in g.items" :key="p.slug">
                        <RouterLink
                          :to="{ name: 'project', params: { slug: p.slug } }"
                          class="proj-item"
                          :aria-current="currentSlug === p.slug ? 'page' : undefined"
                          @click="openProject(p.slug)"
                        >
                          <img :src="p.thumb" alt="" width="64" height="36" loading="lazy" class="proj-thumb" />
                          <span class="min-w-0">
                            <span class="block font-medium leading-snug">{{ p.title }}</span>
                            <span class="block truncate text-[0.8125rem] leading-snug text-muted">
                              {{ p.technologies.slice(0, 3).join(', ') }}
                            </span>
                          </span>
                        </RouterLink>
                      </li>
                    </ul>
                  </div>
                </div>
                <div class="border-t border-line px-7 py-3.5">
                  <a href="/#proyectos" class="link-quiet text-sm font-medium" @click.prevent="navigate('proyectos')">
                    Ver todos los proyectos ({{ projects.length }})
                  </a>
                </div>
              </div>
            </Transition>
          </div>

          <a
            v-else
            :href="`/#${s.id}`"
            class="nav-link"
            :aria-current="current === s.id ? 'location' : undefined"
            @click.prevent="navigate(s.id)"
          >
            {{ s.label }}
          </a>
        </li>
      </ul>

      <div class="flex shrink-0 items-center gap-1">
        <button
          type="button"
          class="icon-btn nav-icon"
          :aria-label="isDark ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'"
          :title="isDark ? 'Modo claro' : 'Modo oscuro'"
          @click="toggleTheme"
        >
          <Sun v-if="isDark" :size="18" aria-hidden="true" />
          <Moon v-else :size="18" aria-hidden="true" />
        </button>

        <a
          :href="site.whatsapp"
          target="_blank"
          rel="noopener noreferrer"
          class="btn ml-2 hidden !min-h-9 !px-4 text-sm md:inline-flex"
          :class="onWall ? 'btn-wall' : 'btn-primary'"
        >
          Escríbenos
        </a>

        <button
          ref="toggleBtn"
          type="button"
          class="icon-btn nav-icon -mr-2 md:hidden"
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
            class="mobile-link type-heading flex items-center justify-between py-5 text-[2.25rem]"
            :aria-current="current === s.id ? 'location' : undefined"
            @click.prevent="navigate(s.id)"
          >
            {{ s.label }}
            <span v-if="current === s.id" class="text-sm font-normal text-muted" style="letter-spacing: 0">Estás aquí</span>
          </a>

          <!-- Los proyectos quedan a un toque, sin pasar por la lista -->
          <ul v-if="s.id === 'proyectos'" class="-mt-1 grid grid-cols-2 gap-x-4 pb-5" aria-label="Proyectos">
            <li v-for="p in projects" :key="p.slug">
              <RouterLink
                :to="{ name: 'project', params: { slug: p.slug } }"
                class="block py-1.5 text-muted"
                :class="{ '!text-ink font-medium': currentSlug === p.slug }"
                :aria-current="currentSlug === p.slug ? 'page' : undefined"
                @click="openProject(p.slug)"
              >
                {{ p.title }}
              </RouterLink>
            </li>
          </ul>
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
  --nav-fg: var(--ink);
  --nav-muted: var(--muted);
  --nav-hover: var(--stone);
  color: var(--nav-fg);
}

.site-nav.is-wall {
  --nav-fg: var(--wall-ink);
  --nav-muted: var(--wall-muted);
  --nav-hover: var(--wall-line);
}

.wordmark {
  display: inline-flex;
  align-items: baseline;
  gap: 0.4rem;
  font-weight: 720;
  font-variation-settings: "SHRP" 100;
  font-size: 1.3125rem;
  letter-spacing: -0.01em;
  color: var(--nav-fg);
}

.wordmark-sub {
  font-weight: 380;
  font-variation-settings: "SHRP" 0;
  font-size: 0.9375rem;
  letter-spacing: 0;
  color: var(--nav-muted);
}

.crumb {
  margin-left: 0.875rem;
  padding-left: 0.875rem;
  border-left: 1px solid var(--line-strong);
  font-size: 0.9375rem;
  line-height: 1.25rem;
  font-weight: 520;
  color: var(--nav-fg);
  white-space: nowrap;
}

.nav-link {
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 0.25rem;
  padding: 0.4375rem 0.875rem;
  border-radius: 999px;
  font-size: 0.9375rem;
  font-weight: 460;
  color: var(--nav-muted);
  transition: color 160ms ease, background-color 160ms ease;
}

.nav-link:hover {
  color: var(--nav-fg);
}

/* Sección actual: pastilla gris, como en los menús de producto */
.nav-link[aria-current="location"],
.nav-link[data-current],
.nav-link[aria-expanded="true"] {
  color: var(--nav-fg);
  background: var(--nav-hover);
}

.chevron {
  transition: transform 200ms var(--ease-out-quint);
}

.chevron.is-open {
  transform: rotate(180deg);
}

.nav-icon:hover {
  background: var(--nav-hover);
}

.proj-panel {
  position: absolute;
  top: calc(100% + 0.75rem);
  left: -0.5rem;
  width: 36rem;
  overflow: hidden;
  border: 1px solid var(--line);
  border-radius: 14px;
  background: var(--surface);
  color: var(--ink);
  box-shadow: 0 18px 40px -24px rgb(0 0 0 / 0.35);
}

.proj-item {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.5rem;
  border-radius: 8px;
  font-size: 0.9375rem;
  transition: background-color 140ms ease;
}

.proj-item:hover,
.proj-item[aria-current="page"] {
  background: var(--stone);
}

.proj-thumb {
  width: 4rem;
  height: 2.25rem;
  flex-shrink: 0;
  border: 1px solid var(--line);
  border-radius: 4px;
  object-fit: cover;
  object-position: top;
  background: var(--stone);
}

.mobile-link {
  color: var(--ink);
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

.drop-enter-active,
.drop-leave-active {
  transition: opacity 140ms ease, transform 180ms var(--ease-out-quint);
}

.drop-enter-from,
.drop-leave-to {
  opacity: 0;
  transform: translateY(-4px);
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 140ms ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
