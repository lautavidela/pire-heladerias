# Verificación de Piré Heladerías

## Pote en vivo

Se quitó la galería «En el mostrador» del inicio. El pote se actualiza dentro del selector, en el aviso de la carta y en la comanda. El build incluye 52 archivos. Las pruebas de Node pasaron en los cuatro grupos.

En Chrome se agregaron y retiraron los 67 sabores de a uno. En 13 tamaños de pantalla, de 320 a 1920 px de ancho, se verificó que el envase, la búsqueda y el botón Listo permanecieran visibles sin desborde horizontal. Se recorrió el pedido completo en 320 × 568, 390 × 844 y 1440 × 900, incluyendo búsqueda, límite de gustos, cambio de tamaño, recarga, edición, cancelación, cantidades y vaciado. Se compararon las miniaturas de dos potes distintos de medio kilo con el texto del enlace a WhatsApp sin enviar el mensaje.

### Imagen del envase

La herramienta integrada ImageGen generó el envase vacío con transparencia. La versión WebP se guardó en `assets/campana/pote.webp`. La marca y el helado se superponen en la página. Las proporciones y los colores de los gustos son ilustrativos.

<details>
<summary>Prompt del envase</summary>

```text
Create a single photorealistic studio product cutout of an EMPTY Argentine takeaway artisanal ice cream tub, the ubiquitous round white expanded polystyrene styrofoam container (pote térmico de telgopor de medio kilo para helado en Argentina). Important: genuine EPS foam, with clearly visible small irregular fused polystyrene beads, matte white, slightly textured especially on outside and rim, a thick rounded substantial flat white insulating rim with one shallow concentric step for the lid. Open, no lid. White EMPTY interior with shaded inner wall and bottom. Tub proportions like a squat cylinder with slightly tapered sides and rounded bottom edge; diameter about 1.9 times its real height, a generous blank uninterrupted solid white front face. This is not a bowl nor a paper cup. Very carefully centered symmetric front product shot at a HIGH three quarter angle: camera looking down at about 37 degrees below horizontal, can clearly see both the wide elliptical opening (ellipse height about 60% its width) and the entire tall front of the container. Horizontally level lip, zero tilt left/right, long 100mm lens, nearly orthographic perspective. Soft light from top left, cool gray shadows on the inside and right side, realistic detailed professional food packaging photography. Transparent background all around the object. No cast shadow, no text, no logo, no label, no graphics, no props, no hands, no food, no ice cream, no utensils. Whole tub visible with only a small amount of transparent margin around it. Square composition.
```

</details>

## Informe anterior al cambio de pote y al retiro de la galería

**GATE: OPEN 101 (rounds used up)** · design-taste-frontend, tercera pasada, 22 advertencias y ninguna excepción aplicada. El sitio pasó la verificación funcional y el control de rendimiento. El control de composición sigue abierto.

## Diseño y contenido

La portada usa el nombre Piré como afiche. El rojo procede del logo triangular y el fondo crema acompaña la textura del helado. Fraunces lleva los títulos y DM Sans los controles. La carta, el local, el archivo y la comanda tienen ritmos propios. La voz usa voseo de mostrador, con indicaciones breves sobre gustos, cantidad y envío.

El cono y las cuatro bochas de campaña se generaron usando la portada y las texturas originales como referencias. El pote muestra una combinación ilustrativa. Las fotos del negocio, los postres, el desayuno y el archivo familiar proceden del proyecto. La fotografía histórica tiene 298 × 230 píxeles y se conserva intacta. El logo vectorial reproduce el original a partir del JPG. No se usaron imágenes de terceros.

Se cotejaron los dos HTML, los dos catálogos y el script anterior de pedidos con el sitio publicado. No se detectaron diferencias. El teléfono y WhatsApp se mantienen como campos independientes. El enlace del mapa abre la búsqueda original por negocio y localidad. No se agregó dirección postal, precio ni costo de entrega.

## Pruebas locales

- Chrome sin ventana en 320, 360, 375, 390, 430, 768, 820, 1024, 1366, 1440 y 1920 px. Se inspeccionaron las dos páginas, las capas del afiche y los diálogos. Sin desborde horizontal del documento, imágenes rotas ni excepciones en la consola durante el recorrido.
- Las nueve pruebas de pedido pasaron en 390 × 844 y 1440 × 900. Se probaron además edición, cancelación, cantidad, eliminación, vaciado, guardado tras recarga, continuidad al volver de Historia y variantes de frutilla. Se comparó la vista previa con el texto decodificado del enlace. No se envió ningún mensaje.
- Se validaron 85 resultados en la carta, 67 sabores en el selector, 18 descripciones de tortas y postres, categorías, consultas parciales sin tildes, estado vacío, limpieza, movimiento reducido, pausa y teclado.
- El control independiente de Impeccable detectó una inconsistencia del filtro Todos. La revisión posterior confirmó su resolución. El lanzador de contexto no pudo crear su caché. Se trabajó con las guías locales, el código y capturas reales. El análisis de textos de ambas páginas dio 0 errores y 0 advertencias.
- `node tools/pruebas.mjs` pasó los cuatro grupos de pruebas, incluidos los cambios de medianoche en Mendoza y el descarte de datos inválidos. `node tools/produccion.mjs` verificó 51 archivos en `dist/`.

