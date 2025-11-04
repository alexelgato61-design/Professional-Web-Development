import { MetadataRoute } from 'next'
import { seoConfig } from '../lib/seo'

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = seoConfig.siteUrl

  const routes = [
    '',
    '/services',
    '/portfolio',
    '/about',
    '/contact',
    '/privacy-policy',
    '/terms-of-service',
    '/cookie-policy',
    '/faq',
    '/our-technologies',
    '/consultation',
    '/solutions/business-apps',
    '/services/mobile-app-development'
  ]

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: route === '' ? 'daily' : 
                     route.includes('/services') || route.includes('/solutions') ? 'weekly' :
                     route.includes('/portfolio') ? 'weekly' :
                     route.includes('/about') || route.includes('/contact') ? 'monthly' :
                     'yearly',
    priority: route === '' ? 1 : 
              route.includes('/services') || route.includes('/solutions') ? 0.9 :
              route.includes('/portfolio') || route.includes('/contact') ? 0.8 :
              route.includes('/about') ? 0.7 :
              0.5,
  }))
}