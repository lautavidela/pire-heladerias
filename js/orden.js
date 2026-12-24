import { tamanos } from '../data/negocio.js';
import '../data/sabores.js';
import '../data/tortas.js';

export const categorias = window.SABORES_CATEGORIAS;
export const normalizar = s => s.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().trim();
export const gustos = window.SABORES.map(gusto => {
  const { nombre, categoria, subgrupo } = gusto;
  const variante = [subgrupo && 'de ' + subgrupo, categoria === 'livianos' && 'light'].filter(Boolean).join(' ');
  const etiqueta = [nombre, variante].filter(Boolean).join(' ');
  const id = normalizar([categoria, subgrupo, nombre].filter(Boolean).join('-')).replace(/\s+/g, '-');
  return { ...gusto, id, etiqueta, variante };
});
export const porId = new Map(gustos.map(g => [g.id, g]));
export const tortas = window.TORTAS.map(t => ({...t, categoria:'productos'}));

export const nuevo = () => ({ tamano:null, ids:[], cantidad:1 });
export const vacio = () => ({ potes:[], borrador:nuevo(), edicion:null, nombre:'', notas:'' });
export const unidades = potes => potes.reduce((n,p) => n + p.cantidad, 0);
export const limite = pote => tamanos[pote.tamano]?.limite || 0;
export const etiqueta = id => porId.get(id).etiqueta;

function valido(p, borrador = false) {
  if (!p || !Array.isArray(p.ids) || !Number.isSafeInteger(p.cantidad) || p.cantidad < 1) return false;
  if (borrador && p.tamano === null) return !p.ids.length;
  return Object.hasOwn(tamanos, p.tamano) && (borrador || p.ids.length > 0)
    && p.ids.length <= limite(p) && new Set(p.ids).size === p.ids.length
    && p.ids.every(id => porId.has(id));
}

export const clave = 'pire.pedido.v1';
export function restaurar(serializado) {
  if (!serializado) return vacio();
  try {
    const guardado = JSON.parse(serializado);
    if (!Number.isFinite(guardado.fecha) || Date.now() - guardado.fecha > 86400000) return vacio();
    if (!Array.isArray(guardado.potes)) throw Error();
    const orden = vacio();
    orden.potes = guardado.potes.filter(p => valido(p));
    if (orden.potes.length !== guardado.potes.length) orden.aviso = 'Revisá el pedido. Hay potes con gustos que ya no están en la carta.';
    if (valido(guardado.borrador, true)) orden.borrador = guardado.borrador;
    else orden.aviso = 'La selección guardada ya no está disponible. Volvé a elegir tus gustos.';
    const edit = guardado.edicion;
    if (edit && valido(edit.anterior, true)) {
      const indice = orden.potes.indexOf(guardado.potes[edit.indice]);
      if (indice >= 0 && !orden.aviso) orden.edicion = {indice, anterior:edit.anterior};
      else orden.borrador = edit.anterior;
    }
    for (const key of ['nombre','notas']) {
      if (typeof guardado[key] === 'string') orden[key] = guardado[key].slice(0, key === 'nombre' ? 65 : 500);
    }
    return orden;
  } catch {
    return {...vacio(), aviso:'No pudimos recuperar el pedido guardado. Armá uno nuevo.'};
  }
}

export function mensaje({ potes, nombre, notas }) {
  return [
    '¡Hola Piré! Quiero pedir helado por delivery en General Alvear.',
    ...potes.map((p, i) => [
      '*Pote ' + (i + 1) + ' — ' + tamanos[p.tamano].nombre + ' × ' + p.cantidad + '*',
      ...p.ids.map(id => '• ' + etiqueta(id))
    ].join('\n')),
    '*Cantidad de potes:* ' + unidades(potes),
    nombre.trim() && '*Nombre:* ' + nombre.trim(),
    notas.trim() && '*Observaciones:* ' + notas.trim(),
    '¿Me confirmarían el importe y la disponibilidad? ¡Gracias!'
  ].filter(Boolean).join('\n\n');
}

export function importe(potes) {
  const conPrecio = potes.length && potes.every(p => Number.isFinite(tamanos[p.tamano].precio) && tamanos[p.tamano].precio > 0);
  if (!conPrecio) return 'El local confirma el importe, el envío y la disponibilidad por WhatsApp.';
  const total = potes.reduce((s,p) => s + p.cantidad * tamanos[p.tamano].precio, 0);
  return 'Subtotal sin envío ' + total.toLocaleString('es-AR', {style:'currency',currency:'ARS'});
}
