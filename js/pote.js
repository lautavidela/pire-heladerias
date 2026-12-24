import {porId} from './orden.js';

// Bordes libres de espátula. Cada capa cubre el borde de la anterior.
const mascaras = [
  [],
  [null],
  [null, 'M230 0C242 103 94 188 148 292Q178 337 145 400H400V0Z'],
  [null, 'M130 0Q83 79 141 148T200 283Q174 341 208 400H400V0Z',
   'M0 314Q70 224 190 230T400 165V400H0Z'],
  [null, 'M235 0C230 116 102 181 194 269L400 300V0Z',
   'M0 234C93 196 161 252 253 177L400 240V400H0Z',
   'M400 181C289 118 203 222 212 313Q220 363 187 400H400Z']
];

// La misma referencia de color identifica cada porción en la lista y en el pote.
const acabados = [
  [/blanco|coco$|chantilly|^granizado|piña colada/i,'#fffdf1'],
  [/amargo/i,'#4c2418','chocolate','brightness(.65)'],
  [/chocolate a la turca|chocolate suizo/i,'#713623','chocolate','brightness(.83)'],
  [/chocolate con|chocolate rocher|mouse de chocolate/i,'#a46040','chocolate','brightness(1.17) saturate(.87)'],
  [/chocolate|chocotorta|marroc/i,'#88422b','chocolate'],
  [/dulce de leche granizado|dulce de leche piré/i,'#ab6028','dulce-de-leche','brightness(.85)'],
  [/dulce de leche|flan/i,'#c37a3b','dulce-de-leche'],
  [/pistacho/i,'#b4b757','pistacho'],
  [/frutilla/i,'#f38b9c','frutilla'],
  [/frambuesa|fiordibosco|cereza/i,'#d45166','frutilla','saturate(1.45) brightness(.78)'],
  [/limón/i,'#fffde6'], [/lemon/i,'#fff3a1'],
  [/menta|manzana|melón/i,'#92dbac'], [/cielito/i,'#94d5ff'],
  [/naranja|durazno|kinotos|mandarina/i,'#ffab5c'], [/pico dulce|pomelo/i,'#f09fa8'],
  [/banana|sambayón|maracuyá|ananá/i,'#ffdf8b'], [/moka|almendr|tiramisú|coco quemado/i,'#cca081']
];

function acabado(id) {
  const {nombre,subgrupo} = porId.get(id);
  if (nombre === 'Frutilla' && subgrupo === 'agua') {
    return {color:'#e75b6c',foto:'frutilla',filtro:'saturate(1.4) brightness(.9)'};
  }
  const [, color, foto, filtro] = acabados.find(([patron]) => patron.test(nombre)) || [null, '#ffebc2'];
  const trozos = /granizad|split|tramontana/i.test(nombre) ? 'chips' : /almendr|nueces/i.test(nombre) ? 'nueces' : '';
  return {color, foto, filtro, trozos};
}

export const colorGusto = id => acabado(id).color;

// Boca en perspectiva. El frente sigue el labio interior del envase de 1254 × 1254.
const superficie = 'M2 193C2 122 44 67 100 38Q116 25 142 24Q172 6 207 13Q239 5 276 24C340 44 396 112 398 196C397 306 307 399 201 399C93 399 2 315 2 193Z';
let numero = 0;

function porcion(id, i, borde, prefijo) {
  const {color, foto, filtro, trozos} = acabado(id);
  const corte = prefijo + '-corte' + i;
  const luz = foto ? (filtro || 'none') : 'grayscale(1) brightness(1.24)';
  return `
    ${borde ? '<clipPath id="'+corte+'"><path d="'+borde+'"/></clipPath>' : ''}
    <g class="porcion" ${borde ? 'clip-path="url(#'+corte+')"' : ''} style="isolation:isolate">
      <rect width="400" height="400" fill="${color}"/>
      <image width="400" height="400" preserveAspectRatio="xMidYMid slice" transform="rotate(${90*i} 200 200)"
        href="assets/helado/${foto || 'pistacho'}.webp" style="filter:${luz};mix-blend-mode:${foto ? 'normal' : 'multiply'}"/>
      ${trozos ? '<rect width="400" height="400" fill="url(#'+prefijo+'-'+trozos+')"/>' : ''}
      ${borde ? '<path d="'+borde+'" stroke="#fff7d82b" stroke-width="8" fill="none"/><path d="'+borde+'" stroke="#351a1055" stroke-width="4" fill="none"/>' : ''}
    </g>`;
}

export function pintarPote(el, {ids,tamano}) {
  el.dataset.tamano = tamano || '';
  if (!el.firstElementChild) {
    el.innerHTML = '<img class="envase" loading="lazy" src="assets/campana/pote.webp" width="1024" height="1024" alt="">' +
      '<img class="impresion" src="assets/marca/pire.svg" alt="">';
  }
  const clave = ids.join('|');
  if (el.dataset.gustos === clave) return;
  el.classList.toggle('sirviendo', ids.length > 0 && ids.slice(0,-1).join('|') === el.dataset.gustos);
  el.dataset.gustos = clave;
  el.querySelector('.helado')?.remove();
  if (!ids.length) return;

  // Las vistas simultáneas y los potes de la comanda necesitan máscaras independientes.
  const ref = 'crema-' + ++numero;
  const capas = ids.map((id,i) => porcion(id, i, mascaras[ids.length][i], ref));
  el.insertAdjacentHTML('beforeend', `
    <svg class="helado" aria-hidden="true" viewBox="0 0 400 400" preserveAspectRatio="none">
      <defs>
        <clipPath id="${ref}"><path d="${superficie}"/></clipPath>
        <radialGradient id="${ref}-sombra" cx=".48" cy=".41" r=".6">
          <stop offset=".65" stop-color="#391b0c" stop-opacity="0"/>
          <stop offset=".95" stop-color="#391b0c" stop-opacity=".16"/>
          <stop offset="1" stop-color="#391b0c" stop-opacity=".46"/>
        </radialGradient>
        <pattern id="${ref}-chips" width="91" height="87" patternUnits="userSpaceOnUse" patternTransform="rotate(17)">
          <path fill="#391a11" d="M8 31l6 -4 1 7 -5 1zM50 9l4 6 -8 1zM24 63l6 -2 -3 5zM69 48l8 1 -2 8 -8 -4zM81 6l3 4 -5 1zM53 78l6 -4 1 6z"/>
        </pattern>
        <pattern id="${ref}-nueces" width="128" height="135" patternUnits="userSpaceOnUse" patternTransform="rotate(-12)">
          <path fill="#c88852" stroke="#5e2a16" stroke-width="2" d="M16 27l12 -8 8 7 -5 8 -13 1zM78 55l-6 -9 3 -4 12 9 -2 7zM112 26l4 6 -6 3zM8 108l9 -4 7 5 -6 3zM31 70l7 4 -4 6 -6 -7zM85 99l14 -6 10 10 -8 9 -11 -4zM60 121l7 -6 5 5z"/>
          <path fill="#f6d9a4" d="M17 27l11 -7 6 6 -15 3zM79 55l-6 -9 9 5zM87 99l12 -5 6 7 -8 -1 -7 4zM60 121l7 -6 4 4z"/>
        </pattern>
      </defs>
      <g clip-path="url(#${ref})">
        ${capas.join('')}
        <rect width="400" height="400" fill="url(#${ref}-sombra)"/>
      </g>
    </svg>`);
}
