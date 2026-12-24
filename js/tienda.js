import { tamanos, enlaceWhatsApp } from '../data/negocio.js';
import { clave, restaurar, vacio, nuevo, limite, unidades, etiqueta, mensaje, importe, gustos, tortas } from './orden.js';
import { icono, carta, destacados } from './carta.js';
import { colorGusto, pintarPote } from './pote.js';

const $ = selector => document.querySelector(selector);
const pedido = $('#pedido');
const selector = $('#selector');
const decision = $('#decision');
const ticket = $('#ticket');
const opciones = $('#opciones');
const aviso = $('.aviso');
let temporizador;
let orden;
try {
  orden = restaurar(localStorage.getItem(clave));
} catch {
  orden = vacio();
}
function guardar() {
  try {
    localStorage.setItem(clave, JSON.stringify({...orden, aviso:undefined, fecha:Date.now()}));
  } catch {
    avisar('No se pudo guardar. El pedido dura hasta que recargues la página.');
  }
}

function avisar(texto) {
  clearTimeout(temporizador);
  pintarPote(aviso.querySelector('.pote'), orden.borrador);
  aviso.hidden = false;
  aviso.querySelector('span').textContent = texto;
  temporizador = setTimeout(() => { if (!aviso.contains(document.activeElement)) aviso.hidden = true; }, 4800);
}
aviso.querySelector('a').onclick = () => aviso.hidden = true;
function boton(texto, alPulsar, descripcion) {
  const b = document.createElement('button');
  b.textContent = texto;
  if (descripcion) b.setAttribute('aria-label', descripcion);
  b.onclick = alPulsar;
  return b;
}

function decidir(titulo, motivo, acciones, clase = '') {
  $('#decision-titulo').textContent = titulo;
  $('#motivo').textContent = motivo;
  opciones.className = clase;
  opciones.replaceChildren(...acciones);
  aviso.hidden = true;
  decision.showModal();
}

function elegirTamano(id) {
  const p = orden.borrador;
  const nuevoTamano = tamanos[id];
  if (p.ids.length > nuevoTamano.limite) {
    const botones = p.ids.map(g => boton(etiqueta(g), () => {
      p.ids = p.ids.filter(i => i !== g);
      p.tamano = id;
      decision.close();
      actualizar();
    }, 'Retirar ' + etiqueta(g)));
    decidir('¿Qué gusto retiramos?', 'El pote de ' + nuevoTamano.nombre + ' admite hasta ' + nuevoTamano.limite + ' gustos. Si cancelás, conservás el tamaño y los gustos actuales.', botones, 'retirar');
    return;
  }
  p.tamano = id;
  actualizar();
}

function botonesTamano(accion) {
  return Object.entries(tamanos).map(([id, t]) => {
    const b = boton('', () => accion(id));
    b.dataset.tamano = id;
    b.innerHTML = '<strong>' + t.nombre + '</strong><small>Hasta ' + t.limite + ' gustos</small>';
    return b;
  });
}
$('#tamanos').append(...botonesTamano(elegirTamano));

function seleccionar(id, desdeCarta = true) {
  const p = orden.borrador;
  if (!p.tamano) {
    decidir('Elegí el tamaño', 'Para empezar tu pote con ' + etiqueta(id) + '.', botonesTamano(tamano => {
      decision.close();
      p.tamano = tamano;
      seleccionar(id);
    }), 'tamanos');
    return;
  }
  const quitar = p.ids.includes(id);
  if (quitar) p.ids.splice(p.ids.indexOf(id), 1);
  else if (p.ids.length === limite(p)) {
    const texto = 'Máximo ' + limite(p) + ' gustos en ' + tamanos[p.tamano].nombre + '. Quitá uno para sumar otro.';
    if (selector.open) $('#saldo').textContent = texto;
    else avisar(texto);
    return;
  } else p.ids.push(id);
  actualizar();
  if (selector.open) {
    const lista = $('#en-pote');
    if (!quitar) lista.scrollLeft = lista.scrollWidth;
  } else if (desdeCarta) {
    avisar((quitar ? 'Quitaste ' : 'Sumaste ') + etiqueta(id) + ' · ' + p.ids.length + '/' + limite(p));
  }
}

