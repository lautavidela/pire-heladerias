import {createServer} from 'node:http';
import {readFile} from 'node:fs/promises';
import {extname, resolve, sep} from 'node:path';

const raiz = resolve(process.argv[2] || '.');
const tipos = {'.html':'text/html','.css':'text/css','.js':'text/javascript','.jpg':'image/jpeg','.svg':'image/svg+xml','.webp':'image/webp','.woff2':'font/woff2','.ico':'image/x-icon'};
createServer(async (req, res) => {
  try {
    const ruta = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
    const archivo = resolve(raiz, '.' + (ruta === '/' ? '/index.html' : ruta));
    const tipo = tipos[extname(archivo)];
    if (!tipo || !archivo.startsWith(raiz + sep) || archivo.includes(sep + '.')) throw Error();
    const contenido = await readFile(archivo);
    res.writeHead(200, {'Content-Type':tipo,'Cache-Control':'no-store'}).end(contenido);
  } catch {
    res.writeHead(404).end();
  }
}).listen(Number(process.argv[3] || 8000), '127.0.0.1', () => console.log('Piré en http://127.0.0.1:' + (process.argv[3] || 8000)));
