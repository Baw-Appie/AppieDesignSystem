const path = require('path')
const { defineConfig } = require('vite')
// import vue from '@vitejs/plugin-vue'
import { createVuePlugin } from 'vite-plugin-vue2'

module.exports = defineConfig({
  plugins: [createVuePlugin()],
  optimizeDeps: {
    exclude: ['vue-demi']
  },
  build: {
    lib: {
      entry: path.resolve(__dirname, 'src/main.module.js'),
      name: 'appiedesignsystem',
      fileName: (format) => `designsystem.${format}.min.js`
    },
    rollupOptions: {
      external: ['vue'],
      output: {
        // globals: {
        //   vue: 'Vue'
        // },
        assetFileNames: (assetInfo) => {
          if (assetInfo.name == 'style.css') return 'designsystem.css';
          return assetInfo.name;
        },
      }
    }
  }
})