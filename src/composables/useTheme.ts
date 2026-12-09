import { ref } from 'vue'
import { canViewTransition } from './motion'

export type Theme = 'light' | 'dark'

const KEY = 'aldo-theme'
const media = window.matchMedia('(prefers-color-scheme: dark)')

/** Color de la barra del navegador en móviles, igual al fondo de cada modo */
const chromeColor: Record<Theme, string> = { light: '#ffffff', dark: '#0a0f1c' }

function storedTheme(): Theme | null {
  try {
    const value = localStorage.getItem(KEY)
    return value === 'light' || value === 'dark' ? value : null
  } catch {
    return null
  }
}

function apply(t: Theme) {
  document.documentElement.dataset.theme = t
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', chromeColor[t])
}

/**
 * Modo de color. Sigue al sistema hasta que la persona elige uno con el botón;
 * esa elección se recuerda en este navegador. El script de index.html aplica
 * el mismo valor antes del primer pintado para evitar el destello.
 */
export const theme = ref<Theme>(storedTheme() ?? (media.matches ? 'dark' : 'light'))
apply(theme.value)

media.addEventListener('change', (e) => {
  if (storedTheme()) return
  theme.value = e.matches ? 'dark' : 'light'
  apply(theme.value)
})

export function toggleTheme() {
  const next: Theme = theme.value === 'dark' ? 'light' : 'dark'
  theme.value = next
  try {
    localStorage.setItem(KEY, next)
  } catch {
    // Sin almacenamiento el cambio dura hasta recargar
  }

  if (canViewTransition()) document.startViewTransition(() => apply(next))
  else apply(next)
}
