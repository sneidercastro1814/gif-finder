import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { VitePWA } from 'vite-plugin-pwa'

// https://vite.dev/config/
export default defineConfig({
    plugins: [
        react(),

        VitePWA({
            registerType: 'autoUpdate',

            includeAssets: ['favicon.svg', 'apple-touch-icon-180x180.png'],

            manifest: {
                name: 'GifFinder',
                short_name: 'GifFinder',
                description: 'Encuentra el GIF perfecto para cada conversación',
                lang: 'es',
                start_url: '/',
                scope: '/',
                display: 'standalone',
                orientation: 'portrait',
                theme_color: '#111b21',
                background_color: '#0b141a',
                icons: [
                    { src: 'pwa-192x192.png', sizes: '192x192', type: 'image/png' },
                    { src: 'pwa-512x512.png', sizes: '512x512', type: 'image/png' },
                    { src: 'maskable-icon-512x512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
                ],
            },

            workbox: {
                runtimeCaching: [
                    {
                        urlPattern: /^https:\/\/media\d*\.giphy\.com\/.*/i,
                        handler: 'CacheFirst',
                        options: {
                            cacheName: 'giphy-media',
                            expiration: { maxEntries: 150, maxAgeSeconds: 60 * 60 * 24 * 7 },
                            cacheableResponse: { statuses: [0, 200] },
                        },
                    },
                    {
                        urlPattern: /^https:\/\/api\.giphy\.com\/.*/i,
                        handler: 'NetworkFirst',
                        options: {
                            cacheName: 'giphy-api',
                            networkTimeoutSeconds: 5,
                            expiration: { maxEntries: 30, maxAgeSeconds: 60 * 60 * 24 },
                            cacheableResponse: { statuses: [0, 200] },
                        },
                    },
                    {
                        urlPattern: /^https:\/\/fonts\.(googleapis|gstatic)\.com\/.*/i,
                        handler: 'CacheFirst',
                        options: {
                            cacheName: 'google-fonts',
                            expiration: { maxEntries: 10, maxAgeSeconds: 60 * 60 * 24 * 365 },
                            cacheableResponse: { statuses: [0, 200] },
                        },
                    },
                ],
            },
        }),
    ],
})