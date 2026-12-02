import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'

type FunctionModule = { default: (req: Request) => Promise<Response> }

// Serve the Netlify Functions locally during `npm run dev`, so the
// dashboard works without the Netlify CLI.
const localFunctions = (): Plugin => ({
  name: 'local-netlify-functions',
  configureServer(server) {
    const routes: Record<string, string> = {
      '/api/github-contributions': '/netlify/functions/github-contributions.mts',
    }
    server.middlewares.use(async (req, res, next) => {
      const file = routes[(req.url ?? '').split('?')[0] ?? '']
      if (!file) return next()
      try {
        // ssrLoadModule transpiles the TypeScript function on the fly.
        const mod = (await server.ssrLoadModule(file)) as FunctionModule
        const response = await mod.default(new Request(`http://localhost${req.url}`))
        res.statusCode = response.status
        response.headers.forEach((v, k) => res.setHeader(k, v))
        res.end(await response.text())
      } catch (err) {
        res.statusCode = 500
        res.end(JSON.stringify({ error: String(err) }))
      }
    })
  },
})

// LeetCode stats come from the leetcode-sync API. In dev, run it locally
// (`npm run start:dev` in leetcode-sync) or point LEETCODE_API_URL at the deployed one.
const leetcodeApi = process.env.LEETCODE_API_URL ?? 'http://localhost:3000'

export default defineConfig({
  plugins: [react(), localFunctions()],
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
