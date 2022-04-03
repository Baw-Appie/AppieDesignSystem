const path = require('path')
const { defineConfig } = require('vite')
import { createVuePlugin as vue2 } from 'vite-plugin-vue2'
import legacyPlugin from 'vite-plugin-legacy'

module.exports = defineConfig({
  plugins: [
    vue2(),
    legacyPlugin({
      targets: [
        '> 0.5%',
        'last 2 versions',
        'Firefox ESR',
        'not dead',
        'IE 11',
      ],
    })
  ],
  optimizeDeps: {
    exclude: ['vue-demi']
  },
  build: {
    emptyOutDir: false,
    lib: {
      entry: path.resolve(__dirname, 'src/main.module.js'),
      name: 'appiedesignsystem',
      fileName: (format) => {
        if(format == 'es') return `designsystem.es.mjs`
        else return `designsystem.${format}.min.js`
      }
    },
    rollupOptions: {
      external: ['vue', 'vue-demi'],
      output: {
        assetFileNames: (assetInfo) => {
          if (assetInfo.name == 'style.css') return 'designsystem.css';
          return assetInfo.name;
        },
      }
    }
  }
})

