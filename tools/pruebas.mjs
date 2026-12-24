import assert from 'node:assert/strict';
import { test } from 'node:test';
import { estadoLocal, tamanos, enlaceWhatsApp } from '../data/negocio.js';

globalThis.window = {};
const { gustos, tortas, porId, mensaje, vacio, restaurar, unidades, importe } = await import('../js/orden.js');

test('La carta conserva los gustos y las descripciones de los postres', () => {
  assert.equal(gustos.length, 67);
  assert.equal(porId.size, 67);
  assert.equal(tortas.length, 18);
  assert.ok(tortas.every(t => t.descripcion));
  assert.deepEqual(Object.values(tamanos).map(t => t.limite), [3, 3, 4]);
});

test('Horario de Mendoza y cambios de día', () => {
  for (const [dia, hora, abierto, proxima] of [
    ['18','23:59',true,'00:00'], ['19','00:00',false,'12:30'], ['19','01:00',false,'12:30'],
    ['19','12:29',false,'12:30'], ['19','12:30',true,'02:30'], ['20','01:00',true,'02:30'],
    ['20','02:30',false,'12:30'], ['21','01:00',true,'02:30'], ['21','02:29',true,'02:30'],
    ['21','02:30',false,'10:00'], ['21','10:00',true,'00:00'], ['22','00:00',false,'10:00']
  ]) {
    const fecha = new Date('2026-12-' + dia + 'T' + hora + ':00-03:00');
    const resultado = estadoLocal(fecha);
    assert.equal(resultado.abierto, abierto, dia + ' ' + hora);
    assert.ok(resultado.detalle.endsWith(proxima));
  }
});

const ids = gustos.slice(0,4).map(g => g.id);
const crear = (tamano, n, cantidad = 1) => ({tamano, ids:ids.slice(0,n), cantidad});
const cargar = (potes, ajustes = {}) => restaurar(JSON.stringify({...vacio(), fecha:Date.now(), potes, ...ajustes}));
test('Guardado válido, inválido y vencido', () => {
  const buenos = [crear('cuarto',3), crear('medio',1), crear('kilo',4)];
  assert.deepEqual(cargar([...buenos, crear('medio',4), crear('cuarto',4), crear('otro',1), crear('kilo',0),
    crear('kilo',2,-3), {...crear('kilo',2),ids:[ids[0],ids[0]]}, {...crear('kilo',1), ids:['viejo']}]).potes, buenos);
  assert.deepEqual(cargar(buenos,{fecha:1}).potes, []);
  assert.deepEqual(restaurar('inválido').potes, []);
  assert.deepEqual(cargar([], {borrador:buenos[1]}).borrador, buenos[1]);
});
test('WhatsApp separa potes y variantes, sin campos vacíos', () => {
  const potes = gustos.filter(g => g.nombre === 'Frutilla').map(g => ({tamano:'medio',ids:[g.id],cantidad:2}));
  const pedido = {...vacio(), potes, notas:'¿Frío? % + & #'};
  const texto = mensaje(pedido);
  assert.equal(unidades(potes), 6);
  assert.match(texto,/Frutilla de agua/);
  assert.match(texto,/Frutilla de crema light/);
  assert.doesNotMatch(texto,/Nombre/);
  assert.equal(new URL(enlaceWhatsApp(texto)).searchParams.get('text'),texto);
  assert.doesNotMatch(importe(potes),/\$/);
});
