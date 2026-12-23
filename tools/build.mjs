// Собираем локальную версию без import-запросов при открытии по file://.
import {readFileSync,writeFileSync} from 'node:fs';
const files=['subjects','components/subject-card','components/subject-carousel','pages/catalog','pages/subject','main'];
const modules=files.map(file=>readFileSync(new URL('../src/'+file+'.mjs',import.meta.url),'utf8')
 .replace(/^import .*?;\s*$/gm,'').replace(/^export /gm,''));
writeFileSync(new URL('../app.js',import.meta.url),"'use strict';\n(()=>{\n"+modules.join('\n')+'\n})();\n');
