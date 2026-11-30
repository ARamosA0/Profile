import { onBeforeUnmount, onMounted, ref } from 'vue'

/** Preferencia "reducir movimiento" reactiva a cambios del sistema. */
export function useReducedMotion() {
  const query = window.matchMedia('(prefers-reduced-motion: reduce)')
  const reduced = ref(query.matches)
  const onChange = (e: MediaQueryListEvent) => (reduced.value = e.matches)

  onMounted(() => query.addEventListener('change', onChange))
  onBeforeUnmount(() => query.removeEventListener('change', onChange))

  return reduced
}
