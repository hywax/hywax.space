export const SITE_URL = 'https://hywax.space'

export function withTrailingSlash(path: string) {
  return `${path.replace(/\/+$/, '')}/`
}

export function withoutTrailingSlash(path: string) {
  return path.replace(/\/+$/, '') || '/'
}
