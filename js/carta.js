import { categorias, gustos, normalizar, porId, tortas } from './orden.js';
import { enlaceWhatsApp } from '../data/negocio.js';

export const icono = nombre => '<svg class="icon" aria-hidden="true"><use href="assets/marca/trazos.svg#' + nombre + '"/></svg>';

export function carta(raiz, { seleccionar, elegidos }, conTortas = false) {
  const grupos = [{ id:'todos', nombre:'Todos' }, ...categorias];
  if (conTortas) grupos.push({id:'productos', nombre:'Tortas y postres'});
  // La primera docena de la carta ofrece una muestra de las cinco familias.
  const muestra = categorias.flatMap(grupo => {
    const familia = gustos.filter(g => g.categoria === grupo.id);
    const cantidad = Math.min(familia.length, grupo.subgrupos ? 3 : 2);
    return Array.from({length:cantidad}, (_, i) =>
      familia[Math.round(i * (familia.length - 1) / Math.max(1, cantidad - 1))]);
  });
  const completa = [...muestra, ...gustos.filter(g => !muestra.includes(g)), ...tortas];
  let categoria = 'todos';
  let expandida = !conTortas;

  raiz.innerHTML = `
    <div class="herramientas">
      <div class="filtros" role="group" aria-label="Categorías"></div>
      ${conTortas ? '' : '<select class="familia" aria-label="Categoría de sabor"></select>'}
      <div class="buscar">
        <label for="buscar-${raiz.id}">${icono('lupa')}${conTortas ? ' Buscar' : ''}</label>
        <input type="search" autocomplete="off" id="buscar-${raiz.id}" aria-label="Buscar en ${conTortas ? 'la carta' : 'los sabores'}">
        <button aria-label="Limpiar búsqueda" hidden>${icono('cerrar')}</button>
      </div>
    </div>
    <div class="recuento">
      <p role="status"></p>
      <button class="subrayado" hidden>Limpiar filtros</button>
    </div>
    <ul class="resultados"></ul>
    <button class="ampliar subrayado"></button>`;
  const buscar = raiz.querySelector('input');
  const borrar = raiz.querySelector('.buscar button');
  const filtros = raiz.querySelector('.filtros');
  const familia = raiz.querySelector('.familia');
  const cuenta = raiz.querySelector('.recuento p');
  const limpiar = raiz.querySelector('.recuento button');
  const lista = raiz.querySelector('ul');
  const ampliar = raiz.querySelector('.ampliar');
  const botones = new Map();
  for (const grupo of grupos) {
    const boton = document.createElement('button');
    boton.textContent = grupo.nombre;
    boton.onclick = () => elegir(grupo.id);
    botones.set(grupo.id, boton);
    filtros.append(boton);
    if (familia) familia.add(new Option(grupo.nombre, grupo.id));
  }

  function fila(item) {
    const li = document.createElement('li');
    const producto = item.categoria === 'productos';
    const accion = document.createElement(producto ? 'a' : 'button');
    const texto = document.createElement('span');
    const titulo = document.createElement('strong');
    const bajada = document.createElement('small');
    titulo.textContent = item.nombre;
    texto.append(titulo);
    if (producto) {
      bajada.textContent = item.descripcion;
      accion.href = enlaceWhatsApp('¡Hola Piré! Quería consultar el precio y la disponibilidad de ' + item.nombre + '.');
      accion.target = '_blank';
      accion.rel = 'noopener';
      accion.setAttribute('aria-label', 'Consultar por ' + item.nombre + ' en WhatsApp');
      accion.innerHTML = '<span class="consulta">Consultar ' + icono('externo') + '</span>';
    } else {
      accion.dataset.gusto = item.id;
      const grupo = categorias.find(g => g.id === item.categoria);
      bajada.textContent = [grupo.nombre, grupo.subgrupos?.find(s => s.id === item.subgrupo)?.nombre].filter(Boolean).join(' · ');
      accion.innerHTML = '<span class="sumar">' + icono('mas') + '</span>';
      accion.onclick = () => seleccionar(item.id);
    }
    texto.append(bajada);
    accion.prepend(texto);
    li.append(accion);
    return li;
  }

  function mostrar() {
    const q = normalizar(buscar.value);
    const postres = categoria === 'productos';
    const fuente = postres ? tortas : conTortas && categoria === 'todos' ? completa : gustos;
    const resultados = fuente.filter(g => (categoria === 'todos' || g.categoria === categoria)
      && normalizar(g.etiqueta || g.nombre).includes(q));
    const cantidad = resultados.length;
    cuenta.textContent = cantidad ? cantidad + (cantidad === 1 ? ' resultado' : ' resultados')
      : 'Sin coincidencias. Probá con otra palabra o categoría.';
    borrar.hidden = !buscar.value;
    limpiar.hidden = categoria === 'todos' && !buscar.value;
    const mostrarTodos = expandida || categoria !== 'todos' || q;
    const visibles = mostrarTodos ? resultados : resultados.slice(0, 12);
    lista.replaceChildren(...visibles.map(fila));
    lista.scrollTop = 0;
    ampliar.hidden = !conTortas || categoria !== 'todos' || !!q || cantidad <= 12;
    ampliar.innerHTML = expandida ? 'Ver menos ' + icono('subir') : 'Ver toda la carta ' + icono('bajar');
    sincronizar();
  }
  function elegir(id, restablecer = false) {
    categoria = id;
    if (restablecer) buscar.value = '';
    expandida = !conTortas;
    buscar.placeholder = !conTortas ? 'Buscar sabor' : id === 'productos' ? 'Torta o postre' : id === 'todos' ? 'Ej. chocolate' : 'Sabor';
    if (familia) familia.value = id;
    for (const [clave, boton] of botones) boton.setAttribute('aria-pressed', clave === id);
    mostrar();
  }
  function sincronizar() {
    for (const boton of lista.querySelectorAll('button')) {
      const id = boton.dataset.gusto;
      const activo = elegidos().includes(id);
      const etiqueta = porId.get(id).etiqueta;
      boton.setAttribute('aria-pressed', activo);
      boton.setAttribute('aria-label', (activo ? 'Quitar ' : 'Agregar ') + etiqueta + (activo ? ' de mi pote' : ' a mi pote'));
      boton.querySelector('use').setAttribute('href', 'assets/marca/trazos.svg#' + (activo ? 'listo' : 'mas'));
    }
  }
  buscar.oninput = mostrar;
  if (familia) familia.onchange = () => elegir(familia.value);
  borrar.onclick = () => { buscar.value = ''; mostrar(); buscar.focus(); };
  limpiar.onclick = () => { elegir('todos',true); buscar.focus(); };
  ampliar.onclick = () => {
    expandida = !expandida;
    mostrar();
    if (expandida) lista.children[12].firstChild.focus();
    else raiz.querySelector('.filtros button').focus();
  };
  elegir('todos');
  return { elegir, sincronizar };
}

