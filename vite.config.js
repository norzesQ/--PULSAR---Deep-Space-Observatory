import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

const [repositoryOwner, repositoryName] = (process.env.GITHUB_REPOSITORY ?? '').split('/')
const isUserSite = repositoryName?.toLowerCase() === `${repositoryOwner?.toLowerCase()}.github.io`

export default defineConfig({
  // Project Pages use /<repository>/; user and local sites use the domain root.
  base: repositoryName && !isUserSite ? `/${repositoryName}/` : '/',
  plugins: [react(), tailwindcss()],
})
