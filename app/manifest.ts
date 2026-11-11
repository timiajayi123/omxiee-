import type { MetadataRoute } from 'next'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'YOUR BRAND Admin',
    short_name: 'Store Admin',
    description: 'YOUR BRAND admin control center.',
    start_url: '/admin',
    scope: '/',
    display: 'standalone',
    background_color: '#000000',
    theme_color: '#000000',
    icons: [
      {
        src: '/placeholder.svg',
        sizes: '512x512',
        type: 'image/svg+xml',
      },
    ],
  }
}