export function destacados({ seleccionar, elegidos }) {
  const seccion = document.querySelector('#destacados');
  const foto = seccion.querySelector('#bocha');
  const elegir = seccion.querySelector('#sumar-gusto');
  const opciones = seccion.querySelector('#variedades');
  const variantes = [
    ['tradicionales-pistacho','pistacho','#dae5aa'],
    ['deliciosos-chocolate','chocolate','#592c20'],
    ['frutales-crema-frutilla','frutilla','#ffc2c3'],
    ['deliciosos-dulce-de-leche','dulce-de-leche','#fac998']
  ].filter(([id]) => porId.has(id));
  let actual;
  function sincronizar() {
    if (!actual) return;
    const enPote = elegidos().includes(actual.id);
    elegir.innerHTML = enPote ? 'Quitar de mi pote ' + icono('menos') : 'Agregar a mi pote ' + icono('mas');
  }
  for (const [id, archivo, color] of variantes) {
    const boton = document.createElement('button');
    const gusto = porId.get(id);
    boton.setAttribute('aria-label', gusto.etiqueta);
    boton.title = gusto.etiqueta;
    boton.innerHTML = '<img width="80" height="80" loading="lazy" src="assets/campana/' + archivo + '-144.webp" alt="">';
    opciones.append(boton);
    boton.onclick = () => {
      actual = gusto;
      for (const b of opciones.children) b.setAttribute('aria-pressed', b === boton);
      seccion.style.backgroundColor = color;
      seccion.classList.toggle('oscuro', archivo === 'chocolate');
      seccion.querySelector('#gusto').textContent = gusto.etiqueta;
      foto.classList.remove('cambio');
      foto.onload = () => foto.classList.add('cambio');
      const ruta = 'assets/campana/' + archivo;
      foto.srcset = ruta + '-340.webp 340w, ' + ruta + '.webp 627w';
      foto.src = ruta + '.webp';
      sincronizar();
    };
  }
  elegir.onclick = () => seleccionar(actual.id);
  if (opciones.firstChild) opciones.firstChild.click();
  else seccion.hidden = true;
  return {sincronizar};
}
