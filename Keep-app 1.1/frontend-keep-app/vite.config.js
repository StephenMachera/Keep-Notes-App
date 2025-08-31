import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server:{
    proxy:{
      '/post/note':{
        target:'http://localhost:3000',
        changeOrigin:true
      },
      '/get/Notes':{
        target:'http://localhost:3000',
        changeOrigin:true
      },
      '/api/login':{
        target:'http://localhost:3000',
        changeOrigin:true
      },
      '/api/register':{
        target:'http://localhost:3000',
        changeOrigin:true
      }
    }
  }
})
