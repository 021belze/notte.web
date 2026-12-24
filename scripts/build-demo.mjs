// Build untuk repo demo publik di GitHub Pages: node scripts/build-demo.mjs [nama-repo]
import { execSync } from 'node:child_process'

const repo = process.argv[2] || 'notte-demo'
execSync('npx nuxt generate --preset github_pages', {
  stdio: 'inherit',
  env: { ...process.env, VITE_DEMO: '1', NUXT_APP_BASE_URL: `/${repo}/` },
})
