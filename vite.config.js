import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react' // O vue si usas Vue
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      manifest: {
        name: 'Diario Caza y Pesca', // El nombre real de tu app
        short_name: 'MiApp',            // El nombre que saldrá bajo el icono
        description: 'Mi primera PWA instalable',
        theme_color: '#ffffff',         // Color de la barra superior en Android
        icons: [
          {
            src: 'pwa-192x192.png',
            sizes: '192x192',
            type: 'image/png'
          },
          {
            src: 'pwa-512x512.png',
            sizes: '512x512',
            type: 'image/png'
          }
        ]
      }
    })
  ]
})