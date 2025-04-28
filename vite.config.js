import { fileURLToPath, URL } from 'node:url'
import { loadEnv } from 'vite'

import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
  // 明确加载指定模式的环境变量
  const env = loadEnv(mode, process.cwd(), '')
  console.log('当前模式:', mode)
  console.log('BASE_PATH:', env.BASE_PATH)
  return {
    plugins: [
      vue(),
    ],
    base: env.BASE_PATH || '',
    server: {
      host: true,
    },
    resolve: {
      alias: {
        '@': fileURLToPath(new URL('./src', import.meta.url))
      }
    }
  }
})