const seleccion = { seleccionar, elegidos:() => orden.borrador.ids };
const catalogo = carta($('#catalogo'), seleccion, true);
const buscador = carta($('#buscador'), seleccion);
const sabores = destacados(seleccion);
$('#totales').textContent = gustos.length + ' sabores · ' + tortas.length + ' tortas y postres';
$('#ver-tortas').onclick = () => catalogo.elegir('productos', true);
$('#elegir').onclick = $('#pote').onclick = () => {
  if (!orden.borrador.tamano) {
    decidir('Elegí el tamaño', 'Después podés combinar tus gustos.', botonesTamano(id => {
      decision.close();
      elegirTamano(id);
      abrirSelector();
    }), 'tamanos');
  } else abrirSelector();
};
function abrirSelector() {
  aviso.hidden = true;
  buscador.elegir('todos', true);
  selector.showModal();
  $('#buscador .filtros').scrollLeft = 0;
  $('#saldo').textContent = $('#cuenta').textContent;
}

function listarGustos(lista, ids, focoVacio) {
  lista.replaceChildren(...ids.map((id, indice) => {
    const li = document.createElement('li');
    const quitar = boton('', () => {
      seleccionar(id, false);
      const siguiente = lista.children[indice] || lista.lastElementChild;
      (siguiente?.querySelector('button') || $(focoVacio)).focus({preventScroll:true});
    }, 'Quitar ' + etiqueta(id));
    quitar.innerHTML = icono('cerrar');
    li.style.setProperty('--gusto', colorGusto(id));
    li.append(etiqueta(id), quitar);
    return li;
  }));
}

function actualizar() {
  const p = orden.borrador;
  const n = p.ids.length;
  const tamano = tamanos[p.tamano];
  const cuenta = tamano ? n + ' de ' + limite(p) + ' gustos elegidos' : 'Elegí un tamaño para empezar.';
  $('#cuenta').textContent = cuenta + (tamano && n === limite(p) ? ' · Pote completo' : '');
  $('#saldo').textContent = $('#cuenta').textContent;
  $('#medida').textContent = tamano ? 'Tu pote de ' + tamano.nombre : 'Tu pote';
  $('#sin-gustos').hidden = n > 0;
  for (const b of $('#tamanos').children) b.setAttribute('aria-pressed', b.dataset.tamano === p.tamano);
  listarGustos($('#elegidos'), p.ids, '#elegir');
  listarGustos($('#en-pote'), p.ids, '#buscar-buscador');
  pintarPote($('#pote'), p);
  pintarPote($('#pote-vivo'), p);
  $('#agregar').disabled = !n || n > limite(p);
  $('#agregar').innerHTML = orden.edicion ? 'Guardar cambios ' + icono('listo') : 'Sumar al pedido ' + icono('bolsa');
  $('#cancelar').hidden = !orden.edicion;
  $('#elegir').innerHTML = icono('mas') + (n ? 'Cambiar gustos' : 'Elegir sabores');
  const cantidad = unidades(orden.potes);
  const accion = orden.edicion ? 'Seguir editando' : cantidad ? 'Mi pedido (' + cantidad + ')' : n ? 'Mi pote · ' + n + '/' + limite(p) : '';
  $('.pedir span').textContent = accion || 'Hacé tu pedido';
  $('.final [data-pedido]').innerHTML = (accion || 'Armá tu pedido') + ' ' + icono('flecha');
  for (const componente of [catalogo, buscador, sabores]) componente.sincronizar();
  guardar();
}

function irAlPote() {
  ticket.close();
  aviso.hidden = true;
  location.hash = 'pedido';
  pedido.scrollIntoView({block:'start'});
  pedido.focus({preventScroll:true});
}

$('#agregar').onclick = () => {
  const p = orden.borrador;
  if (!p.ids.length || p.ids.length > limite(p)) return;
  if (orden.edicion) {
    orden.potes[orden.edicion.indice] = p;
    orden.borrador = orden.edicion.anterior;
    orden.edicion = null;
  } else {
    orden.potes.push(p);
    orden.borrador = nuevo();
  }
  actualizar();
  abrirTicket();
};
$('#cancelar').onclick = () => {
  orden.borrador = orden.edicion.anterior;
  orden.edicion = null;
  actualizar();
  abrirTicket();
};

