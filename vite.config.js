import path from 'path'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { libInjectCss } from "vite-plugin-lib-inject-css"

export default defineConfig({
  plugins: [vue(), libInjectCss()],
  build: {
    emptyOutDir: false,
    lib: {
      entry: path.resolve(__dirname, 'src/main.module.js'),
      name: 'appiedesignsystem',
      formats: ['es'],
      fileName: (format) => {
        if(format == 'es') return `designsystem3.es.mjs`
        else return `designsystem3.${format}.min.js`
      }
    },
    rollupOptions: {
      external: ['vue'],
      output: {
        globals: {
          vue: 'vue'
        }
      }
    }
  }
})

