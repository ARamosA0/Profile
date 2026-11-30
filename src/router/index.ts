import { nextTick } from 'vue'
import { createRouter, createWebHistory } from 'vue-router'
import Home from '../components/Home.vue'
import ProjectDetail from '../components/ProjectDetail.vue'
import { canViewTransition, prefersReducedMotion } from '../composables/motion'
import { NAV_OFFSET } from '../data/site'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', name: 'home', component: Home },
    { path: '/project/:slug', name: 'project', component: ProjectDetail, props: true },
    { path: '/:pathMatch(.*)*', redirect: '/' },
  ],
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) return savedPosition

    const firstLoad = from.matched.length === 0
    const samePage = to.path === from.path

    if (to.hash) {
      const smooth = samePage && !firstLoad && !prefersReducedMotion()
      return { el: to.hash, top: NAV_OFFSET, behavior: smooth ? 'smooth' : 'auto' }
    }

    if (!samePage) return { top: 0 }
  },
})

/*
  Transición entre páginas con la View Transitions API (Chrome, Edge, Safari 18+,
  Firefox 144+). La navegación espera a que el navegador capture la página actual
  y el DOM nuevo se entrega en cuanto Vue lo pinta. Sin soporte, o con
  "reducir movimiento", la navegación es instantánea.
*/
let finishDomUpdate: (() => void) | null = null

router.beforeResolve((to, from) => {
  if (from.matched.length === 0 || to.path === from.path || !canViewTransition()) return

  return new Promise<void>((resolveNavigation) => {
    document.startViewTransition(
      () =>
        new Promise<void>((resolveDom) => {
          finishDomUpdate = resolveDom
          resolveNavigation()
        }),
    )
  })
})

router.afterEach(() => {
  if (!finishDomUpdate) return
  const done = finishDomUpdate
  finishDomUpdate = null
  nextTick(done)
})

export default router
