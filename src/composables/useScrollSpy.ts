import { onBeforeUnmount, onMounted, ref } from 'vue'
import type { SectionId } from '../data/site'

/** Sección visible en la home; el menú la marca como activa. */
export const activeSection = ref<SectionId | ''>('')

export function useScrollSpy(ids: SectionId[]) {
  let frame = 0

  const update = () => {
    frame = 0
    const probe = window.innerHeight * 0.4
    let current: SectionId | '' = ''

    for (const id of ids) {
      const el = document.getElementById(id)
      if (el && el.getBoundingClientRect().top <= probe) current = id
    }

    const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2
    if (atBottom) current = ids[ids.length - 1]

    activeSection.value = current
  }

  const onScroll = () => {
    if (!frame) frame = requestAnimationFrame(update)
  }

  onMounted(() => {
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })
  })

  onBeforeUnmount(() => {
    cancelAnimationFrame(frame)
    window.removeEventListener('scroll', onScroll)
    window.removeEventListener('resize', onScroll)
    activeSection.value = ''
  })
}
