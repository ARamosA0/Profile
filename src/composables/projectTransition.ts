import { ref } from 'vue'

/**
 * Recuerda desde dónde se abrió un proyecto para que solo ese elemento lleve el
 * nombre de View Transition: dos elementos con el mismo nombre en la página
 * cancelan la transición.
 *  - reel: el carrusel del inicio
 *  - grid: una tarjeta de la lista de proyectos
 *  - next: el enlace "Siguiente proyecto" del detalle
 */
export type TransitionOrigin = 'reel' | 'grid' | 'next'

export const MEDIA_TRANSITION = 'project-media'

const source = ref<{ slug: string; origin: TransitionOrigin } | null>(null)

export function markTransitionSource(slug: string, origin: TransitionOrigin) {
  source.value = { slug, origin }
}

export function transitionSource() {
  return source.value
}

/** Nombre de transición para la miniatura de `slug` mostrada en `place`. */
export function mediaTransitionName(slug: string, place: TransitionOrigin) {
  const s = source.value
  if (!s || s.slug !== slug) return undefined
  // Al volver a la home desde un proyecto abierto con "Siguiente", su tarjeta recibe la transición.
  const matches = place === 'grid' ? s.origin === 'grid' || s.origin === 'next' : s.origin === place
  return matches ? MEDIA_TRANSITION : undefined
}

/** La captura principal del detalle cede su nombre mientras "Siguiente" lleva a otro proyecto. */
export function detailTransitionName(slug: string) {
  const s = source.value
  return s?.origin === 'next' && s.slug !== slug ? undefined : MEDIA_TRANSITION
}
