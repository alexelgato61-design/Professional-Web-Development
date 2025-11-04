import { MetadataRoute } from 'next'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Paguinas Web - Professional Web Development Services',
    short_name: 'Paguinas Web',
    description: 'Expert web development services, custom software solutions, and digital transformation. 200+ successful projects worldwide.',
    start_url: '/',
    display: 'standalone',
    background_color: '#0f0b1f',
    theme_color: '#ff1b6b',
    categories: [
      'business',
      'productivity',
      'utilities'
    ],
    icons: [
      {
        src: '/icon-192x192.png',
        sizes: '192x192',
        type: 'image/png',
        purpose: 'maskable'
      },
      {
        src: '/icon-512x512.png',
        sizes: '512x512',
        type: 'image/png',
        purpose: 'maskable'
      },
      {
        src: '/apple-touch-icon.png',
        sizes: '180x180',
        type: 'image/png'
      }
    ],
    orientation: 'portrait-primary',
    lang: 'en-US'
  }
}
