export const ARROW_PATH =
  'M2 0h5v5h-1v-3h-1v1h-1v1h-1v1h-1v1h-1v1h-1v-1h1v-1h1v-1h1v-1h1v-1h1v-1h-3z'

export const externalLinkProps = (rel = '') => ({
  target: '_blank',
  rel: ['noopener', rel].filter(Boolean).join(' '),
})
