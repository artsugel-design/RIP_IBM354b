import http from 'node:http';
import {readFile} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
import path from 'node:path';
const root=path.resolve(fileURLToPath(new URL('../',import.meta.url)));
const port=Number(process.env.PORT ?? 8080);
const types={'.html':'text/html; charset=utf-8','.js':'text/javascript','.mjs':'text/javascript','.css':'text/css','.png':'image/png','.jpg':'image/jpeg','.woff2':'font/woff2'};
http.createServer(async(req,res)=>{
 try{
  const pathname=decodeURIComponent(new URL(req.url,'http://localhost').pathname);
  const resource=pathname==='/' ? '/index.html' : pathname;
  if (!/^\/(?:index\.html$|(?:src|assets|vendor)\/)/.test(resource)) throw new Error('path');
  const file=path.resolve(root,'.'+resource);
  if (!file.startsWith(root+path.sep)) throw new Error('path');
  if (resource.includes('/.')) throw new Error('path');
  const data=await readFile(file);res.writeHead(200,{'Content-Type':types[path.extname(file)]||'application/octet-stream'});res.end(data);
 }catch{res.writeHead(404);res.end('Not found');}
}).listen(port,'127.0.0.1',()=>console.log('http://127.0.0.1:'+port));
