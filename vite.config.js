import { viteSingleFile } from 'vite-plugin-singlefile'
export default { assetsInclude: ['**/*.glb'], plugins: [viteSingleFile()], build: { target: 'esnext', assetsInlineLimit: 1e9, chunkSizeWarningLimit: 1e6, outDir: 'dist' } }
