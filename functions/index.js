// Return the right HTML (including share previews) before the app loads.
export function onRequest({ request, env, next }) {
  const url = new URL(request.url)
  const browserHost = url.hostname === 'browser.nflab.org'
  const legacyLink = url.pathname === '/' && url.searchParams.get('p') === 'browser'
  if ((!browserHost && !legacyLink) || !['GET', 'HEAD'].includes(request.method)) {
    return next()
  }

  const english = /^\/en\/?$/.test(url.pathname) || url.searchParams.get('lang') === 'en'
  url.pathname = english ? '/browser/en/' : '/browser/'
  url.search = ''
  return env.ASSETS.fetch(new Request(url, request))
}
