import { useRoute, useRouter } from 'vue-router'
import { prefersReducedMotion } from './motion'
import { NAV_OFFSET, type SectionId } from '../data/site'

/**
 * Lleva a una sección de la home desde cualquier página.
 * En la home desplaza con suavidad y reemplaza el hash (sin llenar el historial);
 * desde otra página navega a la home y aterriza directo en la sección.
 */
export function useSectionNav() {
  const router = useRouter()
  const route = useRoute()

  const scrollTo = (top: number) =>
    window.scrollTo({ top, behavior: prefersReducedMotion() ? 'auto' : 'smooth' })

  return function goTo(id: SectionId) {
    const onHome = route.name === 'home'

    if (id === 'inicio') {
      if (onHome) {
        if (route.hash) router.replace({ hash: '' })
        scrollTo(0)
      } else {
        router.push({ name: 'home' })
      }
      return
    }

    const hash = `#${id}`
    if (!onHome) {
      router.push({ name: 'home', hash })
      return
    }

    if (route.hash === hash) {
      const el = document.getElementById(id)
      if (el) scrollTo(el.getBoundingClientRect().top + window.scrollY - NAV_OFFSET)
      return
    }

    router.replace({ hash })
  }
}
