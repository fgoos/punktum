import { merkeHerkunft } from './navigation'
import { leseRoute, type Route } from './route'

export const router = $state<{ route: Route }>({ route: leseRoute(location.hash) })

window.addEventListener('hashchange', () => {
  const vorher = router.route
  router.route = leseRoute(location.hash)
  merkeHerkunft(vorher, router.route)
  window.scrollTo(0, 0)
})
