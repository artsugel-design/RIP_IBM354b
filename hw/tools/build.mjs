import {build} from 'esbuild';
await build({entryPoints:['src/main.mjs'],bundle:true,format:'iife',loader:{'.glb':'binary'},outfile:'app.js'});