## Rendimiento en laboratorio

Medianas de tres cargas locales de la portada con `perf.mjs` antes del ajuste final de altura y resolución. Resultado PASS, sin fallos ni advertencias.

| Tamaño | Transferencia | LCP | CLS | Solicitudes fallidas | Contextos WebGL |
| --- | ---: | ---: | ---: | ---: | ---: |
| 1440 × 900 | 712,3 KiB | 232 ms | 0,000 | 0 | 0 |
| 390 × 844 | 477,9 KiB | 184 ms | 0,000 | 0 | 0 |

En la última comprobación de `dist/`, `perf.mjs` perdió la conexión con Chrome. Se repitieron tres cargas por tamaño con Playwright y `PerformanceObserver` en Chrome, con acceso exclusivo al servidor local. La mediana de LCP fue de 1348 ms en 1440 × 900 y de 1312 ms en 390 × 844. El CLS fue 0 en las seis cargas. Los entornos de medición son distintos. Quedan sin medir el INP de campo, la red móvil real y Safari en dispositivo físico.

## Control de composición

El verificador para comercios pide secciones de una o dos pantallas, alineación estricta, fotografías en cada sección, ausencia de texto en movimiento y registros específicos de la librería de animación. La página mantiene el desplazamiento natural, la franja con pausa, las entradas propias en CSS, la carta tipográfica y los encuadres superpuestos solicitados. También conserva los datos de contacto reales. El control en 1440, 1024, 820, 768 y 390 px señaló diferencias de altura y alineación, además de la escala de la foto de tortas.

Después de la tercera pasada se ajustó la altura de la portada. En Chrome se verificó que la franja y su botón de pausa entran completos a 320 × 568 y 320 × 640. A 360 y 390 px de ancho el navegador ya carga la foto original de tortas de 770 × 393 px para el recorte. El recuento de la tabla corresponde al último control automático previo a esos ajustes.

| Grupo | Cantidad |
| --- | ---: |
| Composición y alturas | 39 |
| Márgenes y columnas | 41 |
| Movimiento y fotografía | 10 |
| Jerarquía y componentes | 9 |
| Información comercial | 2 |

<details>
<summary>Detalle de las 101 observaciones abiertas por regla, ancho y elemento</summary>

