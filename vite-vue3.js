const path = require('path')
const { defineConfig } = require('vite')
import vue3 from '@vitejs/plugin-vue'

module.exports = defineConfig({
  plugins: [vue3()],
  resolve: {
    alias: {
      "vue": "vue3"
    }
  },
  optimizeDeps: {
    exclude: ['vue-demi']
  },
  build: {
    emptyOutDir: false,
    lib: {
      entry: path.resolve(__dirname, 'src/main.module.js'),
      name: 'appiedesignsystem',
      fileName: (format) => {
        if(format == 'es') return `designsystem3.es.mjs`
        else return `designsystem3.${format}.min.js`
      }
    },
    rollupOptions: {
      external: ['vue', 'vue-demi'],
      output: {
        assetFileNames: (assetInfo) => {
          if (assetInfo.name == 'style.css') return 'designsystem3.css';
          return assetInfo.name;
        },
      }
    }
  }
})

