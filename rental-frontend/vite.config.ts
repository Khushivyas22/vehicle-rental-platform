import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// Backend has no gateway or CORS, so the dev server forwards /api/<service> to each port.
const ports = { customer: 8080, vehicle: 8081, driver: 8082, booking: 8083, payment: 8084, trip: 8085, feedback: 8086 }

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    proxy: Object.fromEntries(
      Object.entries(ports).map(([name, port]) => [
        `/api/${name}`,
        { target: `http://localhost:${port}`, changeOrigin: true, rewrite: (path: string) => path.replace(/^\/api/, '') },
      ]),
    ),
  },
})