| Regla | Ancho en px | Elemento |
| --- | --- | --- |
| `flush` | 1440, 390 | `button#pausa` |
| `spill` | 1440, 390 | `section.hero > div.afiche > div.producto > img.cono "img: Cucurucho de frutilla y chocolate, "` |
| `marquee` | 1440, 390 | `main > section.hero > div.cinta > div.pista "Helados de familia General Alvear Helado"` |
| `scroll-reveal` | 1440, 390 | `main > section.archivo.bloque "Helados de familia. En los años 40, nues"` |
| `scroll-reveal` | 1440, 390 | `main > section.galeria.wrap > div.album > div.foto.revelado:nth-of-type(1)` |
| `scroll-reveal` | 1440, 390 | `main > section.galeria.wrap > div.album > div.foto.revelado:nth-of-type(2)` |
| `scroll-reveal` | 1440, 390 | `main > section.galeria.wrap > div.album > div.foto.revelado:nth-of-type(3)` |
| `no-visual` | 1440, 390 | `section#carta "La carta"` |
| `no-visual` | 1440, 390 | `section#pedido "Armá tu pote."` |
| `no-visual` | 1440, 390 | `section#visitanos "Nos vemos en Piré."` |
| `text-only` | 1440, 390 | `main > section.final "¿Qué gusto te vas a dar?"` |
| `card-visual` | 1440 | `div#tamanos "¼ kg Hasta 3 gustos ½ kg Hasta 3 gustos "` |
| `button-styles` | 1440, 390 | `(the page)` |
| `copy-headline` | 1440 | `h1#titulo "PI RÉ"` |
| `copy-headings` | 1440 | `h2#destacado "Un gusto para cada momento."` |
| `heading-scale` | 1440, 390 | `h2#titulo-carta "La carta"` |
| `top-stagger` | 1440 | `main > section.wrap.bloque:nth-of-type(5) "Mucho más que helado. Tortas y postres V"` |
| `off-grid` | 1440 | `h1#titulo > svg "PI RÉ"` |
| `right-edge` | 1440 | `h1#titulo > svg "PI RÉ"` |
| `tilt` | 1440, 390 | `main > section.hero > div.afiche > a.sello` |
| `tilt` | 1440, 390 | `main > section.archivo.bloque > div.wrap.dupla > div.postal` |
| `phone-number` | 1440 | `div.wrap.dupla > div:nth-of-type(1) > div.acciones > a.subrayado "2625 424589"` |
| `section-tile` | 1440, 390 | `section#pedido "Armá tu pote."` |
| `section-tile` | 1440 | `main > section.wrap.bloque:nth-of-type(5) "Mucho más que helado."` |
| `empty-area` | 1440 | `main > section.final "¿Qué gusto te vas a dar?"` |
| `map-link` | 1440 | `div.wrap.dupla > div:nth-of-type(1) > div.acciones > a.boton:nth-of-type(1) "Cómo llegar"` |
| `hero-enter` | 1440 | `main > section.hero` |
| `moment-none` | 1440 | `(the page)` |
| `hero-screen` | 1440 | `button#pausa "Pausar la franja"` |
| `hero-screen` | 1440 | `div.cinta > div.pista > div:nth-of-type(1) > b:nth-of-type(3) "Helado artesanal"` |
| `hero-screen` | 1440 | `div.cinta > div.pista > div:nth-of-type(1) > b:nth-of-type(4) "Mendoza, Argentina"` |
| `section-height` | 1440 | `footer "La carta Nuestra historia Visitanos Inst"` |
| `section-height` | 1440 | `main > section.final "¿Qué gusto te vas a dar? Armá tu pedido"` |
| `section-height` | 1440 | `main > section.archivo.bloque "Helados de familia. En los años 40, nues"` |
| `section-height` | 1440 | `main > section.galeria.wrap "En el mostrador @pireheladeria"` |
| `section-height` | 1440, 390 | `section#visitanos "Nos vemosen Piré. General Alvear, Mendoz"` |
| `section-height` | 1440 | `main` |
| `one-section` | 1440 | `footer "La carta Nuestra historia Visitanos Inst"` |
| `one-section` | 1440 | `main > section.galeria.wrap > div.fila > h2 "En el mostrador"` |
| `one-section` | 1440 | `main > section.galeria.wrap "En el mostrador @pireheladeria"` |
| `one-heading` | 1440 | `h2#titulo-carta "La carta"` |
| `container-edges` | 1440 | `main > section.hero "PI RÉ Una familia mendocina haciendo hel"` |
| `container-edges` | 1440 | `a.salto "Saltar a la carta"` |
| `container-edges` | 1440 | `header.cabecera "La carta Nuestra historia Visitanos Hacé"` |
| `container-edges` | 1440 | `main > section.hero > div.cinta "Helados de familiaGeneral AlvearHelado a"` |
| `container-edges` | 1440 | `main > section.wrap.bloque:nth-of-type(5) > article:nth-of-type(2) > h3 "Cafetería"` |
| `container-edges` | 1440 | `main > section.wrap.bloque:nth-of-type(5) > h2 "Mucho másque helado."` |
| `container-edges` | 1440 | `main > section.final > div.wrap > h2 "¿Qué gusto te vas a dar?"` |
| `container-edges` | 1440 | `h1#titulo > svg "PI RÉ"` |
| `row-lines` | 1440 | `main > section.hero > div.cinta "Helados de familiaGeneral AlvearHelado a"` |
| `split-pair` | 1440 | `section#destacados > div.wrap.dupla "Un gusto para cada momento. Pistacho Agr"` |
| `split-pair` | 1440 | `main > section.archivo.bloque > div.wrap.dupla "Helados de familia. En los años 40, nues"` |
| `split-pair` | 1440 | `section#visitanos > div.wrap.dupla "Nos vemosen Piré. General Alvear, Mendoz"` |
| `spill` | 390 | `section.hero > div.afiche > a.sello > img "img: General Alvear, Mendoza, Argentina"` |
| `section-gaps` | 390 | `main > section.hero / section#destacados` |
| `photo-upscale` | 390 | `section.wrap.bloque:nth-of-type(5) > article:nth-of-type(1) > div.foto > img "img: Tortas de Piré con chocolate y frut"` |
| `section-tile` | 390 | `section#destacados "Un gusto para cada momento."` |
| `edge-right` | 1440 | `#destacados div.muestra` |
| `edge-left` | 1440 | `#destacados div "Un gusto para cada momento. Pist"` |
| `edge-left` | 1440 | `#destacados h2 "Un gusto para cada momento."` |
| `edge-left` | 1440 | `#destacados p "Pistacho"` |
| `edge-left` | 1440 | `#carta p "67 sabores · 18 tortas y postres"` |
| `edge-left` | 1440 | `#pedido h2 "Armá tu pote."` |
| `edge-left` | 1440 | `#pedido div.tamanos "¼ kgHasta 3 gustos½ kgHasta 3 gu"` |
| `edge-right` | 1440 | `#pedido div.vista "Vista ilustrativa. Las proporcio"` |
| `edge-left` | 1440 | `#pedido div.eleccion "Elegí un tamaño para empezar. El"` |
| `edge-left` | 1440 | `#pedido p "Elegí un tamaño para empezar."` |
| `edge-left` | 1440 | `section.wrap.bloque h2 "Mucho másque helado."` |
| `edge-left` | 1440 | `section.wrap.bloque h3 "Cafetería"` |
| `edge-left` | 1440 | `section.archivo.bloque div.postal` |
| `edge-right` | 1440 | `section.archivo.bloque div.postal` |
| `edge-left` | 1440 | `section.archivo.bloque div "Helados de familia. En los años "` |
| `edge-left` | 1440 | `section.archivo.bloque h2 "Helados de familia."` |
| `edge-left` | 1440 | `section.archivo.bloque p "En los años 40, nuestros abuelos"` |
| `edge-left` | 1440 | `#visitanos div.horario "Horarios de atención Abierto aho"` |
| `edge-left` | 1440 | `#visitanos h3 "Horarios de atención"` |
| `edge-left` | 1440 | `#visitanos p.abierto "Abierto ahora · Cerramos a las 0"` |
| `edge-left` | 1440 | `#visitanos p "Lunes a viernes10:00 – 00:00"` |
| `edge-left` | 1440 | `#visitanos p "Sábados y domingos12:30 – 02:30"` |
| `lines` | 1440 | `page` |
| `screen-short` | 1440, 390 | `section.hero section.hero "PI RÉ Una familia mendocina haci"` |
| `screen-short` | 1440, 390 | `#destacados section.destacados "Un gusto para cada momento. Pist"` |
| `screen-height` | 1440 | `#carta section.wrap.bloque "La carta 67 sabores · 18 tortas "` |
| `screen-short` | 1440, 390 | `#pedido section.rojo.bloque "Armá tu pote. ¼ kgHasta 3 gustos"` |
| `neighbour` | 1440, 390 | `#pedido section.rojo.bloque "Armá tu pote. ¼ kgHasta 3 gustos"` |
| `screen-height` | 1440 | `section.wrap.bloque section.wrap.bloque "Mucho másque helado. Tortas y po"` |
| `screen-short` | 1440, 390 | `section.archivo.bloque section.archivo.bloque "Helados de familia. En los años "` |
| `screen-height` | 1440, 390 | `section.archivo.bloque section.archivo.bloque "Helados de familia. En los años "` |
| `neighbour` | 1440, 390 | `section.archivo.bloque section.archivo.bloque "Helados de familia. En los años "` |
| `screen-short` | 1440, 390 | `section.galeria.wrap section.galeria.wrap "En el mostrador @pireheladeria"` |
| `screen-height` | 1440, 390 | `section.galeria.wrap section.galeria.wrap "En el mostrador @pireheladeria"` |
| `neighbour-ground` | 1440 | `section.galeria.wrap section.galeria.wrap "En el mostrador @pireheladeria"` |
| `neighbour` | 1440, 390 | `#visitanos section.bloque "Nos vemosen Piré. General Alvear"` |
| `screen-short` | 1440, 390 | `section.final section.final "¿Qué gusto te vas a dar? Armá tu"` |
| `screen-height` | 1440, 390 | `section.final section.final "¿Qué gusto te vas a dar? Armá tu"` |
| `neighbour` | 1440, 390 | `section.final section.final "¿Qué gusto te vas a dar? Armá tu"` |
| `hero-fold` | 1440, 390 | `section.hero section.hero "PI RÉ Una familia mendocina haci"` |
| `spill` | 390 | `section.hero p "Una familia mendocina haciendo h"` |
| `neighbour` | 390 | `#destacados section.destacados "Un gusto para cada momento. Pist"` |
| `neighbour` | 390 | `#carta section.wrap.bloque "La carta 67 sabores · 18 tortas "` |
| `neighbour` | 390 | `section.galeria.wrap section.galeria.wrap "En el mostrador @pireheladeria"` |

</details>
