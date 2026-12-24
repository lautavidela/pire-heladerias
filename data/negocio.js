export const negocio = {
  nombre: 'Piré Heladerías',
  localidad: 'General Alvear',
  provincia: 'Mendoza',
  zona: 'America/Argentina/Mendoza',
  telefono: '+542625424589',
  telefonoVisible: '2625 424589',
  whatsapp: '542625424589',
  instagram: 'https://www.instagram.com/pireheladeria/',
  mapa: 'https://www.google.com/maps/search/?api=1&query=Pir%C3%A9+Helader%C3%ADas+General+Alvear+Mendoza',
  turnos: [
    { dias: [1, 2, 3, 4, 5], nombre: 'Lunes a viernes', abre: '10:00', cierra: '00:00' },
    { dias: [6, 0], nombre: 'Sábados y domingos', abre: '12:30', cierra: '02:30' },
  ]
};

export const tamanos = {
  cuarto: { nombre: '¼ kg', limite: 3, precio: null },
  medio:  { nombre: '½ kg', limite: 3, precio: null },
  kilo:   { nombre: '1 kg', limite: 4, precio: null },
};

export const enlaceWhatsApp = (mensaje = '') =>
  'https://wa.me/' + negocio.whatsapp + (mensaje ? '?text=' + encodeURIComponent(mensaje) : '');

const reloj = new Intl.DateTimeFormat('en-US', {
  timeZone: negocio.zona, weekday: 'short', hour: '2-digit', minute: '2-digit', hourCycle: 'h23'
});
const minutos = hora => Number(hora.slice(0, 2)) * 60 + Number(hora.slice(3));

export function estadoLocal(fecha = new Date()) {
  const partes = Object.fromEntries(reloj.formatToParts(fecha).map(p => [p.type, p.value]));
  const dia = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].indexOf(partes.weekday);
  const ahora = Number(partes.hour) * 60 + Number(partes.minute);
  // Un cierre de madrugada pertenece al día de apertura.
  for (let delta = -1; delta <= 7; delta++) {
    const turno = negocio.turnos.find(t => t.dias.includes((dia + delta + 7) % 7));
    if (!turno) continue;
    const abre = minutos(turno.abre);
    const cierra = minutos(turno.cierra);
    const hora = ahora - delta * 1440;
    if (hora < abre) {
      const cuando = delta === 0 ? 'hoy' : delta === 1 ? 'mañana' : 'el ' + turno.nombre;
      return { abierto: false, detalle: 'Abrimos ' + cuando + ' a las ' + turno.abre };
    }
    if (hora < cierra + (cierra <= abre ? 1440 : 0)) {
      return { abierto: true, detalle: 'Cerramos a las ' + turno.cierra };
    }
  }
  return { abierto: false, detalle: 'Consultá los horarios' };
}
