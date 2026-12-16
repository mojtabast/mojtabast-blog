export const dynamic = 'force-static'

export default function manifest() {
  return {
    name: 'Mojtabast',
    short_name: 'mojtabast',
    start_url: '/',
    background_color: '#663399',
    theme_color: '#663399',
    display: 'minimal-ui',
    icons: [{ src: '/icon.png', type: 'image/png' }],
  }
}
