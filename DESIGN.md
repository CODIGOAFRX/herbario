---
name: Herbario del año
description: Doce meses de láminas botánicas antiguas que brotan, florecen, dan fruto y se secan con el scroll.
colors:
  papel-enero: "#e3dfd5"
  papel-mayo: "#e9dec2"
  papel-julio: "#ebd8b2"
  papel-octubre: "#e2c9a2"
  papel-claro: "#f2ebdb"
  tinta: "#2a2119"
  tinta-2: "#5d5142"
  prusia: "#1e3d6e"
  cianotipia: "#24559f"
  cinta: "rgb(196 172 128 / .72)"
typography:
  display:
    fontFamily: "Besley, Clarendon, Rockwell, Georgia, serif"
    fontSize: "clamp(3rem, 8.3vw, 9.6rem)"
    fontWeight: 800
    lineHeight: 0.84
    letterSpacing: "-0.03em"
    textTransform: uppercase
  head:
    fontFamily: "Besley, Georgia, serif"
    fontSize: "clamp(2.4rem, 4.6vw, 4.6rem)"
    fontWeight: 700
    lineHeight: 1
  body:
    fontFamily: "Alegreya, 'Iowan Old Style', Georgia, serif"
    fontSize: "clamp(1.08rem, .35vw + 1rem, 1.24rem)"
    fontWeight: 400
    lineHeight: 1.55
  rotulo:
    fontFamily: "'Courier Prime', 'Courier New', monospace"
    fontSize: "0.8rem"
    fontWeight: 400
    textTransform: uppercase
rounded:
  none: "0"
spacing:
  margen: "clamp(16px, 5vw, 72px)"
  seccion: "clamp(100px, 12vw, 180px)"
components:
  button-tinta:
    backgroundColor: "{colors.tinta}"
    textColor: "{colors.papel-claro}"
    font: "{typography.rotulo}"
    rounded: "{rounded.none}"
    height: "48px"
  button-tinta-hover:
    backgroundColor: "{colors.prusia}"
  etiqueta:
    backgroundColor: "{colors.papel-claro}"
    border: "1.5px solid {colors.tinta}"
  sello:
    textColor: "{colors.prusia}"
    border: "2px solid + filete de 1px a 2px"
---

# Design System: Herbario del año

## Overview

El taller del herbolario. Las láminas, recortadas de su papel, se montan sobre papel de estraza con su tira de papel engomado, su etiqueta escrita a máquina y el sello del pliego en tinta azul. El papel cambia de tono con la estación según se baja: gris de trapo en invierno, crudo en primavera, tostado en verano, ocre en otoño. Aire de oficio y de archivo, no de revista: letra de catálogo de semillas, filetes, casillas y sellos.

Comparte con Catábasis las láminas de dominio público y el castellano, pero no su lenguaje: allí hay grabado, Garamond y rojo de rúbrica; aquí Clarendon, máquina de escribir y azul de Prusia.

El momento fuerte son las doce escenas del año, fijas mientras se baja: el sello del mes se estampa, la planta brota en tinta, le llega el color, entran las figuras de detalle y se seca. Todo depende de la posición del scroll.

## Colors

### Primary
- **Azul de Prusia** `#1e3d6e`: el sello. Nombres latinos, la fase actual, el mes activo de la regla, el número de cada pliego, los subrayados al pasar el ratón. Es el azul de la cianotipia de Anna Atkins, que la web ya usa para el herbario.

### Neutral
- **Papel de estraza**: doce tonos, uno por mes (`scripts/render.mjs`, `PAPELES`), de `#e3dfd5` en enero a `#e2c9a2` en octubre. Con las escenas, `escenas.js` funde la página entera de uno a otro; sin JavaScript cada mes lleva el suyo.
- **Fibra**: un ruido de SVG muy tenue (`--fibra`) encima de todos los papeles. No es una imagen ni dibuja nada.
- **Cartulina** `#f2ebdb`: etiquetas, tarjetas, la ficha de la portada y el pliego.
- **Tinta ferrogálica** `#2a2119` para el texto; **tinta 2** `#5d5142` para entradillas, créditos y rótulos.
- **Papel engomado** `rgb(196 172 128 / .72)`: las tiras que sujetan las plantas y las fichas.