function linea(p, indice) {
  const item = document.createElement('article');
  const vista = document.createElement('div');
  vista.className = 'pote';
  vista.setAttribute('aria-hidden','true');
  pintarPote(vista, p);
  const titulo = document.createElement('h3');
  titulo.textContent = 'Pote ' + (indice + 1) + ' · ' + tamanos[p.tamano].nombre;
  const texto = document.createElement('p');
  texto.textContent = p.ids.map(etiqueta).join(', ');
  const controles = document.createElement('div');
  controles.className = 'controles';
  const cantidad = document.createElement('strong');
  cantidad.textContent = p.cantidad;
  const cambiar = delta => {
    p.cantidad += delta;
    cantidad.textContent = p.cantidad;
    menos.disabled = p.cantidad === 1;
    $('#importe').textContent = importe(orden.potes);
    actualizar();
  };
  const nombre = 'pote ' + (indice + 1);
  const menos = boton('', () => cambiar(-1), 'Restar unidad del ' + nombre);
  menos.innerHTML = icono('menos');
  menos.disabled = p.cantidad === 1;
  const mas = boton('', () => cambiar(1), 'Sumar unidad del ' + nombre);
  mas.innerHTML = icono('mas');
  const editar = boton('Editar', () => {
    orden.edicion = {indice, anterior:orden.borrador};
    orden.borrador = {...p, ids:[...p.ids]};
    actualizar();
    irAlPote();
  }, 'Editar ' + nombre);
  const eliminar = boton('Eliminar', () => {
    orden.potes.splice(indice, 1);
    actualizar();
    abrirTicket();
    $('#ticket .cerrar').focus();
  }, 'Eliminar ' + nombre);
  controles.append(menos,cantidad,mas,editar,eliminar);
  item.append(vista,titulo,texto,controles);
  return item;
}

function abrirTicket() {
  aviso.hidden = true;
  $('#revision').hidden = true;
  $('#comanda').textContent = 'Mi pedido';
  const lineas = $('#lineas');
  lineas.hidden = false;
  lineas.replaceChildren(...orden.potes.map(linea));
  if (!orden.potes.length) lineas.append('Todavía no sumaste ningún pote.');
  const borrador = orden.borrador.ids.length;
  if (borrador) {
    const nota = document.createElement('p');
    nota.textContent = 'Hay un pote en preparación. Sumalo si querés incluirlo en el pedido.';
    lineas.append(nota);
  }
  const accion = orden.potes.length ? 'Armar otro pote' : 'Armar un pote';
  const seguir = boton(borrador ? 'Continuar mi pote' : accion, irAlPote);
  seguir.className = 'subrayado';
  const volverCarta = document.createElement('a');
  volverCarta.className = 'subrayado';
  volverCarta.textContent = 'Ver la carta';
  volverCarta.href = '#carta';
  volverCarta.onclick = () => ticket.close();
  lineas.append(seguir, volverCarta);
  $('#datos').hidden = !orden.potes.length;
  $('#importe').textContent = importe(orden.potes);
  $('#nombre').value = orden.nombre;
  $('#observaciones').value = orden.notas;
  if (!ticket.open) ticket.showModal();
  ticket.scrollTop = 0;
}

$('#vaciar').onclick = () => {
  const aceptar = boton('Sí, vaciar pedido', () => {
    const borrador = orden.borrador;
    orden = {...vacio(), borrador};
    decision.close();
    ticket.close();
    actualizar();
    if (location.hash === '#pedido') irAlPote();
  });
  aceptar.className = 'boton';
  decidir('¿Vaciar el pedido?', 'Se borrarán todos los potes del pedido, el nombre y las observaciones.', [aceptar]);
};
$('#datos').oninput = () => {
  orden.nombre = $('#nombre').value;
  orden.notas = $('#observaciones').value;
  guardar();
};
$('#revisar').onclick = () => {
  const texto = mensaje(orden);
  $('#enviar').href = enlaceWhatsApp(texto);
  $('#revision pre').textContent = texto;
  $('#lineas').hidden = $('#datos').hidden = true;
  $('#comanda').textContent = 'Revisá tu pedido';
  $('#revision').hidden = false;
  ticket.scrollTop = 0;
  $('#ticket .cerrar').focus();
};
$('#volver').onclick = () => { abrirTicket(); $('#ticket .cerrar').focus(); };
document.querySelectorAll('[data-pedido]').forEach(a => a.onclick = e => {
  if (orden.potes.length && !orden.edicion) {
    e.preventDefault();
    abrirTicket();
  }
  aviso.hidden = true;
});
actualizar();
if (orden.aviso) avisar(orden.aviso);
if (location.hash === '#mi-pedido') {
  if (orden.potes.length && !orden.edicion) abrirTicket();
  else irAlPote();
} else if (['#pedido','#visitanos','#carta'].includes(location.hash)) {
  document.querySelector(location.hash).scrollIntoView();
}
