import { mkdir, copyFile, readdir, readFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

process.chdir(fileURLToPath(new URL('..', import.meta.url)));
// Solo se publican las dos páginas y sus recursos. Los originales quedan en el repo.
const archivos = [
  'index.html','historia.html','css/pire.css','css/comanda.css',
  ...['negocio','sabores','tortas'].map(id => 'data/' + id + '.js'),
  ...['sitio','carta','tienda','pote','orden'].map(id => 'js/' + id + '.js'),
  ...['carrito.jpg','vitrina.webp','tortas.webp','cafeteria.webp'].map(f => 'assets/editorial/' + f),
  ...['chocolate','frutilla','pistacho','dulce-de-leche','textura-pedido'].map(f => 'assets/helado/' + f + '.webp')
];
for (const carpeta of ['campana','fonts','marca']) {
  const ruta = 'assets/' + carpeta;
  const recursos = (await readdir(ruta)).filter(f => /\.(webp|svg|ico|woff2|txt)$/.test(f));
  archivos.push(...recursos.map(f => ruta + '/' + f));
}
archivos.push('assets/campana/pire.jpg');
for (const archivo of archivos) {
  const salida = join('dist', archivo);
  await mkdir(dirname(salida), { recursive:true });
  await copyFile(archivo, salida);
}
for (const archivo of await readdir('dist', {recursive:true,withFileTypes:true})) {
  if (!archivo.isFile()) continue;
  const ruta = join(archivo.parentPath, archivo.name).replaceAll('\\','/');
  if (!archivos.includes(ruta.slice(5))) throw Error('Archivo ajeno al build en ' + ruta);
  if (/\.(js|html|css)$/.test(ruta) && /three\.module|WebGLRenderer|visor-helado|girar-helado|<canvas/i.test(await readFile(ruta, 'utf8'))) {
    throw Error('Recurso del visor antiguo en ' + ruta);
  }
}
console.log(archivos.length + ' archivos estáticos verificados en dist/');
