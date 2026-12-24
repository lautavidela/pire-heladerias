# Piré Heladerías

Sitio estático en español argentino. El navegador carga HTML, CSS, módulos JavaScript, tipografías y fotos locales. No requiere instalar paquetes.

## Ejecutar y publicar

Con Node.js 22.19 o posterior, desde la raíz ejecutá el servidor.

```sh
node tools/servir.mjs
```

Abrí [Inicio](http://127.0.0.1:8000/) o [Nuestra historia](http://127.0.0.1:8000/historia.html). Los módulos necesitan HTTP. También sirve `python -m http.server 8000`.

```sh
node tools/pruebas.mjs
node tools/produccion.mjs
node tools/servir.mjs dist 8100
```

La última línea sirve la [versión de producción](http://127.0.0.1:8100/). `vercel.json` usa el mismo comando de producción y publica únicamente `dist/`. La compilación verifica el inventario permitido y falla si encuentra archivos ajenos. Conservá los originales fuera de esa carpeta. Ejecutar estos comandos no despliega el sitio.

## Editar contenido

- **Helados** en `data/sabores.js`. Mantené categorías y variantes de agua, crema y light. La carta y el configurador leen la misma lista. El nombre, la categoría y el subgrupo forman el identificador del gusto.
- **Tortas y postres** en `data/tortas.js`. Editá nombres y descripciones. Ajustá los recuentos de control en `tools/pruebas.mjs` si cambia el catálogo.
- **Comercio** en `data/negocio.js`. Ahí están teléfono, WhatsApp internacional sin signo +, Instagram, Maps, zona horaria, horarios y tamaños. En los turnos, domingo es 0 y sábado es 6. Un cierre anterior a la apertura corresponde al día siguiente. Si cambia WhatsApp, actualizá también el enlace sin JavaScript en `index.html`.
- **Precios** en `tamanos`, reemplazando cada `precio: null` por el importe confirmado en pesos argentinos. El subtotal se muestra solo cuando todos los tamaños del pedido tienen precio positivo. El envío se consulta aparte. Actualizá la prueba de importe al incorporar precios.
- **Imágenes** en `assets/campana/`. Reemplazá las variantes WebP por archivos de la misma proporción. Los nombres de destacados están en `js/carta.js`. La vista del pote usa macros de `assets/helado/` y máscaras en `js/pote.js`. El cono y las cuatro bochas son piezas ilustrativas generadas a partir de los recursos del proyecto. La foto del carrito se conserva sin modificaciones en `assets/editorial/carrito.jpg`. La imagen social es `assets/campana/pire.jpg` de 1200 × 630. Si cambia el dominio, revisá las etiquetas canonical y Open Graph de ambas páginas.
- **Diseño y navegación** en `index.html`, `historia.html`, `css/pire.css`, `css/comanda.css` y `js/sitio.js`. Las fuentes y licencias están en `assets/fonts/`. El conjunto anterior del visor queda fuera del inventario de producción.

## Pedidos

`js/pote.js` combina el envase vacío generado en `assets/campana/pote.webp`, el logo de Piré y las texturas de cada gusto. Si cambiás el envase, ajustá la ubicación de `.helado` y `.impresion` en `css/comanda.css` y el contorno `superficie` en `js/pote.js`. Probá con uno a cuatro gustos en el selector y en las miniaturas del carrito. La distribución es ilustrativa.

`js/orden.js` valida el pedido y arma el mensaje. `js/tienda.js` coordina el carrito y las selecciones. El navegador guarda el borrador y los potes en `pire.pedido.v1`, con vigencia de 24 horas desde el último guardado. Para verificar la integración, revisá el mensaje y el destino del enlace sin enviarlo. Abrir WhatsApp conserva el carrito. El comercio confirma importe y disponibilidad.
