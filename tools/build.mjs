import { build } from 'esbuild';
import { cp, mkdir, readFile, readdir, copyFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const frontend = fileURLToPath(new URL('../', import.meta.url));
const destination = path.resolve(process.argv[2] || path.join(frontend, 'dist'));
if (path.resolve(frontend) === destination) throw new Error('Папка сборки не должна совпадать с исходниками.');
const [bootstrapCss, subjectCss] = await Promise.all([
  readFile(path.join(frontend, 'vendor/bootstrap.min.css'), 'utf8'),
  readFile(path.join(frontend, 'assets/style.css'), 'utf8')
]);
const stylesheet = bootstrapCss.replace(/\/\*# sourceMappingURL=[^*]*\*\//g, '') + '\n' +
  subjectCss.replace(/url\((Sector-(?:Regular|Bold)\.woff2|university\.jpg)\)/g, 'url(/assets/$1)');
await mkdir(path.join(destination, 'assets'), { recursive: true });
await build({
  absWorkingDir: frontend,
  entryPoints: ['src/main.mjs'],
  bundle: true,
  minify: true,
  sourcemap: false,
  format: 'iife',
  target: ['es2020'],
  legalComments: 'inline',
  outfile: path.join(destination, 'bundle.js'),
  banner: { js: '/* ЛР № 6: каталог дисциплин МГТУ. */' },
  plugins: [{
    name: 'bundle-subject-styles',
    setup(builder) {
      builder.onResolve({ filter: /^subject-styles$/ }, () => ({ path: 'styles', namespace: 'subject-styles' }));
      builder.onLoad({ filter: /.*/, namespace: 'subject-styles' }, () => ({
        contents: 'const style=document.createElement("style");style.textContent=' +
          JSON.stringify(stylesheet) + ';document.head.append(style);',
        loader: 'js'
      }));
    }
  }]
});
await copyFile(path.join(frontend, 'index.html'), path.join(destination, 'index.html'));
await copyFile(path.join(frontend, 'vendor/LICENSE'), path.join(destination, 'LICENSE-bootstrap.txt'));
for (const name of await readdir(path.join(frontend, 'assets'))) {
  if (/\.(png|jpg|woff2)$/.test(name)) await cp(path.join(frontend, 'assets', name), path.join(destination, 'assets', name));
}
console.log('Готовая сборка каталога: ' + destination);
