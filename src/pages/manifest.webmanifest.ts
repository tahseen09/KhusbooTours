import { withBase } from '../lib/site';

export const GET = () => new Response(JSON.stringify({
  id: withBase(''),
  name: 'Khusboo Tours',
  short_name: 'Khusboo',
  description: 'Group tours and bus hire from Rourkela.',
  start_url: withBase(''),
  scope: withBase(''),
  display: 'standalone',
  background_color: '#0B0D12',
  theme_color: '#0B0D12',
  categories: ['travel'],
  icons: [
    { src: withBase('icon-192.png'), sizes: '192x192', type: 'image/png' },
    { src: withBase('icon-512.png'), sizes: '512x512', type: 'image/png' },
    { src: withBase('icon-maskable-512.png'), sizes: '512x512', type: 'image/png', purpose: 'maskable' },
  ],
}), { headers: { 'Content-Type': 'application/manifest+json' } });
