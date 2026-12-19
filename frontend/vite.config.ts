import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { resolve } from 'node:path';
export default defineConfig({base:'./', plugins:[react()], publicDir:false, define:{'process.env.NODE_ENV':JSON.stringify('production')}, build:{minify:'esbuild',outDir:'../frontend-dist',emptyOutDir:true,lib:{entry:resolve(process.cwd(),'src/main.tsx'),formats:['es'],fileName:()=> 'portfolio.js',cssFileName:'portfolio'}}});
