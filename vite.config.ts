import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// The 3D hero (three + R3F + drei) is split out by the dynamic import in Hero.tsx.
// host: true listens on all network interfaces (0.0.0.0), so other devices/servers on the
// network can open the site; allowedHosts: true accepts any Host header (domains, tunnels, proxies).
const network = { host: true, allowedHosts: true as const }

export default defineConfig({
  plugins: [react()],
  server: network,
  preview: network,
  build: { chunkSizeWarningLimit: 1200 },
})
