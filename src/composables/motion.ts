export function prefersReducedMotion() {
  return typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

export function canViewTransition() {
  return typeof document !== 'undefined' && 'startViewTransition' in document && !prefersReducedMotion()
}
