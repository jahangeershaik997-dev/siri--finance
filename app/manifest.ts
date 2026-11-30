import { MetadataRoute } from 'next'

export default function manifest(): MetadataRoute.Manifest {
  return {
    id: '/',
    name: 'Siri Fintech Services',
    short_name: 'Siri Fintech',
    description:
      'Personal, Home, Mortgage, Business, Construction, Car, Education & Open Plot loans. Compare lenders and calculate EMI — Ameerpet, Hyderabad.',
    start_url: '/?source=pwa',
    scope: '/',
    display: 'standalone',
    orientation: 'portrait',
    background_color: '#FFFFFF',
    theme_color: '#0F2B46',
    lang: 'en-IN',
    dir: 'ltr',
    categories: ['finance', 'business'],
    icons: [
      { src: '/icons/icon-192.png', sizes: '192x192', type: 'image/png', purpose: 'any' },
      { src: '/icons/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any' },
      { src: '/icons/maskable-192.png', sizes: '192x192', type: 'image/png', purpose: 'maskable' },
      { src: '/icons/maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
    ],
    shortcuts: [
      { name: 'Compare Loans', url: '/loans', icons: [{ src: '/icons/icon-192.png', sizes: '192x192' }] },
      { name: 'EMI Calculator', url: '/emi-calculator', icons: [{ src: '/icons/icon-192.png', sizes: '192x192' }] },
      { name: 'Apply Now', url: '/apply', icons: [{ src: '/icons/icon-192.png', sizes: '192x192' }] },
    ],
  }
}
