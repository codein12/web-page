export function createRouter(routes, onRoute) {
  function matchRoute(pathname) {
    const route = routes.find(r => r.path === pathname)
    return route ? route : routes.find(r => r.path === '/')
  }

  function handleHashChange() {
    const hash = window.location.hash || '#/'
    const pathname = hash.replace('#', '')
    const route = matchRoute(pathname)
    onRoute(route.component)
    updateActiveLink(pathname)
  }

  function updateActiveLink(pathname) {
    const links = document.querySelectorAll('[data-link]')
    links.forEach(link => {
      const href = link.getAttribute('href')
      const isActive = href === `#${pathname}`
      link.classList.toggle('active', Boolean(isActive))
    })
  }

  function start() {
    window.addEventListener('hashchange', handleHashChange)
    handleHashChange()
  }

  function navigateTo(path) {
    window.location.hash = path
  }

  return { start, navigateTo }
}

export const navigateTo = (path) => {
  window.location.hash = path
}



