<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { RouterLink } from 'vue-router'
import { AppWindow, Lock, Pause, Play } from 'lucide-vue-next'
import { displayHost, projects } from '../data/projects'
import { markTransitionSource, mediaTransitionName, transitionSource } from '../composables/projectTransition'
import { useReducedMotion } from '../composables/useReducedMotion'

/*
  El momento principal de la página: una ventana de navegador que recorre los
  proyectos reales. Avanza sola, se detiene al pasar el cursor, al enfocar,
  fuera de pantalla o con la pestaña oculta, y no se mueve con "reducir movimiento".
*/

const startIndex = () => {
  const source = transitionSource()
  const i = source?.origin === 'reel' ? projects.findIndex((p) => p.slug === source.slug) : -1
  return i >= 0 ? i : 0
}

const index = ref(startIndex())
const hovering = ref(false)
const focused = ref(false)
const userPaused = ref(false)
const offscreen = ref(false)
const tabHidden = ref(false)
const reduced = useReducedMotion()

const root = ref<HTMLElement | null>(null)
const active = computed(() => projects[index.value])
const autoplay = computed(() => !reduced.value && !userPaused.value)
const running = computed(() => autoplay.value && !hovering.value && !focused.value && !offscreen.value && !tabHidden.value)

const urlLabel = computed(() => displayHost(active.value) ?? active.value.title)

function next() {
  index.value = (index.value + 1) % projects.length
}

// Solo el foco de teclado pausa; un clic en los segmentos no debe detener el avance
function onFocusIn(e: FocusEvent) {
  focused.value = (e.target as HTMLElement).matches(':focus-visible')
}

function select(i: number) {
  index.value = i
}

let observer: IntersectionObserver | null = null
const onVisibility = () => (tabHidden.value = document.hidden)

onMounted(() => {
  observer = new IntersectionObserver(([entry]) => (offscreen.value = !entry.isIntersecting), { threshold: 0.2 })
  if (root.value) observer.observe(root.value)
  document.addEventListener('visibilitychange', onVisibility)
})

onBeforeUnmount(() => {
  observer?.disconnect()
  document.removeEventListener('visibilitychange', onVisibility)
})
</script>

<template>
  <div
    ref="root"
    role="region"
    aria-roledescription="carrusel"
    aria-label="Proyectos recientes"
    @mouseenter="hovering = true"
    @mouseleave="hovering = false"
    @focusin="onFocusIn"
    @focusout="focused = false"
  >
    <RouterLink v-slot="{ href, navigate }" :to="{ name: 'project', params: { slug: active.slug } }" custom>
      <a
        :href="href"
        class="reel-frame group block"
        :aria-label="`Ver el proyecto ${active.title}`"
        @click="markTransitionSource(active.slug, 'reel'); navigate($event)"
      >
        <div class="reel-bar flex h-10 items-center gap-3 px-3.5">
          <span class="flex shrink-0 gap-1.5" aria-hidden="true">
            <span class="reel-dot"></span><span class="reel-dot"></span><span class="reel-dot"></span>
          </span>
          <span class="mx-auto flex h-6 min-w-0 flex-1 items-center justify-center gap-2 rounded-md bg-bg px-3 text-[0.8125rem] text-subtle sm:max-w-xs">
            <Lock v-if="active.external" :size="12" aria-hidden="true" class="shrink-0" />
            <AppWindow v-else :size="12" aria-hidden="true" class="shrink-0" />
            <Transition name="url" mode="out-in">
              <span :key="urlLabel" class="truncate">{{ urlLabel }}</span>
            </Transition>
          </span>
        </div>

        <div class="relative aspect-video overflow-hidden bg-surface">
          <img
            v-for="(p, i) in projects"
            :key="p.slug"
            :src="p.thumb"
            :srcset="`${p.thumb} 960w, ${p.hero} 1920w`"
            sizes="(min-width: 1152px) 520px, 100vw"
            :alt="i === index ? `Captura de ${p.title}` : ''"
            :aria-hidden="i !== index"
            width="1920"
            height="1080"
            :loading="i === 0 ? 'eager' : 'lazy'"
            :fetchpriority="i === 0 ? 'high' : 'auto'"
            decoding="async"
            class="reel-slide absolute inset-0 h-full w-full object-cover object-top"
            :class="{ 'is-active': i === index }"
            :style="{ viewTransitionName: i === index ? mediaTransitionName(p.slug, 'reel') : undefined }"
          />
        </div>
      </a>
    </RouterLink>

    <div class="mt-4 flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
      <p class="min-w-0" :aria-live="running ? 'off' : 'polite'" aria-atomic="true">
        <span class="type-title text-[1.0625rem]">{{ active.title }}</span>
        <span class="ml-2.5 text-[0.9375rem] text-subtle">{{ active.tipo }}</span>
      </p>

      <div class="flex items-center gap-1">
        <button
          v-for="(p, i) in projects"
          :key="p.slug"
          type="button"
          class="reel-seg"
          :aria-label="`Mostrar ${p.title}`"
          :aria-current="i === index ? 'true' : undefined"
          @click="select(i)"
        >
          <span class="reel-track">
            <span
              v-if="i === index && autoplay"
              :key="index"
              class="reel-fill is-timed"
              :style="{ animationPlayState: running ? 'running' : 'paused' }"
              @animationend="next"
            ></span>
            <span v-else-if="i === index" class="reel-fill"></span>
          </span>
        </button>

        <button
          v-if="!reduced"
          type="button"
          class="ml-2 inline-flex h-8 w-8 items-center justify-center rounded-md text-subtle transition-colors hover:bg-tag hover:text-ink"
          :aria-label="userPaused ? 'Reanudar carrusel' : 'Pausar carrusel'"
          @click="userPaused = !userPaused"
        >
          <Play v-if="userPaused" :size="14" aria-hidden="true" />
          <Pause v-else :size="14" aria-hidden="true" />
        </button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.reel-frame {
  overflow: hidden;
  border: 1px solid var(--card-border);
  border-radius: 14px;
  background: var(--card);
  box-shadow: var(--shadow-lg);
  transition: box-shadow 220ms ease, transform 220ms var(--ease-out-quint);
}

.reel-frame:hover {
  transform: translateY(-2px);
}

.reel-bar {
  border-bottom: 1px solid var(--line);
  background: var(--surface);
}

.reel-dot {
  width: 0.625rem;
  height: 0.625rem;
  border-radius: 999px;
  background: var(--line-strong);
}

.reel-slide {
  opacity: 0;
  transition: opacity 700ms ease;
}

.reel-slide.is-active {
  opacity: 1;
}

.reel-seg {
  display: inline-flex;
  align-items: center;
  height: 2rem;
  padding: 0 2px;
}

.reel-track {
  position: relative;
  display: block;
  width: 1.5rem;
  height: 3px;
  overflow: hidden;
  border-radius: 3px;
  background: var(--line);
}

.reel-seg:hover .reel-track {
  background: var(--line-strong);
}

.reel-fill {
  position: absolute;
  inset: 0;
  background: var(--accent);
}

.reel-fill.is-timed {
  transform-origin: left;
  animation: reel-progress var(--reel-duration) linear forwards;
}

@keyframes reel-progress {
  from {
    transform: scaleX(0);
  }
  to {
    transform: scaleX(1);
  }
}

.url-enter-active,
.url-leave-active {
  transition: opacity 160ms ease;
}

.url-enter-from,
.url-leave-to {
  opacity: 0;
}
</style>
