import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import fs from 'fs';

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
        https: {
            key: fs.readFileSync('../../backend/express_camunda/apache-certs/mirorim.ddns.net/privkey1.pem'),
            cert: fs.readFileSync('../../backend/express_camunda/apache-certs/mirorim.ddns.net/cert1.pem'),
        },
        port: 5004,  // Sesuaikan port jika diperlukan
    },
})