### Tertiary
- **Cianotipia** `#24559f`: sólo el herbario en azul (pantalla y PNG).

### Named Rules
- **El color lo ponen las láminas.** La interfaz es papel, tinta y un único azul de sello.

## Typography

**Besley** (títulos, meses, nombres de planta), una Clarendon del XIX como la de los catálogos de semillas y las etiquetas de cajón; el título y los meses en peso 800, el resto en 700, y las cursivas de los títulos en 400 azul. **Alegreya** para el texto corrido. **Courier Prime** para todo lo que en un herbario se escribe a máquina: estación y luz, campos de la etiqueta, floración por región, créditos, botones, la regla. Todas alojadas en `app/fonts/` (SIL Open Font License).

### Hierarchy
- **Display**: «HERBARIO» en mayúsculas y peso 800; el nombre de cada mes en 800 sin mayúsculas.
- **Head**: títulos de sección, con la última palabra en cursiva azul («Qué florece *hoy*»).
- **Body**: texto corrido en Alegreya. **Rótulo**: Courier Prime pequeña, a menudo en mayúsculas espaciadas.

## Layout

Márgenes de `clamp(16px, 5vw, 72px)` y secciones separadas por `clamp(100px, 12vw, 180px)`. Cada escena: el sello, el mes y la etiqueta a la izquierda, la lámina al centro, las dos plantas acompañantes a la derecha y la regla del año (con su número por mes) pegada al borde derecho. En el móvil se apilan y la regla pasa abajo, con las iniciales.

## Elevation & Depth

Sin sombras de interfaz. La profundidad es de las capas de cada lámina (una silueta tenue detrás, la planta y las figuras de detalle delante, cada una a su velocidad) y de lo que está pegado encima: cintas y sellos con `mix-blend-mode: multiply`.

## Shapes

Esquinas rectas. Filetes de 1,5px de tinta en etiquetas, tarjetas, botones y campos; punteados y discontinuos para las líneas de dato. Las fichas y los sellos van ligeramente torcidos (de -6° a 1,2°), como pegados a mano.

## Components

### El sello
Rótulo en Courier Prime negrita dentro de un filete doble azul, torcido. «Flora de la península» en la portada y «N.º 01» en cada mes; en las escenas baja desde más grande y se queda al empezar el mes.

### La etiqueta del pliego (signature component)
Cartulina con filete: cabecera a máquina («Herbario del año · Pliego 01»), las cuatro fases como casillas (la actual, entintada en azul), el nombre latino en cursiva azul, el nombre en Besley, el texto, la floración por región como renglones punteados y el crédito de la lámina.

### La prensa
Las cuatro fases enseñadas con la amapola de mayo en cuatro tarjetas. En el ordenador se quedan fijas y se estampan una tras otra con el scroll; antes de estamparse son un hueco tenue.

### Tarjetas y fichas
«Qué florece hoy» en sobres de semillas (cartulina, filete, la planta sobre una línea discontinua); el catálogo con la lámina entera (`mix-blend-mode: multiply`) y un filete encima del nombre.

### Calendario de cuaderno de campo
Una fila por planta con doce casillas punteadas; los meses de flor se entintan de enero a diciembre al entrar la fila.

## Do's and Don'ts

### Do:
- Sólo láminas reales recortadas, con su crédito.
- Todo movimiento ligado al scroll; con `prefers-reduced-motion`, los meses uno tras otro y la prensa quieta.
- La página entera legible sin JavaScript.

### Don't:
- Didonas, letras de palo seco, pasteles, cursivas por todas partes: es lo que hacía la web demasiado delicada.
- Tarjetas grises, sombras, degradados de adorno, esquinas redondeadas.
- Animaciones que se reproduzcan solas. Imágenes generadas o redibujadas.
