---
name: "Piré Heladerías"
description: "Cartelería de heladería, fotografía de producto y carta de sabores de General Alvear."
colors:
  rojo: "#c41b25"
  archivo: "#48251d"
  visitas: "#f7c7ba"
  papel: "#fff5df"
  tinta: "#391e17"
  suave: "#755949"
  linea: "#391e1738"
  campo: "#fffcf6"
typography:
  display:
    fontFamily: "Fraunces, Georgia, serif"
    fontSize: "475px"
    fontWeight: 900
    lineHeight: 0.99
    letterSpacing: "-0.025em"
    fontVariation: "\"opsz\" 70, \"SOFT\" 100, \"WONK\" 1"
  headline:
    fontFamily: "Fraunces, Georgia, serif"
    fontSize: "clamp(3rem, 7.2vw, 7.4rem)"
    fontWeight: 830
    lineHeight: 0.99
    letterSpacing: "-0.04em"
    fontVariation: "\"SOFT\" 72, \"opsz\" 80"
  title:
    fontFamily: "Fraunces, Georgia, serif"
    fontSize: "clamp(1.9rem, 3.1vw, 3.7rem)"
    fontWeight: 830
    lineHeight: 0.99
    letterSpacing: "-0.04em"
    fontVariation: "\"SOFT\" 72, \"opsz\" 80"
  gusto:
    fontFamily: "Fraunces, Georgia, serif"
    fontSize: "clamp(1.18rem, 1.55vw, 1.6rem)"
    fontWeight: 670
    lineHeight: 1.15
    letterSpacing: "-0.025em"
  body:
    fontFamily: "DM Sans, Arial, sans-serif"
    fontSize: "1rem"
    fontWeight: 500
    lineHeight: 1.48
  label:
    fontFamily: "DM Sans, Arial, sans-serif"
    fontSize: "1.03rem"
    fontWeight: 750
    lineHeight: 1.1
rounded:
  boton: "5rem"
  filtro: "2rem"
  buscador: ".35rem"
  tamano: "8px"
  circulo: "50%"
spacing:
  margen: "clamp(1.15rem, 5vw, 6rem)"
  aire: "clamp(4rem, 8vw, 8rem)"
  corto: "0.5rem"
  base: "1rem"
  amplio: "1.5rem"
components:
  boton:
    backgroundColor: "{colors.rojo}"
    textColor: "{colors.papel}"
    typography: "{typography.label}"
    rounded: "{rounded.boton}"
    padding: "0.9rem 1.6rem"
  boton-inverso:
    backgroundColor: "{colors.papel}"
    textColor: "{colors.rojo}"
    typography: "{typography.label}"
    rounded: "{rounded.boton}"
    padding: "0.9rem 1.6rem"
  boton-hover:
    backgroundColor: "{colors.tinta}"
    textColor: "{colors.papel}"
  boton-destacado:
    backgroundColor: "{colors.tinta}"
    textColor: "{colors.papel}"
    rounded: "{rounded.boton}"
    typography: "{typography.label}"
    padding: "0.9rem 1.6rem"
  subrayado:
    textColor: "{colors.tinta}"
  navegacion:
    backgroundColor: "{colors.papel}"
    textColor: "{colors.tinta}"
  filtro:
    textColor: "{colors.tinta}"
    rounded: "{rounded.filtro}"
    padding: "0.5rem 0.95rem"
  filtro-activo:
    backgroundColor: "{colors.rojo}"
    textColor: "{colors.papel}"
  buscador:
    backgroundColor: "{colors.campo}"
    textColor: "{colors.tinta}"
    rounded: "{rounded.buscador}"
    padding: "0 0 0 0.85rem"
  gusto:
    textColor: "{colors.tinta}"
    typography: "{typography.gusto}"
    padding: "1.15rem 0"
  tamano:
    textColor: "{colors.papel}"
    rounded: "{rounded.tamano}"
    padding: "1rem 0.25rem"
  tamano-activo:
    backgroundColor: "{colors.papel}"
    textColor: "{colors.rojo}"
---

# Sistema de diseño de Piré Heladerías

## Overview

**Creative North Star: "El afiche de la heladería de Alvear"**

La cartelería de Piré combina letras rojas sobre crema con fotos que dejan ver las vetas de cada bocha. El sello de montaña marca el origen y el logo triangular identifica el local.

Al elegir gustos, el pote de telgopor se ve en perspectiva, con la marca al frente. Se actualiza con cada selección y permanece a la vista mientras se recorre la lista. La comanda muestra una miniatura por pote.

**Key Characteristics:**
- Fotos de producto recortadas sobre color pleno.
- Títulos de imprenta y texto breve en voseo.
- Postal familiar con margen blanco y sello circular.

## Colors

El rojo identifica títulos, acciones y franjas sobre papel crema. Los bloques rojos invierten el par. El cacao enmarca el archivo y el rosa durazno reúne los datos del local. La tinta marrón sirve para leer, su tono suave para las categorías y su versión translúcida para los separadores. Los campos llevan un fondo más claro que el papel.

**Color del gusto.** Al cambiar la bocha destacada, cambiá también el fondo. Usá texto crema sobre chocolate y tinta sobre pistacho, frutilla y dulce de leche.

## Typography

Fraunces da peso al afiche, los títulos y los nombres de los gustos. El tamaño de afiche se mide dentro del SVG de 1360 × 450 y escala con él. DM Sans sostiene la navegación, los controles y los párrafos de hasta 46 caracteres por línea en la historia.

**Lectura del afiche.** El cucurucho puede cruzar las letras. Dejá visibles el acento de Piré y los llamados a la acción.

## Layout

Las franjas ocupan todo el ancho. El contenido llega a 1400 px con márgenes y espacio vertical fluidos. Las duplas de foto y texto dejan un 7 % entre columnas. La lista de gustos pasa de tres columnas a dos hasta 1100 px y a una hasta 760 px. En ese último tramo se apilan las duplas y el menú se abre a pantalla completa. Hasta 700 px, el afiche centra la bajada debajo del cono.

## Elevation & Depth

Las sombras suaves separan del fondo el cono, las bochas y la postal. El pote suma sombra interior en el borde. En la carta, líneas finas agrupan las filas y el aviso flotante proyecta una sombra corta.

## Shapes

Fotos de bordes rectos, sello y muestras circulares, botones alargados con extremos redondos. La postal gira unos grados y deja más papel debajo de la foto.

## Components

- **Navegación.** La cabecera se mantiene visible con acceso al pedido. Un subrayado rojo señala la página actual.
- **Acciones.** El botón principal se oscurece al pasar el puntero. La acción secundaria va subrayada. Los botones principales miden al menos 44 px de alto y el foco tiene un contorno de 3 px.
- **Carta.** El buscador muestra la etiqueta y toma borde rojo al enfocar. El filtro activo se rellena de rojo. Al sumar un gusto, la cruz cambia a una marca de selección.
- **Pedido.** Cada tamaño muestra el límite de gustos. El elegido se rellena de crema. La comanda entra desde la derecha y permite revisar el mensaje antes de abrir WhatsApp.
- **Movimiento.** La franja de texto se puede pausar. Con movimiento reducido, las animaciones y transiciones quedan desactivadas.

## Do's and Don'ts

### Hacé
- Conservá el logo triangular original y la foto completa del carrito.
- Mostrá la categoría de cada gusto y confirmá la selección con un ícono y el recuento.

### Evitá
- Evitá que el sello tape al repartidor o el carrito.
- Evitá asignar un fondo de color a cada renglón de la carta.
