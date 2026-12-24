import { negocio, estadoLocal, enlaceWhatsApp } from '../data/negocio.js';

const $ = selector => document.querySelector(selector);
const todos = selector => document.querySelectorAll(selector);
const movimiento = matchMedia('(prefers-reduced-motion: no-preference)');
const menu = $('#menu');
const disparador = $('.menu-icono');

disparador.onclick = () => {
  disparador.setAttribute('aria-expanded', 'true');
  menu.showModal();
};
menu.onclose = () => disparador.setAttribute('aria-expanded', 'false');
menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => menu.close()));
todos('[data-cerrar]').forEach(b => b.onclick = () => b.closest('dialog').close());
todos('dialog').forEach(dialogo => dialogo.addEventListener('click', e => {
  if (e.target !== dialogo) return;
  const r = dialogo.getBoundingClientRect();
  if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) dialogo.close();
}));

const header = $('.cabecera');
const compacto = () => header.classList.toggle('compacta', scrollY > 30);
compacto();
addEventListener('scroll', compacto, {passive:true});
if (document.body.classList.contains('historia')) {
  // Retomar la comanda al regresar desde la página de historia.
  try {
    const orden = JSON.parse(localStorage.getItem('pire.pedido.v1'));
    if (orden?.potes?.length && Date.now() - orden.fecha < 86400000) {
      todos('[data-pedido]').forEach(a => a.href = '/#mi-pedido');
      $('.pedir span').textContent = 'Mi pedido';
    }
  } catch { /* El pedido también funciona sin almacenamiento local. */ }
}

const enlaces = { telefono:'tel:' + negocio.telefono, whatsapp:enlaceWhatsApp(), instagram:negocio.instagram, mapa:negocio.mapa };
todos('[data-enlace]').forEach(a => {
  const tipo = a.dataset.enlace;
  a.href = enlaces[tipo];
  if (tipo === 'telefono') {
    a.textContent = negocio.telefonoVisible;
    a.setAttribute('aria-label', 'Llamar al ' + negocio.telefonoVisible);
  } else {
    a.target = '_blank';
    a.rel = 'noopener';
  }
});
todos('[data-lugar]').forEach(el => el.textContent = negocio.localidad + ', ' + negocio.provincia);
todos('[data-horarios]').forEach(el => {
  for (const turno of negocio.turnos) {
    const fila = document.createElement('p');
    const hora = document.createElement('strong');
    hora.textContent = turno.abre + ' – ' + turno.cierra;
    fila.append(turno.nombre, hora);
    el.append(fila);
  }
});
$('#anio').textContent = new Date().getFullYear();
const estado = $('#estado');
function actualizarHora() {
  const {abierto, detalle} = estadoLocal();
  const texto = (abierto ? 'Abierto ahora' : 'Cerrado') + ' · ' + detalle;
  if (estado.textContent !== texto) estado.textContent = texto;
  estado.classList.toggle('abierto', abierto);
}
if (estado) {
  const programar = () => {
    actualizarHora();
    setTimeout(programar, 60000 - Date.now() % 60000);
  };
  programar();
  document.addEventListener('visibilitychange', actualizarHora);
}

const datos = document.createElement('script');
datos.type = 'application/ld+json';
const dias = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
datos.textContent = JSON.stringify({
  '@context':'https://schema.org', '@type':'IceCreamShop', name:negocio.nombre,
  url: new URL('/', document.querySelector('[rel=canonical]').href).href,
  image: $('meta[property="og:image"]').content, telephone:negocio.telefono,
  address:{ '@type':'PostalAddress', addressLocality:negocio.localidad, addressRegion:negocio.provincia, addressCountry:'AR' },
  sameAs:[negocio.instagram], hasMap:negocio.mapa,
  openingHoursSpecification: negocio.turnos.map(t => ({
    '@type':'OpeningHoursSpecification', dayOfWeek:t.dias.map(i => dias[i]), opens:t.abre, closes:t.cierra
  }))
});
document.head.append(datos);

const pista = $('.pista');
if (pista) {
  const fila = pista.firstElementChild;
  fila.append(...[...fila.children].map(el => el.cloneNode(true)));
  pista.append(fila.cloneNode(true));
  const pausa = $('#pausa');
  pausa.onclick = () => {
    const detener = pista.style.animationPlayState !== 'paused';
    pista.style.animationPlayState = detener ? 'paused' : 'running';
    pausa.setAttribute('aria-label', detener ? 'Reanudar la franja' : 'Pausar la franja');
    pausa.querySelector('use').setAttribute('href','assets/marca/trazos.svg#' + (detener ? 'play' : 'pausa'));
  };
}
if (movimiento.matches && 'IntersectionObserver' in window) {
  const observar = new IntersectionObserver(entradas => {
    for (const entrada of entradas) if (entrada.isIntersecting) {
      entrada.target.classList.add('revelado');
      observar.unobserve(entrada.target);
    }
  }, {threshold:.15});
  todos('.archivo,.apertura,.cronica article').forEach(el => observar.observe(el));
}
