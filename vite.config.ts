import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// LeetCode stats come from the leetcode-sync API. In dev, run it locally
// (`npm run start:dev` in leetcode-sync) or point LEETCODE_API_URL at the deployed one.
const leetcodeApi = process.env.LEETCODE_API_URL ?? 'http://localhost:3000'

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/api/leetcode': {
        target: leetcodeApi,
        changeOrigin: true,
        rewrite: () => '/api/v1/stats',
      },
    },
  },
})
